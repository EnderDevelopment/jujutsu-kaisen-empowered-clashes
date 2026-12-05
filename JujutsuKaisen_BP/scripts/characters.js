// Character and technique data for the Jujutsu Kaisen add-on.
// Each character has: title, max cursed energy (CE), regen rate, passive note,
// and three techniques with cost, cooldown (seconds) and an effect id.

export const CHARACTERS = {
  gojo: {
    title: "Satoru Gojo — The Strongest",
    maxCE: 100,
    regen: 3,
    techniques: [
      { name: "Cursed Technique Lapse: Blue", cost: 20, cooldown: 6, id: "blue",
        desc: "Pulls nearby enemies toward you and damages them." },
      { name: "Cursed Technique Reversal: Red", cost: 30, cooldown: 8, id: "red",
        desc: "Repels enemies with powerful burst damage and knockback." },
      { name: "Hollow Technique: Purple", cost: 80, cooldown: 45, id: "purple",
        desc: "Imaginary mass annihilates everything in front of you." }
    ]
  },
  sukuna: {
    title: "Ryomen Sukuna — King of Curses",
    maxCE: 120,
    regen: 3,
    techniques: [
      { name: "Dismantle", cost: 15, cooldown: 4, id: "dismantle",
        desc: "Slashes the enemy you are looking at from range." },
      { name: "Cleave", cost: 25, cooldown: 7, id: "cleave",
        desc: "Adjusts to the target's toughness — heavy melee slash." },
      { name: "Malevolent Shrine", cost: 90, cooldown: 60, id: "shrine",
        desc: "Domain Expansion: endless slashes hit everything nearby." }
    ]
  },
  itadori: {
    title: "Yuji Itadori — Sukuna's Vessel",
    maxCE: 70,
    regen: 4,
    techniques: [
      { name: "Divergent Fist", cost: 15, cooldown: 5, id: "divergent",
        desc: "A second cursed impact lands shortly after the punch." },
      { name: "Manji Kick", cost: 20, cooldown: 8, id: "manji",
        desc: "Leaping kick that launches the target." },
      { name: "Black Flash", cost: 35, cooldown: 20, id: "blackflash",
        desc: "Distorts space — massive critical damage." }
    ]
  },
  megumi: {
    title: "Megumi Fushiguro — Ten Shadows",
    maxCE: 90,
    regen: 3,
    techniques: [
      { name: "Divine Dogs", cost: 20, cooldown: 10, id: "divinedogs",
        desc: "Shadow blessing: speed and strength of the hounds." },
      { name: "Nue", cost: 30, cooldown: 12, id: "nue",
        desc: "Calls shadow lightning onto your target." },
      { name: "Chimera Shadow Garden", cost: 80, cooldown: 50, id: "garden",
        desc: "Incomplete domain floods the area with shadow strikes." }
    ]
  },
  nobara: {
    title: "Nobara Kugisaki — Straw Doll Technique",
    maxCE: 80,
    regen: 3,
    techniques: [
      { name: "Hairpin", cost: 20, cooldown: 6, id: "hairpin",
        desc: "Detonates cursed nails at the target position." },
      { name: "Resonance", cost: 30, cooldown: 10, id: "resonance",
        desc: "Damages your target's body through the straw doll." },
      { name: "Hairpin: Iron Field", cost: 60, cooldown: 35, id: "ironfield",
        desc: "A whole field of exploding nails." }
    ]
  },
  nanami: {
    title: "Kento Nanami — Ratio Technique",
    maxCE: 85,
    regen: 3,
    techniques: [
      { name: "Ratio Technique: Collapse", cost: 20, cooldown: 6, id: "ratio",
        desc: "Strikes the 7:3 weak point — guaranteed heavy damage." },
      { name: "Overtime", cost: 40, cooldown: 40, id: "overtime",
        desc: "Pushes past the limit: burst of strength and speed." },
      { name: "Ratio Chain Strike", cost: 55, cooldown: 25, id: "chain",
        desc: "A wide 7:3 line cut through all enemies ahead." }
    ]
  },
  todo: {
    title: "Aoi Todo — Boogie Woogie",
    maxCE: 85,
    regen: 3,
    techniques: [
      { name: "Boogie Woogie: Swap", cost: 15, cooldown: 5, id: "swap",
        desc: "Clap — swaps your position with the target." },
      { name: "Boogie Woogie: Trap", cost: 30, cooldown: 10, id: "trap",
        desc: "Swaps the target into mid-air, then slams it down." },
      { name: "My Brother's Combo", cost: 50, cooldown: 25, id: "combo",
        desc: "Barrage of brutal punches around you." }
    ]
  },
  maki: {
    title: "Maki Zenin — Heavenly Restriction",
    maxCE: 50,
    regen: 5,
    techniques: [
      { name: "Playful Cloud Swing", cost: 15, cooldown: 6, id: "cloud",
        desc: "Heavy three-section-staff sweep around you." },
      { name: "Heavenly Dash", cost: 20, cooldown: 8, id: "dash",
        desc: "Burst of superhuman speed toward your enemy." },
      { name: "Zenin Rampage", cost: 45, cooldown: 25, id: "rampage",
        desc: "Whirlwind of strikes on every nearby enemy." }
    ]
  },
  toji: {
    title: "Toji Fushiguro — Sorcerer Killer",
    maxCE: 40,
    regen: 6,
    techniques: [
      { name: "Inverted Spear of Heaven", cost: 15, cooldown: 8, id: "spear",
        desc: "Nullifying thrust — heavy damage and weakness." },
      { name: "Zero Range Assassination", cost: 25, cooldown: 10, id: "assassin",
        desc: "Instant kill-pressure on the closest enemy." },
      { name: "Curse Tool Storm", cost: 40, cooldown: 25, id: "storm",
        desc: "Throws a storm of cursed tools forward." }
    ]
  },
  yuta: {
    title: "Yuta Okkotsu — Rika's Vessel",
    maxCE: 110,
    regen: 3,
    techniques: [
      { name: "Rika's Grasp", cost: 25, cooldown: 8, id: "grasp",
        desc: "Rika seizes and crushes your target." },
      { name: "Cursed Speech: Explode", cost: 40, cooldown: 15, id: "speech",
        desc: "Your word makes the target detonate." },
      { name: "Rika: Full Manifestation", cost: 90, cooldown: 55, id: "manifest",
        desc: "Rika manifests and devastates the area." }
    ]
  },
  geto: {
    title: "Suguru Geto — Curse Manipulation",
    maxCE: 100,
    regen: 3,
    techniques: [
      { name: "Curse Swarm", cost: 20, cooldown: 7, id: "swarm",
        desc: "Releases curses that bite nearby enemies." },
      { name: "Uzumaki", cost: 45, cooldown: 20, id: "uzumaki",
        desc: "Fires a concentrated blast of merged curses." },
      { name: "Thousand Curse Rain", cost: 85, cooldown: 50, id: "rain",
        desc: "Maximum technique: curses rain down over the field." }
    ]
  }
};

export const CHARACTER_KEYS = Object.keys(CHARACTERS);
