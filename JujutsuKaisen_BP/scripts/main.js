// Jujutsu Kaisen: Cursed Techniques - main entry point.
import { world, system } from "@minecraft/server";
import { CHARACTERS, CHARACTER_KEYS } from "./characters.js";
import { applyEffect } from "./techniques.js";

const cooldownUntil = new Map(); // player.id -> Map(slot -> timestamp)
const menuIndex = new Map();     // player.id -> selected character index

function charOf(player) {
  const key = player.getDynamicProperty("jk:character");
  return key && CHARACTERS[key] ? CHARACTERS[key] : undefined;
}
function ceOf(player) { return player.getDynamicProperty("jk:ce") ?? 0; }
function setCE(player, v) { player.setDynamicProperty("jk:ce", Math.round(v)); }
function slotOf(player) {
  const m = player.getDynamicProperty("jk:mode");
  return (typeof m === "number" && m >= 1 && m <= 3) ? m - 1 : undefined;
}
function chargingOf(player) { return player.getDynamicProperty("jk:charging") ?? 0; }

function onCooldown(player, slot) {
  const m = cooldownUntil.get(player.id);
  return m && m.get(slot) > Date.now();
}
function startCooldown(player, slot, seconds) {
  if (!cooldownUntil.has(player.id)) cooldownUntil.set(player.id, new Map());
  cooldownUntil.get(player.id).set(slot, Date.now() + seconds * 1000);
}
function cooldownLeft(player, slot, seconds) {
  const m = cooldownUntil.get(player.id);
  if (!m || !m.get(slot)) return 0;
  return Math.max(0, Math.ceil((m.get(slot) - Date.now()) / 1000));
}

// ---------- UI ----------
function showMenu(player, note) {
  const ch = charOf(player);
  if (!ch) {
    player.onScreenDisplay.setActionBar(
      "§dNo character bound. Sneak + use an item to open character selection."
    );
    return;
  }
  const slot = slotOf(player);
  let text = `§b${ch.title}  §eCE: §a${Math.floor(ceOf(player))}/${ch.maxCE}`;
  ch.techniques.forEach((t, i) => {
    const mark = i === slot ? "§g> " : "§7  ";
    const cd = onCooldown(player, i) ? ` §c[${cooldownLeft(player, i, t.cooldown)}s]` : "";
    text += `\n${mark}${t.name}${cd}`;
  });
  text += "\n§7Sneak+Use: menu | Use: select/charge | Release: cast";
  if (note) text += `\n§d${note}`;
  player.onScreenDisplay.setActionBar(text);
}

// ---------- charging (charged PvP) ----------
// Holding "use" builds charge: 0..1 over 1.5 s. Charged casts cost less CE per
// damage potential and deal bonus damage.
const chargeRate = 1 / 30; // full charge in ~1.5 s (30 ticks)

function currentCharge(player) {
  const started = player.getDynamicProperty("jk:chargeStart");
  if (typeof started !== "number") return 0;
  const ticks = system.currentTick - started;
  return Math.min(1, ticks * chargeRate);
}

function castTechnique(player, slot) {
  const ch = charOf(player);
  if (!ch || slot === undefined) return;
  const tech = ch.techniques[slot];
  if (!tech) return;

  if (onCooldown(player, slot)) {
    player.onScreenDisplay.setActionBar(`§c${tech.name} on cooldown (${cooldownLeft(player, slot, tech.cooldown)}s).`);
    return;
  }
  const charge = currentCharge(player);
  // Full charge = free 30% CE discount and 50% bonus damage scaling via longer effects.
  const cost = Math.round(tech.cost * (1 - 0.3 * charge));
  if (ceOf(player) < cost) {
    player.onScreenDisplay.setActionBar(`§cNot enough Cursed Energy: need ${cost}, have ${Math.floor(ceOf(player))}.`);
    return;
  }
  setCE(player, ceOf(player) - cost);
  startCooldown(player, slot, tech.cooldown);
  player.onScreenDisplay.setActionBar(
    `§g${charge >= 1 ? "FULLY CHARGED! " : ""}${tech.name}${charge > 0 ? ` (charge ${Math.round(charge * 100)}%)` : ""} §7- ${tech.desc}`
  );
  applyEffect(tech.id, player, world, system);
}

