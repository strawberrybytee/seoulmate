import { state } from "./state.js";
import { renderCharacterSVG } from "./character.js";

export const WORLD_WIDTH = 1400;
export const WORLD_HEIGHT = 820;

export const ZONES = [
  { name: "Seongsu Main St.", x: 0, y: 0, w: 1400, h: 820 },
  { name: "Seoul Roast Cafe", x: 110, y: 90, w: 280, h: 170, type: "cafe", label: "Enter Cafe" },
  { name: "CU / GS25 Mart", x: 450, y: 90, w: 260, h: 170, type: "mart", label: "Visit Convenience Store" },
  { name: "Atelier Boutique", x: 770, y: 90, w: 280, h: 170, type: "shop", label: "Open Boutique" },
  { name: "Han River Park", x: 110, y: 490, w: 460, h: 250, type: "park", label: "Relax in Park (+100 ₩)" },
  { name: "Gopchang & Grill", x: 1090, y: 120, w: 230, h: 190, type: "restaurant", label: "Dine at Restaurant" },
  { name: "Yeonmu Hangout Plaza", x: 650, y: 470, w: 320, h: 220, type: "hangout", label: "Open Hangout Chat" },
  { name: "Villa Apartments", x: 1030, y: 460, w: 300, h: 260, type: "residential", label: "Check Apartment" }
];

// Solid obstacles for simple collision (buildings, planters, street booths)
export const OBSTACLES = [
  { x: 110, y: 90, w: 280, h: 115 },
  { x: 450, y: 90, w: 260, h: 115 },
  { x: 770, y: 90, w: 280, h: 115 },
  { x: 1090, y: 120, w: 230, h: 130 },
  { x: 1030, y: 460, w: 300, h: 140 }
];

const STREET_LAMPS = [
  [90, 292], [350, 292], [610, 292], [870, 292], [1150, 292],
  [210, 442], [490, 442], [770, 442], [1050, 442]
];

const CAFE_TABLES = [
  [155, 226], [250, 226], [340, 226]
];

let avatarImg = null;
let avatarDirty = true;
let lastAvatarSignature = "";

export function markAvatarDirty() {
  avatarDirty = true;
}

function updateAvatarSprite() {
  const sig = JSON.stringify(state.appearance);
  if (!avatarDirty && sig === lastAvatarSignature && avatarImg) return;
  lastAvatarSignature = sig;
  avatarDirty = false;

  const svgString = renderCharacterSVG(state.appearance, "full");
  const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const img = new Image();
  img.onload = () => {
    avatarImg = img;
    URL.revokeObjectURL(url);
  };
  img.src = url;
}

export function getCurrentZone(x, y) {
  const interactive = ZONES.find(
    (z) => z.type && x >= z.x && x <= z.x + z.w && y >= z.y && y <= z.y + z.h
  );
  return interactive ? interactive.name : "Seongsu Main St.";
}

export function getNearbyInteractable(x, y) {
  for (const z of ZONES) {
    if (!z.type) continue;
    const cx = z.x + z.w / 2;
    const cy = z.y + z.h / 2;
    const dist = Math.hypot(x - cx, y - cy);
    if (dist < 155) {
      return z;
    }
  }
  return null;
}

