import { state, saveState } from "./state.js";
import { CATALOG, findItem } from "./character.js";

export function getOwnedItemsBySlot(slot) {
  const g = state.appearance.gender === "male" ? "male" : "female";
  const list = CATALOG[g]?.[slot] || [];
  return list.filter((item) => item.id === "none" || item.price === 0 || state.ownedItems.includes(item.id));
}

export function equipSlotItem(slot, itemId) {
  const g = state.appearance.gender === "male" ? "male" : "female";
  const valid = findItem(g, slot, itemId);
  state.appearance[slot] = valid.id;
  saveState();
  return valid;
}