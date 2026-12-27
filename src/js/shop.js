import { state, saveState } from "./state.js";
import { CATALOG } from "./character.js";

export function getShopItemsForGender(gender) {
  const g = gender === "male" ? "male" : "female";
  const slots = ["hijab", "top", "bottom", "outerwear", "shoes", "accessory", "bag", "eyewear"];
  const items = [];

  for (const slot of slots) {
    const list = CATALOG[g]?.[slot] || [];
    for (const item of list) {
      if (item.id === "none" || item.price <= 0) continue;
      items.push({
        ...item,
        slot,
        gender: g,
        owned: state.ownedItems.includes(item.id)
      });
    }
  }
  return items;
}

export function buyItem(item) {
  if (!item) return { ok: false, reason: "Item not found" };
  if (state.ownedItems.includes(item.id)) {
    return { ok: false, reason: "Already in closet" };
  }
  if (state.coins < item.price) {
    return { ok: false, reason: "Not enough Won (₩)" };
  }

  state.coins -= item.price;
  state.ownedItems.push(item.id);
  saveState();
  return { ok: true, item };
}

export function earnCoins(amount) {
  state.coins += amount;
  saveState();
}