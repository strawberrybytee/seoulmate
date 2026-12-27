import { state, DEFAULT_APPEARANCE, saveState, resetState } from "./state.js";
import { CATALOG, renderCharacterSVG, findItem } from "./character.js";
import { renderWorld, markAvatarDirty } from "./world.js";
import { initMovementControls } from "./movement.js";
import { getShopItemsForGender, buyItem, earnCoins } from "./shop.js";
import { getOwnedItemsBySlot, equipSlotItem } from "./inventory.js";
import { postLocalChatMessage, reportChatMessage, addFriendByName } from "./chat.js";
import { MultiplayerClient } from "./multiplayer.js";
import { playUiTap } from "./audio.js";

const multiplayer = new MultiplayerClient();

// SCREENS
const screenMenu = document.getElementById("screen-menu");
const screenCreator = document.getElementById("screen-creator");
const screenWorld = document.getElementById("screen-world");

// CREATOR
const creatorPreview = document.getElementById("creator-preview");
const creatorNameInput = document.getElementById("creator-name-input");
const creatorTabs = document.getElementById("creator-tabs");
const creatorOptions = document.getElementById("creator-options");
const tabHijab = document.getElementById("tab-hijab");

// WORLD & HUD
const worldCanvas = document.getElementById("world-canvas");
const hudAvatarMini = document.getElementById("hud-avatar-mini");
const hudPlayerName = document.getElementById("hud-player-name");
const hudZoneName = document.getElementById("hud-zone-name");
const hudCoins = document.getElementById("hud-coins");
const interactBtn = document.getElementById("btn-interact");
const interactLabel = document.getElementById("interact-label");

// MODAL
const modalOverlay = document.getElementById("modal-overlay");
const modalTitle = document.getElementById("modal-title");
const modalBody = document.getElementById("modal-body");

let activeCreatorSlot = "face";
let currentInteractable = null;
let isModalOpen = false;

// HELPERS
function createTextElement(tag, className, value) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = value ?? "";
  return element;
}

function showScreen(targetScreen) {
  playUiTap();

  for (const screen of [screenMenu, screenCreator, screenWorld]) {
    screen.classList.remove("active");
  }

  targetScreen.classList.add("active");
  syncHud();
}

function syncHud() {
  hudPlayerName.textContent = state.playerName || "Guest";
  hudZoneName.textContent = state.currentZone || "Seongsu Main St.";
  hudCoins.textContent = Number(state.coins || 0).toLocaleString();
  hudAvatarMini.innerHTML = renderCharacterSVG(state.appearance, "head");

  markAvatarDirty();
}

function openModal(title, renderFn) {
  playUiTap();

  isModalOpen = true;
  modalTitle.textContent = title;
  modalBody.innerHTML = "";

  renderFn(modalBody);
  modalOverlay.classList.remove("hidden");
}

function closeModal() {
  playUiTap();

  isModalOpen = false;
  modalOverlay.classList.add("hidden");

  syncHud();
}

// CHARACTER CREATOR
function renderCreator() {
  creatorNameInput.value =
    state.playerName === "Guest" ? "" : state.playerName;

  const isFemale = state.appearance.gender === "female";

  tabHijab.classList.toggle("hidden", !isFemale);

  if (!isFemale && activeCreatorSlot === "hijab") {
    activeCreatorSlot = "top";
  }

  document.querySelectorAll(".gender-toggle .toggle-btn").forEach((btn) => {
    btn.classList.toggle(
      "active",
      btn.dataset.gender === state.appearance.gender
    );
  });

  document.querySelectorAll("#creator-tabs .tab-btn").forEach((btn) => {
    btn.classList.toggle(
      "active",
      btn.dataset.slot === activeCreatorSlot
    );
  });

  creatorPreview.innerHTML = renderCharacterSVG(
    state.appearance,
    "full"
  );

  const items = getOwnedItemsBySlot(activeCreatorSlot);
  creatorOptions.innerHTML = "";

  for (const item of items) {
    const card = document.createElement("div");
    card.className = "option-card";

    if (state.appearance[activeCreatorSlot] === item.id) {
      card.classList.add("selected");
    }

    const swatchColor = item.skin || item.color || "#c4b5fd";

    const swatch = document.createElement("div");
    swatch.className = "option-swatch";
    swatch.style.background =
      swatchColor === "transparent"
        ? "rgba(255,255,255,0.06)"
        : swatchColor;

    const label = createTextElement(
      "div",
      "option-label",
      item.label
    );

    card.append(swatch, label);

    card.addEventListener("click", () => {
      playUiTap();

      state.appearance[activeCreatorSlot] = item.id;
      saveState();

      renderCreator();
    });

    creatorOptions.appendChild(card);
  }
}

