export const CATALOG = {
  female: {
    face: [
      { id: "f_soft", label: "Soft Almond", skin: "#f4d7c8", lip: "#d97d8a", brow: "#3c2f2d", price: 0 },
      { id: "f_chic", label: "Chic Cat-Eye", skin: "#ecd0be", lip: "#c96274", brow: "#2d2424", price: 0 },
      { id: "f_warm", label: "Warm Honey", skin: "#e0b69b", lip: "#c56b6e", brow: "#302320", price: 0 }
    ],
    hair: [
      { id: "f_long_wave", label: "Long Waves", color: "#2b2124", style: "wave", price: 0 },
      { id: "f_hush_cut", label: "Hush Cut", color: "#4a332d", style: "hush", price: 0 },
      { id: "f_low_bun", label: "Chic Low Bun", color: "#231e24", style: "bun", price: 0 }
    ],
    hijab: [
      { id: "none", label: "No Hijab", color: "transparent", price: 0 },
      { id: "hijab_chiffon_rose", label: "Dusty Rose Chiffon", color: "#d6a4ae", price: 0 },
      { id: "hijab_mocha", label: "Mocha Satin", color: "#9c7c6a", price: 0 },
      { id: "hijab_sage", label: "Sage Silk", color: "#9fb5a6", price: 350 },
      { id: "hijab_black", label: "Midnight Shawl", color: "#282530", price: 300 }
    ],
    top: [
      { id: "f_knit_cream", label: "Cream Ribbon Knit", color: "#f3e6d8", price: 0 },
      { id: "f_blouse_blush", label: "Seongsu Satin Blouse", color: "#e6b8c4", price: 450 },
      { id: "f_modest_tunic", label: "Modest Linen Tunic", color: "#d7e0d8", price: 500 }
    ],
    bottom: [
      { id: "f_pleat_skirt", label: "Pleated Midi Skirt", color: "#3d3748", price: 0 },
      { id: "f_wide_denim", label: "Wide Ivory Denim", color: "#ebe6df", price: 400 },
      { id: "f_palazzo_black", label: "Tailored Palazzo", color: "#26232e", price: 480 }
    ],
    outerwear: [
      { id: "none", label: "None", color: "transparent", price: 0 },
      { id: "f_trench", label: "Beige Trench Coat", color: "#c9b39c", price: 750 },
      { id: "f_tweed", label: "Cropped Tweed Jacket", color: "#4e4459", price: 800 }
    ],
    shoes: [
      { id: "f_loafers", label: "Chunky Loafers", color: "#231f28", price: 0 },
      { id: "f_maryjane", label: "Cream Mary Janes", color: "#e8dfd5", price: 350 }
    ],
    accessory: [
      { id: "acc_pearl", label: "Pearl Studs", color: "#f6f2ef", price: 0 },
      { id: "acc_ribbon", label: "Velvet Ribbon", color: "#9e4b62", price: 200 },
      { id: "none", label: "None", color: "transparent", price: 0 }
    ],
    bag: [
      { id: "bag_tote", label: "Canvas Tote", color: "#dfd5c7", price: 0 },
      { id: "bag_mini", label: "Mini Leather Bag", color: "#423438", price: 550 },
      { id: "none", label: "None", color: "transparent", price: 0 }
    ],
    eyewear: [
      { id: "none", label: "None", color: "transparent", price: 0 },
      { id: "eye_metal", label: "Thin Gold Frames", color: "#d4af7a", price: 250 },
      { id: "eye_sun", label: "Seoul Tint Shades", color: "#2f2a38", price: 320 }
    ]
  },
  male: {
    face: [
      { id: "m_sharp", label: "Sharp Seoul", skin: "#f0d2c0", lip: "#c9837c", brow: "#282224", price: 0 },
      { id: "m_soft", label: "Soft Idol", skin: "#f5dac9", lip: "#cf8c88", brow: "#3b2f2c", price: 0 },
      { id: "m_tan", label: "Warm Bronze", skin: "#dfb496", lip: "#b8746a", brow: "#2a1f1c", price: 0 }
    ],
    hair: [
      { id: "m_comma", label: "Comma Hair", color: "#221e24", style: "comma", price: 0 },
      { id: "m_two_block", label: "Two-Block Cut", color: "#382c2a", style: "twoblock", price: 0 },
      { id: "m_perm", label: "Shadow Perm", color: "#2a2326", style: "perm", price: 0 }
    ],
    hijab: [
      { id: "none", label: "Not Applicable", color: "transparent", price: 0 }
    ],
    top: [
      { id: "m_oxford_white", label: "Oversized Oxford", color: "#f2f0f5", price: 0 },
      { id: "m_knit_charcoal", label: "Charcoal Knit Vest", color: "#43404f", price: 450 },
      { id: "m_hoodie_sage", label: "Heavyweight Hoodie", color: "#8ba396", price: 500 }
    ],
    bottom: [
      { id: "m_wide_slacks", label: "Wide Charcoal Slacks", color: "#2e2b36", price: 0 },
      { id: "m_cargo_stone", label: "Stone Cargo Pants", color: "#b8b0a3", price: 460 }
    ],
    outerwear: [
      { id: "none", label: "None", color: "transparent", price: 0 },
      { id: "m_blazer", label: "Boxy Black Blazer", color: "#1e1b24", price: 820 },
      { id: "m_bomber", label: "Suede Bomber", color: "#6e564a", price: 780 }
    ],
    shoes: [
      { id: "m_derby", label: "Matte Derby Shoes", color: "#1e1a24", price: 0 },
      { id: "m_sneaker", label: "Minimal Sneakers", color: "#ece8e1", price: 420 }
    ],
    accessory: [
      { id: "acc_chain", label: "Silver Pendant", color: "#d7dbe2", price: 0 },
      { id: "none", label: "None", color: "transparent", price: 0 }
    ],
    bag: [
      { id: "bag_cross", label: "Leather Crossbody", color: "#2a2530", price: 0 },
      { id: "none", label: "None", color: "transparent", price: 0 }
    ],
    eyewear: [
      { id: "none", label: "None", color: "transparent", price: 0 },
      { id: "eye_horn", label: "Horn-Rim Glasses", color: "#2b242a", price: 280 }
    ]
  }
};

