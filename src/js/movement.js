import { state, saveState } from "./state.js";
import { WORLD_WIDTH, WORLD_HEIGHT, OBSTACLES, getCurrentZone, getNearbyInteractable } from "./world.js";

const keysPressed = new Set();
let joyVector = { x: 0, y: 0 };
let activeTouchId = null;
let saveTimer = 0;

export function initMovementControls(joystickZoneEl, joystickKnobEl, onZoneChange, onInteractableChange) {
  window.addEventListener("keydown", (e) => {
    keysPressed.add(e.key.toLowerCase());
  });

  window.addEventListener("keyup", (e) => {
    keysPressed.delete(e.key.toLowerCase());
  });

  const maxRadius = 28;

  const updateKnob = (dx, dy) => {
    const dist = Math.hypot(dx, dy);
    const clampedDist = Math.min(dist, maxRadius);
    const angle = Math.atan2(dy, dx);
    const kx = Math.cos(angle) * clampedDist;
    const ky = Math.sin(angle) * clampedDist;

    if (joystickKnobEl) {
      joystickKnobEl.style.transform = `translate(${kx}px, ${ky}px)`;
    }
    joyVector.x = clampedDist > 4 ? kx / maxRadius : 0;
    joyVector.y = clampedDist > 4 ? ky / maxRadius : 0;
  };

  const resetKnob = () => {
    activeTouchId = null;
    joyVector.x = 0;
    joyVector.y = 0;
    if (joystickKnobEl) {
      joystickKnobEl.style.transform = "translate(0px, 0px)";
    }
  };

  if (joystickZoneEl) {
    joystickZoneEl.addEventListener("touchstart", (e) => {
      const touch = e.changedTouches[0];
      if (!touch) return;
      activeTouchId = touch.identifier;
      const rect = joystickZoneEl.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      updateKnob(touch.clientX - cx, touch.clientY - cy);
    }, { passive: true });

    joystickZoneEl.addEventListener("touchmove", (e) => {
      for (const touch of e.changedTouches) {
        if (touch.identifier === activeTouchId) {
          const rect = joystickZoneEl.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          updateKnob(touch.clientX - cx, touch.clientY - cy);
          break;
        }
      }
    }, { passive: true });

    joystickZoneEl.addEventListener("touchend", (e) => {
      for (const touch of e.changedTouches) {
        if (touch.identifier === activeTouchId) {
          resetKnob();
          break;
        }
      }
    });

    joystickZoneEl.addEventListener("touchcancel", resetKnob);
  }

  return function stepMovement(dt, isPaused = false) {
    if (isPaused) return;

    let vx = joyVector.x;
    let vy = joyVector.y;

    if (keysPressed.has("w") || keysPressed.has("arrowup")) vy -= 1;
    if (keysPressed.has("s") || keysPressed.has("arrowdown")) vy += 1;
    if (keysPressed.has("a") || keysPressed.has("arrowleft")) vx -= 1;
    if (keysPressed.has("d") || keysPressed.has("arrowright")) vx += 1;

    const mag = Math.hypot(vx, vy);
    if (mag > 1) {
      vx /= mag;
      vy /= mag;
    }

    const speed = 210; // px per second
    const nextX = Math.max(24, Math.min(WORLD_WIDTH - 24, state.position.x + vx * speed * dt));
    const nextY = Math.max(60, Math.min(WORLD_HEIGHT - 24, state.position.y + vy * speed * dt));

    // Check obstacle collision around player feet
    const hitsObstacle = (tx, ty) => {
      return OBSTACLES.some(
        (obs) => tx > obs.x - 10 && tx < obs.x + obs.w + 10 && ty > obs.y - 6 && ty < obs.y + obs.h + 10
      );
    };

    if (!hitsObstacle(nextX, state.position.y)) {
      state.position.x = nextX;
    }
    if (!hitsObstacle(state.position.x, nextY)) {
      state.position.y = nextY;
    }

    const zone = getCurrentZone(state.position.x, state.position.y);
    if (zone !== state.currentZone) {
      state.currentZone = zone;
      if (onZoneChange) onZoneChange(zone);
    }

    const interactable = getNearbyInteractable(state.position.x, state.position.y);
    if (onInteractableChange) onInteractableChange(interactable);

    saveTimer += dt;
    if (saveTimer > 2.5) {
      saveTimer = 0;
      saveState();
    }
  };
}