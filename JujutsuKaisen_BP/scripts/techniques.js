// Technique effect implementations.
// Every function receives (player, world, system, target).

function lookTarget(player, maxDist = 24) {
  const hit = player.getBlockFromViewDirection({ maxDistance: maxDist, includePassableBlocks: false });
  void hit;
  const hits = player.getEntitiesFromViewDirection({ maxDistance: maxDist });
  return hits.length > 0 ? hits[0].entity : undefined;
}

function nearestEnemies(player, world, radius) {
  const dim = player.dimension;
  const loc = player.location;
  return dim.getEntities({ location: loc, maxDistance: radius, excludeNames: [player.name] })
    .filter(e => e.typeId !== "minecraft:player" || e.id !== player.id);
}

function ceDamage(world, target, amount) {
  try { target.applyDamage(amount); } catch { /* entity gone */ }
}

function knockAway(target, player, power, lift) {
  const dx = target.location.x - player.location.x;
  const dz = target.location.z - player.location.z;
  const d = Math.max(0.1, Math.sqrt(dx * dx + dz * dz));
  try {
    target.applyKnockback(dx / d * power, dz / d * power, lift, 0.2);
  } catch { /* ignore */ }
}

function pullToward(target, player, power) {
  const dx = player.location.x - target.location.x;
  const dz = player.location.z - target.location.z;
  try { target.applyKnockback(dx * power, dz * power, 0.1, 0); } catch { /* ignore */ }
}