export function findItem(gender, slot, itemId) {
  const list = CATALOG[gender]?.[slot] || [];
  return list.find((i) => i.id === itemId) || list[0] || { id: "none", label: "None", color: "transparent" };
}

export function renderCharacterSVG(appearance, size = "full") {
  const g = appearance.gender === "male" ? "male" : "female";
  const face = findItem(g, "face", appearance.face);
  const hair = findItem(g, "hair", appearance.hair);
  const hijab = g === "female" ? findItem(g, "hijab", appearance.hijab) : { id: "none" };
  const top = findItem(g, "top", appearance.top);
  const bottom = findItem(g, "bottom", appearance.bottom);
  const outer = findItem(g, "outerwear", appearance.outerwear);
  const shoes = findItem(g, "shoes", appearance.shoes);
  const acc = findItem(g, "accessory", appearance.accessory);
  const bag = findItem(g, "bag", appearance.bag);
  const eyewear = findItem(g, "eyewear", appearance.eyewear);

  const hasHijab = g === "female" && hijab.id !== "none";
  const viewBox = size === "head" ? "58 18 84 86" : "0 0 200 290";

  return `
    <svg viewBox="${viewBox}" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <!-- Shadow -->
      <ellipse cx="100" cy="274" rx="44" ry="8" fill="rgba(0,0,0,0.28)"/>

      <!-- Hair Back (if no hijab) -->
      ${!hasHijab && g === "female" ? `
        <path d="M68 72 C56 112, 58 158, 70 176 L130 176 C142 158, 144 112, 132 72 Z" fill="${hair.color}"/>
      ` : ""}

      <!-- Hijab Drape Back -->
      ${hasHijab ? `
        <path d="M64 60 C52 108, 56 146, 74 162 L126 162 C144 146, 148 108, 136 60 C130 32, 70 32, 64 60 Z" fill="${hijab.color}"/>
      ` : ""}

      <!-- Legs / Bottom -->
      ${g === "female" && bottom.id.includes("skirt") ? `
        <path d="M74 164 L126 164 L138 232 L62 232 Z" fill="${bottom.color}"/>
        <rect x="81" y="230" width="12" height="30" rx="5" fill="${face.skin}"/>
        <rect x="107" y="230" width="12" height="30" rx="5" fill="${face.skin}"/>
      ` : `
        <path d="M74 164 L126 164 L128 258 L104 258 L100 198 L96 258 L72 258 Z" fill="${bottom.color}"/>
      `}

      <!-- Shoes -->
      <rect x="70" y="256" width="26" height="14" rx="6" fill="${shoes.color}"/>
      <rect x="104" y="256" width="26" height="14" rx="6" fill="${shoes.color}"/>

      <!-- Arms -->
      <path d="M70 106 L54 166 L68 172 L78 122 Z" fill="${outer.id !== 'none' ? outer.color : top.color}"/>
      <path d="M130 106 L146 166 L132 172 L122 122 Z" fill="${outer.id !== 'none' ? outer.color : top.color}"/>
      <circle cx="60" cy="172" r="7" fill="${face.skin}"/>
      <circle cx="140" cy="172" r="7" fill="${face.skin}"/>

      <!-- Neck & Top -->
      <rect x="91" y="88" width="18" height="22" rx="6" fill="${face.skin}"/>
      <path d="M70 104 Q100 96 130 104 L128 168 L72 168 Z" fill="${top.color}"/>

      <!-- Outerwear Layer -->
      ${outer.id !== "none" ? `
        <path d="M68 102 L89 102 L87 192 L64 192 Z" fill="${outer.color}"/>
        <path d="M111 102 L132 102 L136 192 L113 192 Z" fill="${outer.color}"/>
      ` : ""}

      <!-- Accessory -->
      ${acc.id === "acc_chain" ? `<path d="M88 102 Q100 124 112 102" fill="none" stroke="${acc.color}" stroke-width="2"/><circle cx="100" cy="116" r="3" fill="${acc.color}"/>` : ""}
      ${acc.id === "acc_ribbon" ? `<path d="M92 106 L108 106 L100 112 Z" fill="${acc.color}"/>` : ""}

      <!-- Head -->
      <ellipse cx="100" cy="66" rx="26" ry="30" fill="${face.skin}"/>

      <!-- Facial Features (Webtoon-inspired proportions) -->
      <path d="M82 58 Q88 55 93 58" fill="none" stroke="${face.brow}" stroke-width="2" stroke-linecap="round"/>
      <path d="M107 58 Q112 55 118 58" fill="none" stroke="${face.brow}" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="88" cy="65" rx="3.2" ry="4" fill="#231c24"/>
      <ellipse cx="112" cy="65" rx="3.2" ry="4" fill="#231c24"/>
      <circle cx="89" cy="63.5" r="1.1" fill="#fff"/>
      <circle cx="113" cy="63.5" r="1.1" fill="#fff"/>
      <path d="M100 68 L99 75 L102 75" fill="none" stroke="rgba(120,70,60,0.45)" stroke-width="1.4" stroke-linecap="round"/>
      <path d="M93 82 Q100 86 107 82" fill="none" stroke="${face.lip}" stroke-width="2.4" stroke-linecap="round"/>

      <!-- Eyewear -->
      ${eyewear.id !== "none" ? `
        <rect x="80" y="60" width="16" height="10" rx="3" fill="${eyewear.id === 'eye_sun' ? 'rgba(40,32,48,0.65)' : 'none'}" stroke="${eyewear.color}" stroke-width="2"/>
        <rect x="104" y="60" width="16" height="10" rx="3" fill="${eyewear.id === 'eye_sun' ? 'rgba(40,32,48,0.65)' : 'none'}" stroke="${eyewear.color}" stroke-width="2"/>
        <line x1="96" y1="65" x2="104" y2="65" stroke="${eyewear.color}" stroke-width="2"/>
      ` : ""}

      <!-- Hair Front OR Hijab Wrap -->
      ${hasHijab ? `
        <path d="M68 58 C68 30, 132 30, 132 58 C132 76, 126 92, 118 96 C122 80, 122 50, 100 44 C78 50, 78 80, 82 96 C74 92, 68 76, 68 58 Z" fill="${hijab.color}"/>
        <path d="M74 92 Q100 116 126 92 L122 114 Q100 132 78 114 Z" fill="${hijab.color}" opacity="0.92"/>
      ` : `
        <path d="M72 60 C70 30, 130 30, 128 60 C120 44, 108 42, 100 50 C92 42, 80 44, 72 60 Z" fill="${hair.color}"/>
      `}

      <!-- Bag -->
      ${bag.id !== "none" ? `
        <line x1="120" y1="106" x2="132" y2="152" stroke="${bag.color}" stroke-width="2.5"/>
        <rect x="122" y="150" width="24" height="22" rx="4" fill="${bag.color}"/>
      ` : ""}
    </svg>
  `;
}