// GENDER SELECTOR
document.querySelectorAll(".gender-toggle .toggle-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    playUiTap();

    const chosenGender = btn.dataset.gender;

    if (chosenGender !== state.appearance.gender) {
      const template = DEFAULT_APPEARANCE[chosenGender];

      state.appearance = {
        ...structuredClone(template),
        hijab:
          chosenGender === "female"
            ? "hijab_chiffon_rose"
            : "none"
      };

      saveState();
      renderCreator();
    }
  });
});

// CREATOR TABS
creatorTabs.addEventListener("click", (e) => {
  const tab = e.target.closest(".tab-btn");

  if (!tab) return;

  playUiTap();

  activeCreatorSlot = tab.dataset.slot;
  renderCreator();
});

// PLAYER NAME
creatorNameInput.addEventListener("input", (e) => {
  const clean = e.target.value.trim().slice(0, 14);

  state.playerName = clean || "Guest";
  saveState();
});

// BOUTIQUE
function renderBoutiqueModal(container) {
  container.innerHTML = "";

  const items = getShopItemsForGender(state.appearance.gender);

  const grid = document.createElement("div");
  grid.className = "grid-cards";

  for (const item of items) {
    const card = document.createElement("div");
    card.className = "item-card";

    const title = createTextElement(
      "div",
      "item-card-title",
      item.label
    );

    const meta = createTextElement(
      "div",
      "item-card-meta",
      `${item.slot.toUpperCase()} • ${item.price} ₩`
    );

    const actionBtn = document.createElement("button");

    actionBtn.className = item.owned
      ? "btn btn-glass"
      : "btn btn-primary";

    actionBtn.textContent = item.owned ? "Owned" : "Buy";
    actionBtn.disabled = item.owned;

    actionBtn.addEventListener("click", () => {
      const result = buyItem(item);

      if (result.ok) {
        playUiTap();
        syncHud();
        renderBoutiqueModal(container);
      } else {
        alert(result.reason);
      }
    });

    card.append(title, meta, actionBtn);
    grid.appendChild(card);
  }

  container.appendChild(grid);
}

// CLOSET
function renderClosetModal(container) {
  container.innerHTML = "";

  const slots = [
    "hijab",
    "top",
    "bottom",
    "outerwear",
    "shoes",
    "accessory",
    "bag",
    "eyewear"
  ];

  for (const slot of slots) {
    if (
      slot === "hijab" &&
      state.appearance.gender !== "female"
    ) {
      continue;
    }

    const owned = getOwnedItemsBySlot(slot);

    const section = document.createElement("div");

    const heading = createTextElement(
      "h4",
      "",
      slot.toUpperCase()
    );

    heading.style.marginBottom = "6px";
    heading.style.fontSize = "13px";
    heading.style.color = "#c4b5fd";

    const row = document.createElement("div");
    row.className = "grid-cards";

    for (const item of owned) {
      const isEquipped =
        state.appearance[slot] === item.id;

      const card = document.createElement("div");
      card.className = "item-card";

      const title = createTextElement(
        "div",
        "item-card-title",
        item.label
      );

      const equipBtn = document.createElement("button");

      equipBtn.className = isEquipped
        ? "btn btn-primary"
        : "btn btn-glass";

      equipBtn.textContent = isEquipped
        ? "Equipped"
        : "Equip";

      equipBtn.addEventListener("click", () => {
        playUiTap();

        equipSlotItem(slot, item.id);
        syncHud();

        renderClosetModal(container);
      });

      card.append(title, equipBtn);
      row.appendChild(card);
    }

    section.append(heading, row);
    container.appendChild(section);
  }
}

