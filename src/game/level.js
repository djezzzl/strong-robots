// Random battlefield generator. Every level is guaranteed crossable by a robot on wheels.
import { createRng } from '../core/rng.js';
import { LEGS } from '../data/parts.js';
import { MAPS, SIZES, PICKUPS } from '../data/maps.js';
import { EMPTY, GROUND, CRATE, SPIKES, setCell, reachable, posKey, standsInColumn } from './terrain.js';

export const DIFFICULTY = {
  easy: { label: 'Easy', enemies: 2, pits: 1, pitWidth: 1, crates: 3, platforms: 1, hpScale: 0.8, dmgScale: 0.65, tier: 1 },
  normal: { label: 'Normal', enemies: 3, pits: 2, pitWidth: 2, crates: 5, platforms: 2, hpScale: 1, dmgScale: 0.85, tier: 2 },
  hard: { label: 'Hard', enemies: 4, pits: 3, pitWidth: 2, crates: 7, platforms: 3, hpScale: 1.25, dmgScale: 1, tier: 3 },
};

export const W = 18;
export const H = 10;

// opts: { map, size, players, enemies } — theme, board size and how many robots need spawn spots.
function tryGenerate(rng, cfg, opts) {
  const theme = MAPS[opts.map] || MAPS.city;
  const size = SIZES[opts.size] || SIZES.medium;
  const nPlayers = Math.max(1, opts.players ?? 3);
  const nEnemies = Math.max(1, opts.enemies ?? cfg.enemies);
  const spawnL = Math.max(3, nPlayers);
  const spawnR = Math.max(3, nEnemies);
  const w = Math.max(size.w, spawnL + spawnR + 8);
  const h = size.h;
  const scale = (w - spawnL - spawnR) / 12;
  const count = (n, mul) => Math.max(0, Math.round(n * mul * scale));
  const level = { w, h, cells: new Array(w * h).fill(EMPTY), crateHp: {}, pickups: {}, map: theme.id, size: size.id };
  const at = (x, y) => level.cells[y * w + x];
  const top = [];
  let t = rng.int(h - 4, h - 3);
  for (let x = 0; x < w; x++) {
    const inSpawn = x < spawnL || x >= w - spawnR;
    if (!inSpawn && x !== spawnL && rng.chance(theme.rough)) t += rng.pick([-1, 1]);
    t = Math.max(4, Math.min(h - 2, t));
    top.push(t);
  }
  const lo = spawnL + 1;
  const hi = w - spawnR - 2;
  const pits = new Set();
  for (let p = 0, tries = 0; p < count(cfg.pits, theme.pits) && tries < 40; tries++) {
    const width = rng.int(1, cfg.pitWidth);
    const start = rng.int(lo, hi - width);
    const edgeL = start - 1;
    const edgeR = start + width;
    const clash = [edgeL, ...Array.from({ length: width }, (_, i) => start + i), edgeR].some((x) => pits.has(x));
    if (clash || top[edgeL] !== top[edgeR]) continue;
    // Narrow pits are deep (jump over them); wide pits are shallow (walk through the spikes).
    const floor = width === 1 ? h - 1 : Math.min(h - 1, top[edgeL] + 1);
    for (let x = start; x < edgeR; x++) { top[x] = floor; pits.add(x); }
    p++;
  }
  for (let x = 0; x < w; x++) {
    for (let y = top[x]; y < h; y++) setCell(level, x, y, GROUND);
    if (pits.has(x)) setCell(level, x, top[x] - 1, SPIKES);
  }
  for (let i = 0; i < count(cfg.platforms, theme.platforms); i++) {
    const len = rng.int(2, 4);
    const sx = rng.int(lo, Math.max(lo, hi - len));
    const py = Math.min(...top.slice(sx, sx + len)) - rng.int(3, 4);
    if (py < 1) continue;
    for (let x = sx; x < sx + len; x++) setCell(level, x, py, GROUND);
  }
  let crates = 0;
  const wantCrates = count(cfg.crates, theme.crates);
  for (let attempt = 0; attempt < 60 && crates < wantCrates; attempt++) {
    const x = rng.int(lo, hi);
    const y = top[x] - 1;
    // A crate must only make a 1-high step, so its neighbours can't be lower ground or pits.
    const ok = !pits.has(x) && !pits.has(x - 1) && !pits.has(x + 1) && top[x - 1] <= top[x] && top[x + 1] <= top[x];
    if (!ok || at(x, y) !== EMPTY || at(x, y - 1) !== EMPTY || at(x, y - 2) !== EMPTY) continue;
    setCell(level, x, y, CRATE);
    level.crateHp[posKey(x, y)] = 30;
    crates++;
  }
  const landAt = (x) => {
    let y = 0;
    while (y + 1 < h && !(at(x, y + 1) === GROUND || at(x, y + 1) === CRATE)) y++;
    return y;
  };
  level.playerSpawns = Array.from({ length: nPlayers }, (_, x) => ({ x, y: top[x] - 1 }));
  level.enemySpawns = Array.from({ length: nEnemies }, (_, i) => ({ x: w - 1 - i, y: landAt(w - 1 - i) }));
  // Pickups sit on open ground in the middle of the map, never on spikes.
  const kinds = Object.keys(PICKUPS);
  const wantPickups = Math.round((size.pickups * w) / size.w);
  for (let attempt = 0, n = 0; attempt < 80 && n < wantPickups; attempt++) {
    const x = rng.int(lo, hi);
    const stands = standsInColumn(level, x).filter((y) => at(x, y) === EMPTY && !level.pickups[posKey(x, y)]);
    if (!stands.length) continue;
    level.pickups[posKey(x, rng.pick(stands))] = n === 0 ? 'heal' : rng.pick(kinds);
    n++;
  }
  return level;
}

// Both sides must be able to reach each other (one-way drops would trap robots).
export function isCrossable(level) {
  const fromPlayer = reachable(level, level.playerSpawns[0], LEGS.wheels, Infinity);
  const fromEnemy = reachable(level, level.enemySpawns[0], LEGS.wheels, Infinity);
  return level.enemySpawns.every((s) => fromPlayer.has(posKey(s.x, s.y)))
    && level.playerSpawns.every((s) => fromEnemy.has(posKey(s.x, s.y)));
}

export function generateLevel(difficulty = 'easy', seed = Date.now(), opts = {}) {
  const cfg = DIFFICULTY[difficulty] || DIFFICULTY.easy;
  const rng = createRng(seed);
  for (let i = 0; i < 300; i++) {
    // Wide pits can make a level impossible on wheels; narrow them if we keep failing.
    const level = tryGenerate(rng, i < 100 ? cfg : { ...cfg, pitWidth: 1, crates: Math.min(cfg.crates, 4) }, opts);
    if (isCrossable(level)) return { ...level, difficulty, seed };
  }
  throw new Error('Could not generate a crossable level');
}