export const EFFECTS = {
  // --- Gojo ---
  blue(player, world, system) {
    const enemies = nearestEnemies(player, world, 10);
    for (const e of enemies) {
      pullToward(e, player, 0.8);
      ceDamage(world, e, 6);
    }
  },
  red(player, world, system) {
    const enemies = nearestEnemies(player, world, 8);
    for (const e of enemies) {
      ceDamage(world, e, 12);
      knockAway(e, player, 2.5, 0.6);
    }
  },
  purple(player, world, system) {
    const dir = player.getViewDirection();
    for (let step = 2; step <= 24; step += 2) {
      const loc = {
        x: player.location.x + dir.x * step,
        y: player.location.y + dir.y * step,
        z: player.location.z + dir.z * step
      };
      const enemies = player.dimension.getEntities({ location: loc, maxDistance: 4 })
        .filter(e => e.id !== player.id);
      for (const e of enemies) ceDamage(world, e, 25);
    }
  },
  // --- Sukuna ---
  dismantle(player, world, system) {
    const t = lookTarget(player);
    if (t) ceDamage(world, t, 10);
    else ceDamage(world, player, 0); // no target, no effect
  },
  cleave(player, world, system) {
    const t = lookTarget(player, 5);
    if (t) ceDamage(world, t, 16);
  },
  shrine(player, world, system) {
    const enemies = nearestEnemies(player, world, 14);
    let ticks = 0;
    const interval = system.runInterval(() => {
      ticks++;
      for (const e of nearestEnemies(player, world, 14)) ceDamage(world, e, 5);
      if (ticks >= 8) system.clearRun(interval);
    }, 10);
  },
  // --- Itadori ---
  divergent(player, world, system) {
    const t = lookTarget(player, 4);
    if (t) {
      ceDamage(world, t, 7);
      system.runTimeout(() => ceDamage(world, t, 9), 10);
    }
  },
  manji(player, world, system) {
    const t = lookTarget(player, 10);
    if (t) {
      ceDamage(world, t, 10);
      knockAway(t, player, 1.5, 1.0);
    }
  },
  blackflash(player, world, system) {
    const t = lookTarget(player, 4);
    if (t) ceDamage(world, t, 26);
  },
  // --- Megumi ---
  divinedogs(player, world, system) {
    player.addEffect("speed", 200, { amplifier: 1, showParticles: true });
    player.addEffect("strength", 200, { amplifier: 1, showParticles: true });
  },
  nue(player, world, system) {
    const t = lookTarget(player);
    if (t) {
      ceDamage(world, t, 14);
      try { t.addEffect("weakness", 100, { amplifier: 0 }); } catch { /* ignore */ }
    }
  },
  garden(player, world, system) {
    let ticks = 0;
    const interval = system.runInterval(() => {
      ticks++;
      for (const e of nearestEnemies(player, world, 12)) {
        ceDamage(world, e, 4);
        try { e.addEffect("slowness", 60, { amplifier: 1 }); } catch { /* ignore */ }
      }
      if (ticks >= 10) system.clearRun(interval);
    }, 8);
  },
  // --- Nobara ---
  hairpin(player, world, system) {
    const t = lookTarget(player);
    if (t) {
      ceDamage(world, t, 8);
      system.runTimeout(() => {
        for (const e of player.dimension.getEntities({ location: t.location, maxDistance: 3 }))
          if (e.id !== player.id) ceDamage(world, e, 10);
      }, 12);
    }
  },
  resonance(player, world, system) {
    const t = lookTarget(player, 32);
    if (t) {
      ceDamage(world, t, 16);
      try { t.addEffect("weakness", 120, { amplifier: 1 }); } catch { /* ignore */ }
    }
  },
  ironfield(player, world, system) {
    for (const e of nearestEnemies(player, world, 10)) ceDamage(world, e, 18);
  },
  // --- Nanami ---
  ratio(player, world, system) {
    const t = lookTarget(player, 4);
    if (t) ceDamage(world, t, 18);
  },
  overtime(player, world, system) {
    player.addEffect("strength", 300, { amplifier: 2, showParticles: true });
    player.addEffect("speed", 300, { amplifier: 1, showParticles: true });
    player.addEffect("resistance", 300, { amplifier: 0, showParticles: true });
  },
  chain(player, world, system) {
    const dir = player.getViewDirection();
    for (let step = 1; step <= 12; step++) {
      const loc = {
        x: player.location.x + dir.x * step * 1.5,
        y: player.location.y, z: player.location.z + dir.z * step * 1.5
      };
      for (const e of player.dimension.getEntities({ location: loc, maxDistance: 2.5 }))
        if (e.id !== player.id) ceDamage(world, e, 12);
    }
  },
  // --- Todo ---
  swap(player, world, system) {
    const t = lookTarget(player, 16);
    if (t) {
      const p = player.location, q = t.location;
      try { t.teleport({ x: p.x, y: p.y, z: p.z }); } catch { /* ignore */ }
      player.teleport({ x: q.x, y: q.y, z: q.z });
    }
  },
  trap(player, world, system) {
    const t = lookTarget(player, 16);
    if (t) {
      const p = player.location;
      try { t.teleport({ x: p.x, y: p.y + 8, z: p.z }); } catch { /* ignore */ }
      system.runTimeout(() => ceDamage(world, t, 14), 12);
    }
  },
  combo(player, world, system) {
    for (const e of nearestEnemies(player, world, 6)) {
      ceDamage(world, e, 8);
      system.runTimeout(() => ceDamage(world, e, 8), 8);
      system.runTimeout(() => ceDamage(world, e, 8), 16);
    }
  },
  // --- Maki / Toji ---
  cloud(player, world, system) {
    for (const e of nearestEnemies(player, world, 5)) {
      ceDamage(world, e, 14);
      knockAway(e, player, 1.8, 0.3);
    }
  },
  dash(player, world, system) {
    player.addEffect("speed", 100, { amplifier: 3, showParticles: true });
    const t = lookTarget(player, 16);
    if (t) ceDamage(world, t, 10);
  },
  rampage(player, world, system) {
    for (const e of nearestEnemies(player, world, 8)) ceDamage(world, e, 16);
  },
  spear(player, world, system) {
    const t = lookTarget(player, 4);
    if (t) {
      ceDamage(world, t, 12);
      try { t.addEffect("weakness", 200, { amplifier: 1 }); } catch { /* ignore */ }
    }
  },
  assassin(player, world, system) {
    const enemies = nearestEnemies(player, world, 3).sort((a, b) =>
      dist(a, player) - dist(b, player));
    if (enemies.length > 0) ceDamage(world, enemies[0], 20);
  },
  storm(player, world, system) {
    const dir = player.getViewDirection();
    for (let step = 1; step <= 10; step++) {
      const loc = {
        x: player.location.x + dir.x * step * 2,
        y: player.location.y, z: player.location.z + dir.z * step * 2
      };
      for (const e of player.dimension.getEntities({ location: loc, maxDistance: 3 }))
        if (e.id !== player.id) ceDamage(world, e, 7);
    }
  },
  // --- Yuta ---
  grasp(player, world, system) {
    const t = lookTarget(player);
    if (t) {
      ceDamage(world, t, 14);
      knockAway(t, player, 1.2, 0.4);
    }
  },
  speech(player, world, system) {
    const t = lookTarget(player, 24);
    if (t) {
      ceDamage(world, t, 18);
      try { t.setOnFire(5, true); } catch { /* ignore */ }
    }
  },
  manifest(player, world, system) {
    for (const e of nearestEnemies(player, world, 12)) ceDamage(world, e, 30);
  },
  // --- Geto ---
  swarm(player, world, system) {
    for (const e of nearestEnemies(player, world, 8)) {
      ceDamage(world, e, 7);
      try { e.addEffect("poison", 80, { amplifier: 0 }); } catch { /* ignore */ }
    }
  },
  uzumaki(player, world, system) {
    const t = lookTarget(player, 20);
    if (t) ceDamage(world, t, 22);
  },
  rain(player, world, system) {
    let ticks = 0;
    const interval = system.runInterval(() => {
      ticks++;
      for (const e of nearestEnemies(player, world, 14)) ceDamage(world, e, 6);
      if (ticks >= 9) system.clearRun(interval);
    }, 10);
  }
};

function dist(a, b) {
  const dx = a.location.x - b.location.x;
  const dz = a.location.z - b.location.z;
  return dx * dx + dz * dz;
}

export function applyEffect(effectId, player, world, system) {
  const fn = EFFECTS[effectId];
  if (fn) fn(player, world, system);
}