// CHAT
function renderChatModal(container) {
  const logBox = document.createElement("div");
  logBox.className = "chat-box";

  for (const msg of state.chatLog) {
    const line = document.createElement("div");
    line.className = "chat-msg";

    const sender = createTextElement(
      "strong",
      "",
      `${msg.sender}: `
    );

    const messageText = document.createTextNode(msg.text);

    line.append(sender, messageText);

    if (!msg.isSystem && !msg.reported) {
      const reportBtn = document.createElement("button");

      reportBtn.dataset.report = msg.id;
      reportBtn.textContent = "Report";
      reportBtn.style.marginLeft = "6px";
      reportBtn.style.fontSize = "10px";
      reportBtn.style.background = "none";
      reportBtn.style.border = "none";
      reportBtn.style.color = "#ff7b89";
      reportBtn.style.cursor = "pointer";

      line.appendChild(reportBtn);
    }

    logBox.appendChild(line);
  }

  logBox.addEventListener("click", (e) => {
    const reportBtn = e.target.closest("[data-report]");

    if (!reportBtn) return;

    reportChatMessage(reportBtn.dataset.report);

    container.innerHTML = "";
    renderChatModal(container);
  });

  const form = document.createElement("form");
  form.className = "chat-form";

  form.innerHTML = `
    <input
      type="text"
      placeholder="Say something in Seoul..."
      class="name-input"
      maxlength="160"
      required
    />
    <button type="submit" class="btn btn-primary">Send</button>
  `;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const input = form.querySelector("input");
    const posted = postLocalChatMessage(input.value);

    if (posted) {
      playUiTap();

      multiplayer.sendChat(posted);

      input.value = "";

      container.innerHTML = "";
      renderChatModal(container);

      const updatedBox = container.querySelector(".chat-box");

      if (updatedBox) {
        updatedBox.scrollTop = updatedBox.scrollHeight;
      }
    }
  });

  container.append(logBox, form);
  logBox.scrollTop = logBox.scrollHeight;
}

// FRIENDS
function renderFriendsModal(container) {
  const form = document.createElement("form");
  form.className = "chat-form";

  form.innerHTML = `
    <input
      type="text"
      placeholder="Add friend nickname..."
      class="name-input"
      maxlength="16"
      required
    />
    <button type="submit" class="btn btn-primary">Add</button>
  `;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const input = form.querySelector("input");
    const result = addFriendByName(input.value);

    if (!result.ok) {
      alert(result.reason);
      return;
    }

    playUiTap();

    container.innerHTML = "";
    renderFriendsModal(container);
  });

  const list = document.createElement("div");

  for (const friend of state.friends) {
    const row = document.createElement("div");
    row.className = "item-card";
    row.style.marginBottom = "8px";

    const name = createTextElement(
      "div",
      "item-card-title",
      friend.name
    );

    const status = createTextElement(
      "div",
      "item-card-meta",
      friend.status
    );

    row.append(name, status);
    list.appendChild(row);
  }

  container.append(form, list);
}

// PROFILE
function renderProfileModal(container) {
  container.innerHTML = "";

  const top = findItem(
    state.appearance.gender,
    "top",
    state.appearance.top
  );

  const bottom = findItem(
    state.appearance.gender,
    "bottom",
    state.appearance.bottom
  );

  const wrapper = document.createElement("div");
  wrapper.style.display = "flex";
  wrapper.style.gap = "14px";
  wrapper.style.alignItems = "center";

  const avatar = document.createElement("div");
  avatar.style.width = "86px";
  avatar.style.height = "122px";
  avatar.innerHTML = renderCharacterSVG(
    state.appearance,
    "full"
  );

  const details = document.createElement("div");

  const name = createTextElement(
    "h4",
    "",
    state.playerName || "Guest"
  );

  const gender = createTextElement(
    "p",
    "item-card-meta",
    `Style: ${state.appearance.gender.toUpperCase()}`
  );

  const outfit = createTextElement(
    "p",
    "item-card-meta",
    `Outfit: ${top.label} + ${bottom.label}`
  );

  const wallet = createTextElement(
    "p",
    "item-card-meta",
    `Wallet: ${state.coins.toLocaleString()} ₩`
  );

  details.append(name, gender, outfit, wallet);
  wrapper.append(avatar, details);

  container.appendChild(wrapper);
}

// SETTINGS
function renderSettingsModal(container) {
  container.innerHTML = `
    <label style="display:flex;justify-content:space-between;align-items:center;font-size:13px;">
      <span>UI Sound Effects</span>
      <input type="checkbox" id="opt-sound" ${
        state.settings.soundEnabled ? "checked" : ""
      } />
    </label>

    <label style="display:flex;justify-content:space-between;align-items:center;font-size:13px;">
      <span>Safe Chat Word Filter</span>
      <input type="checkbox" id="opt-filter" ${
        state.settings.safeChatFilter ? "checked" : ""
      } />
    </label>

    <label style="display:flex;justify-content:space-between;align-items:center;font-size:13px;">
      <span>AI Voice Bridge (Requires Backend)</span>
      <input type="checkbox" id="opt-voice" ${
        state.settings.voiceEnabled ? "checked" : ""
      } />
    </label>

    <button
      id="btn-reset-save"
      class="btn btn-glass"
      style="color:#ff7b89;margin-top:8px;"
    >
      Reset Local Save Data
    </button>
  `;

  container.querySelector("#opt-sound").addEventListener(
    "change",
    (e) => {
      state.settings.soundEnabled = e.target.checked;
      saveState();
    }
  );

  container.querySelector("#opt-filter").addEventListener(
    "change",
    (e) => {
      state.settings.safeChatFilter = e.target.checked;
      saveState();
    }
  );

  container.querySelector("#opt-voice").addEventListener(
    "change",
    (e) => {
      state.settings.voiceEnabled = e.target.checked;
      saveState();
    }
  );

  container.querySelector("#btn-reset-save").addEventListener(
    "click",
    () => {
      if (
        confirm(
          "Reset all local character, coins, and items?"
        )
      ) {
        resetState();
        syncHud();
        closeModal();
      }
    }
  );
}