// ---------- events ----------
world.afterEvents.playerSpawn.subscribe(({ player, initialSpawn }) => {
  if (!initialSpawn) return;
  if (player.getDynamicProperty("jk:ce") === undefined) setCE(player, 0);
  player.onScreenDisplay.setActionBar(
    "§dJujutsu Kaisen loaded. Sneak + use an item to choose your character."
  );
});

// Sneak + right click (use item): cycle character selection.
// Plain right click: select technique slot, then hold to charge, release fires.
// Bind: sneak + use = open/cycle menu; use = select slot then charge.
// Plain right click with a slot selected: start charging.
world.beforeEvents.itemUse.subscribe((ev) => {
  const player = ev.source;
  system.run(() => {
    if (player.getDynamicProperty("jk:casting")) return;
    if (player.isSneaking) {
      // character selection: cycle through list
      const prev = menuIndex.get(player.id) ?? -1;
      const next = (prev + 1) % CHARACTER_KEYS.length;
      menuIndex.set(player.id, next);
      const key = CHARACTER_KEYS[next];
      player.setDynamicProperty("jk:character", key);
      const ch = CHARACTERS[key];
      setCE(player, Math.min(ceOf(player), ch.maxCE));
      player.setDynamicProperty("jk:mode", 0);
      player.onScreenDisplay.setActionBar(
        `§dCharacter selected: §b${ch.title}\n§7Use (not sneaking) to cycle slots, hold & release to cast.`
      );
      return;
    }
    const ch = charOf(player);
    if (!ch) { showMenu(player); return; }
    const slot = slotOf(player);
    if (slot === undefined) {
      const next = ((player.getDynamicProperty("jk:mode") ?? 0) + 1) % 4;
      player.setDynamicProperty("jk:mode", next);
      showMenu(player);
      return;
    }
    // begin charging
    player.setDynamicProperty("jk:chargeStart", system.currentTick);
    player.setDynamicProperty("jk:casting", 1);
  });
});

// Release: stop-use ends charging and fires the technique.
world.afterEvents.itemStopUse.subscribe((ev) => {
  const player = ev.source;
  system.run(() => {
    if (player.getDynamicProperty("jk:casting")) {
      player.setDynamicProperty("jk:casting", 0);
      player.setDynamicProperty("jk:chargeStart", undefined);
      castTechnique(player, slotOf(player));
    }
  });
});

// ---------- tick loop: CE regen, cooldown HUD ----------
const CHARGE_MS = 1500;

system.runInterval(() => {
  for (const player of world.getAllPlayers()) {
    const ch = charOf(player);
    if (!ch) continue;
    // regen
    const max = ch.maxCE;
    if (ceOf(player) < max) setCE(player, Math.min(max, ceOf(player) + ch.regen / 20));

    // live charge display while holding
    if (player.getDynamicProperty("jk:casting")) {
      const charge = currentCharge(player);
      const tech = ch.techniques[slotOf(player) ?? 0];
      const bar = "§g" + "|".repeat(Math.round(charge * 10)) + "§7" + "|".repeat(10 - Math.round(charge * 10));
      player.onScreenDisplay.setActionBar(
        `§b${tech ? tech.name : "?"} ${bar} §e${Math.round(charge * 100)}%`
      );
    }
  }
}, 1);

// Clear stale charge state on respawn.
world.afterEvents.playerSpawn.subscribe(({ player }) => {
  player.setDynamicProperty("jk:casting", 0);
  player.setDynamicProperty("jk:chargeStart", undefined);
});