function drawKoreanStreetProps(ctx) {
  // Sidewalk curb line along road
  ctx.fillStyle = "#3a354d";
  ctx.fillRect(0, 304, WORLD_WIDTH, 6);
  ctx.fillRect(0, 420, WORLD_WIDTH, 6);

  // Zebra crosswalk in front of hangout plaza
  ctx.fillStyle = "rgba(248, 246, 251, 0.72)";
  for (let x = 720; x <= 880; x += 26) {
    ctx.fillRect(x, 322, 14, 86);
  }

  // Park walking path & wooden bench
  ctx.strokeStyle = "rgba(252, 232, 213, 0.28)";
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.moveTo(140, 615);
  ctx.quadraticCurveTo(340, 560, 540, 625);
  ctx.stroke();

  ctx.fillStyle = "#8c5e42";
  ctx.beginPath();
  ctx.roundRect(305, 588, 54, 14, 4);
  ctx.fill();

  // Hangout Plaza decorative ring
  ctx.strokeStyle = "rgba(196, 181, 253, 0.35)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(810, 585, 64, 0, Math.PI * 2);
  ctx.stroke();

  // Cafe outdoor bistro tables
  for (const [cx, cy] of CAFE_TABLES) {
    ctx.fillStyle = "#fce8d5";
    ctx.beginPath();
    ctx.arc(cx, cy, 10, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(242, 167, 198, 0.65)";
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  // Street lamps with soft warm glow
  for (const [lx, ly] of STREET_LAMPS) {
    const glow = ctx.createRadialGradient(lx, ly, 2, lx, ly, 36);
    glow.addColorStop(0, "rgba(252, 232, 213, 0.32)");
    glow.addColorStop(1, "rgba(252, 232, 213, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(lx, ly, 36, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#fce8d5";
    ctx.beginPath();
    ctx.arc(lx, ly, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function renderWorld(canvas, remotePlayers = []) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();

  if (canvas.width !== Math.floor(rect.width * dpr) || canvas.height !== Math.floor(rect.height * dpr)) {
    canvas.width = Math.floor(rect.width * dpr);
    canvas.height = Math.floor(rect.height * dpr);
  }

  ctx.save();
  ctx.scale(dpr, dpr);

  // Camera centered on player
  const viewW = rect.width;
  const viewH = rect.height;
  const camX = Math.max(0, Math.min(WORLD_WIDTH - viewW, state.position.x - viewW / 2));
  const camY = Math.max(0, Math.min(WORLD_HEIGHT - viewH, state.position.y - viewH / 2));

  ctx.translate(-camX, -camY);

  // Ground / Sidewalk
  ctx.fillStyle = "#252232";
  ctx.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

  // Road strip in middle
  ctx.fillStyle = "#1a1824";
  ctx.fillRect(0, 310, WORLD_WIDTH, 110);

  // Dashed lane markings
  ctx.strokeStyle = "rgba(252, 232, 213, 0.25)";
  ctx.setLineDash([18, 16]);
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 365);
  ctx.lineTo(WORLD_WIDTH, 365);
  ctx.stroke();
  ctx.setLineDash([]);

  // Park area
  ctx.fillStyle = "#223632";
  ctx.beginPath();
  ctx.roundRect(110, 490, 460, 250, 24);
  ctx.fill();

  // Hangout Plaza
  ctx.fillStyle = "#2e273d";
  ctx.beginPath();
  ctx.roundRect(650, 470, 320, 220, 24);
  ctx.fill();

  drawKoreanStreetProps(ctx);

  // Buildings & Locations
  for (const z of ZONES) {
    if (!z.type) continue;
    const isBuilding = ["cafe", "mart", "shop", "restaurant", "residential"].includes(z.type);
    if (isBuilding) {
      ctx.fillStyle = "#342e47";
      ctx.beginPath();
      ctx.roundRect(z.x, z.y, z.w, z.h, 16);
      ctx.fill();

      ctx.strokeStyle = "rgba(242, 167, 198, 0.35)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Storefront window glass highlight
      ctx.fillStyle = "rgba(157, 229, 208, 0.14)";
      ctx.beginPath();
      ctx.roundRect(z.x + 22, z.y + 56, z.w - 44, 34, 6);
      ctx.fill();

      // Awning / Sign banner
      ctx.fillStyle = z.type === "mart" ? "#9de5d0" : "#f2a7c6";
      ctx.beginPath();
      ctx.roundRect(z.x + 16, z.y + 14, z.w - 32, 30, 8);
      ctx.fill();

      ctx.fillStyle = "#191524";
      ctx.font = "bold 12px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(z.name, z.x + z.w / 2, z.y + 33);
    } else {
      ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
      ctx.font = "bold 13px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(z.name, z.x + z.w / 2, z.y + 28);
    }
  }

  // Decorative trees in park & plaza
  const trees = [
    [165, 545], [515, 545], [175, 685], [510, 685], [700, 520], [920, 520]
  ];
  for (const [tx, ty] of trees) {
    ctx.fillStyle = "#395e4f";
    ctx.beginPath();
    ctx.arc(tx, ty, 22, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#4f826d";
    ctx.beginPath();
    ctx.arc(tx - 4, ty - 4, 15, 0, Math.PI * 2);
    ctx.fill();
  }

  // Remote players (only real connected peers from multiplayer.js)
  for (const peer of remotePlayers) {
    ctx.fillStyle = "#9de5d0";
    ctx.beginPath();
    ctx.arc(peer.x, peer.y, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "11px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(peer.name || "Player", peer.x, peer.y - 22);
  }

  // Local player
  updateAvatarSprite();
  const px = state.position.x;
  const py = state.position.y;

  if (avatarImg) {
    ctx.drawImage(avatarImg, px - 34, py - 74, 68, 96);
  } else {
    ctx.fillStyle = "#f2a7c6";
    ctx.beginPath();
    ctx.arc(px, py, 16, 0, Math.PI * 2);
    ctx.fill();
  }

  // Player nameplate
  ctx.fillStyle = "rgba(20, 18, 27, 0.75)";
  ctx.beginPath();
  ctx.roundRect(px - 44, py - 92, 88, 18, 9);
  ctx.fill();
  ctx.fillStyle = "#f8f6fb";
  ctx.font = "bold 11px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(state.playerName || "Guest", px, py - 79);

  ctx.restore();
}