// LOCATION INTERACTIONS
function handleInteract() {
  if (!currentInteractable) return;

  playUiTap();

  const { type, name } = currentInteractable;

  if (type === "shop") {
    openModal("Atelier Boutique", renderBoutiqueModal);

  } else if (type === "park") {
    earnCoins(100);
    syncHud();

    openModal("Han River Park", (container) => {
      container.innerHTML = `
        <p style="font-size:13px;">
          You took a peaceful stroll along the park path
          and earned <strong>+100 ₩</strong>.
        </p>
      `;
    });

  } else if (type === "hangout") {
    openModal("Yeonmu Hangout Plaza", renderChatModal);

  } else {
    openModal(name, (container) => {
      const message = document.createElement("p");
      message.style.fontSize = "13px";
      message.textContent =
        `Welcome to ${name} in Seongsu-dong. Interior rooms and mini-activities can be expanded in future updates.`;

      container.appendChild(message);
    });
  }
}

// EVENT WIRING
document
  .getElementById("btn-enter-game")
  .addEventListener("click", () => {
    showScreen(screenWorld);
  });

document
  .getElementById("btn-open-creator")
  .addEventListener("click", () => {
    renderCreator();
    showScreen(screenCreator);
  });

document
  .getElementById("btn-open-settings-menu")
  .addEventListener("click", () => {
    openModal("Game Settings", renderSettingsModal);
  });

document
  .getElementById("btn-creator-back")
  .addEventListener("click", () => {
    showScreen(screenMenu);
  });

document
  .getElementById("btn-save-character")
  .addEventListener("click", () => {
    saveState();
    showScreen(screenWorld);
  });

document
  .getElementById("hud-profile-btn")
  .addEventListener("click", () => {
    openModal("Player Profile", renderProfileModal);
  });

document
  .getElementById("btn-hud-shop")
  .addEventListener("click", () => {
    openModal("Atelier Boutique", renderBoutiqueModal);
  });

document
  .getElementById("btn-hud-inventory")
  .addEventListener("click", () => {
    openModal("My Closet", renderClosetModal);
  });

document
  .getElementById("btn-hud-chat")
  .addEventListener("click", () => {
    openModal("Neighborhood Chat", renderChatModal);
  });

document
  .getElementById("btn-hud-friends")
  .addEventListener("click", () => {
    openModal("Friends", renderFriendsModal);
  });

document
  .getElementById("btn-hud-menu")
  .addEventListener("click", () => {
    openModal("Menu & Settings", renderSettingsModal);
  });

document
  .getElementById("btn-modal-close")
  .addEventListener("click", closeModal);

interactBtn.addEventListener("click", handleInteract);

document
  .getElementById("btn-touch-action")
  .addEventListener("click", handleInteract);

window.addEventListener("keydown", (e) => {
  if (
    e.key.toLowerCase() === "e" &&
    !isModalOpen &&
    currentInteractable
  ) {
    handleInteract();
  }
});

// MOVEMENT CONTROLS
const stepMovement = initMovementControls(
  document.getElementById("joystick-zone"),
  document.getElementById("joystick-knob"),

  (zoneName) => {
    hudZoneName.textContent = zoneName;
  },

  (interactable) => {
    currentInteractable = interactable;

    if (interactable) {
      interactLabel.textContent = interactable.label;
      interactBtn.classList.remove("hidden");
    } else {
      interactBtn.classList.add("hidden");
    }
  }
);

// INITIALIZE
multiplayer.connect(null);
syncHud();

// MAIN GAME LOOP
let lastTime = performance.now();

function gameLoop(now) {
  const dt = Math.min(
    0.05,
    (now - lastTime) / 1000
  );

  lastTime = now;

  if (screenWorld.classList.contains("active")) {
    stepMovement(dt, isModalOpen);

    renderWorld(
      worldCanvas,
      multiplayer.remotePlayers
    );

    multiplayer.sendPosition(
      state.position.x,
      state.position.y,
      state.currentZone,
      state.appearance
    );
  }

  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);