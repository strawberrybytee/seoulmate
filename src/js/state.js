const STORAGE_KEY = "seoulmate_save_v1";

export const DEFAULT_APPEARANCE = {
  female: {
    gender: "female",
    face: "f_soft",
    hair: "f_long_wave",
    hijab: "none",
    top: "f_knit_cream",
    bottom: "f_pleat_skirt",
    outerwear: "none",
    shoes: "f_loafers",
    accessory: "acc_pearl",
    bag: "bag_tote",
    eyewear: "none"
  },
  male: {
    gender: "male",
    face: "m_sharp",
    hair: "m_comma",
    hijab: "none",
    top: "m_oxford_white",
    bottom: "m_wide_slacks",
    outerwear: "none",
    shoes: "m_derby",
    accessory: "acc_chain",
    bag: "bag_cross",
    eyewear: "none"
  }
};

const initialState = {
  playerName: "Guest",
  coins: 2500,
  status: "Exploring Seongsu-dong",
  currentZone: "Seongsu Main St.",
  appearance: structuredClone(DEFAULT_APPEARANCE.female),
  ownedItems: [
    "f_knit_cream", "f_pleat_skirt", "f_loafers", "acc_pearl", "bag_tote",
    "m_oxford_white", "m_wide_slacks", "m_derby", "acc_chain", "bag_cross",
    "hijab_chiffon_rose", "hijab_mocha"
  ],
  friends: [
    { id: "sample_1", name: "Minji (Sample)", status: "Offline — add live backend" }
  ],
  settings: {
    soundEnabled: true,
    voiceEnabled: false,
    safeChatFilter: true
  },
  position: { x: 420, y: 310 },
  chatLog: [
    { sender: "System", text: "Welcome to SEOULMATE. You are in Local Sandbox Mode. Real multiplayer connects via Firebase/Supabase in Phase 4.", isSystem: true }
  ]
};

export let state = loadState();

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(initialState);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(initialState),
      ...parsed,
      appearance: { ...structuredClone(DEFAULT_APPEARANCE.female), ...(parsed.appearance || {}) },
      settings: { ...initialState.settings, ...(parsed.settings || {}) }
    };
  } catch {
    return structuredClone(initialState);
  }
}

export function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.warn("Could not save state:", err);
  }
}

export function resetState() {
  state = structuredClone(initialState);
  saveState();
  return state;
}
