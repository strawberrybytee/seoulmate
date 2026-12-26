import { state, saveState } from "./state.js";

const BLOCKED_WORDS = ["badword1", "badword2", "spamlink"];

export function sanitizeChatText(rawText, filterEnabled = true) {
  const trimmed = String(rawText || "").trim().slice(0, 180);
  if (!trimmed) return "";
  if (!filterEnabled) return trimmed;

  let cleaned = trimmed;
  for (const word of BLOCKED_WORDS) {
    const regex = new RegExp(word, "gi");
    cleaned = cleaned.replace(regex, "***");
  }
  return cleaned;
}

export function postLocalChatMessage(text) {
  const safeText = sanitizeChatText(text, state.settings.safeChatFilter);
  if (!safeText) return null;

  const entry = {
    id: `msg_${Date.now()}`,
    sender: state.playerName || "Guest",
    text: safeText,
    zone: state.currentZone,
    timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    isSystem: false
  };

  state.chatLog.push(entry);
  if (state.chatLog.length > 80) {
    state.chatLog.shift();
  }
  saveState();
  return entry;
}

export function reportChatMessage(messageId) {
  const target = state.chatLog.find((m) => m.id === messageId);
  if (!target) return false;
  target.reported = true;
  target.text = "[Message hidden after report]";
  saveState();
  return true;
}

export function addFriendByName(name) {
  const cleanName = String(name || "").trim().slice(0, 16);
  if (!cleanName) return { ok: false, reason: "Enter a player name." };
  if (state.friends.some((f) => f.name.toLowerCase() === cleanName.toLowerCase())) {
    return { ok: false, reason: "Already in friends list." };
  }

  state.friends.push({
    id: `friend_${Date.now()}`,
    name: cleanName,
    status: "Invite saved (connects when backend is live)"
  });
  saveState();
  return { ok: true };
}