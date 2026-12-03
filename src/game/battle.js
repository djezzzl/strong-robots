// Battle state machine. Every action mutates state and returns events for the view to animate.
import { createRng } from '../core/rng.js';
import { HEADS, ARMS, LEGS, BODIES, ARMORS, GUARD } from '../data/parts.js';
import { BOSSES, PICKUPS } from '../data/maps.js';
import { buildUnit } from './robot.js';
import { canMerge, mergeUnits, recipeFor, RECIPES } from './merge.js';
import { generateLevel, DIFFICULTY } from './level.js';
import { reachable, pathTo, posKey, cellAt, setCell, isSolid, landingY, EMPTY, SPIKES, CRATE } from './terrain.js';
import { targetsFor, stormVictims, rollDamage, dist, isDamaging } from './combat.js';

const ENEMY_POOLS = {
  1: { heads: ['visor', 'helm', 'horns', 'antenna'], arms: ['blaster', 'fist', 'saw', 'shield', 'sword', 'grapple'], legs: ['walker', 'wheels', 'tracks'], armors: ['none', 'none', 'plates'] },
  2: { heads: ['visor', 'helm', 'radar', 'dragon', 'horns', 'cyclops', 'antenna'], arms: ['blaster', 'lance', 'cannon', 'fist', 'saw', 'hammer', 'shield', 'sword', 'flame', 'freeze', 'grapple', 'claw'], legs: ['walker', 'wheels', 'tracks', 'spider'], armors: ['none', 'plates', 'spikes', 'nano'] },
  3: { heads: Object.keys(HEADS), arms: Object.keys(ARMS), legs: Object.keys(LEGS), armors: Object.keys(ARMORS) },
};
const ENEMY_NAMES = ['Drone', 'Crusher', 'Vexor', 'Spike', 'Gloom', 'Rustor', 'Zapper', 'Ravage', 'Krank', 'Shadow', 'Scrap', 'Venom', 'Grim', 'Havoc', 'Fang', 'Doomer'];
const ENEMY_COLORS = ['#5d4037', '#455a64', '#6a1b9a', '#b71c1c', '#37474f', '#4e342e', '#1b5e20', '#0d47a1', '#e65100', '#880e4f', '#263238', '#827717'];

export function randomEnemyBlueprint(rng, tier, core) {
  const pool = ENEMY_POOLS[tier];
  const bodies = Object.values(BODIES).filter((b) => (core ? b.core === core : tier > 1 || ['Car', 'Beast', 'Jet'].includes(b.core)));
  let left = rng.pick(pool.arms);
  if (left === 'shield') left = 'blaster';
  return {
    name: rng.pick(ENEMY_NAMES), color: rng.pick(ENEMY_COLORS),
    head: rng.pick(pool.heads), body: rng.pick(bodies).id, left, right: rng.pick(pool.arms), legs: rng.pick(pool.legs), armor: rng.pick(pool.armors),
  };
}

export const MAX_TEAM = 6;

// Bosses scale with the team so a raid is a real fight for 1 robot or 6.
export function buildBoss(boss, { id, x, y, players, cfg }) {
  const unit = buildUnit({ ...boss.bp, name: boss.name }, { id, team: 'enemy', x, y });
  const maxHp = Math.round(boss.hp * (0.6 + 0.3 * players) * cfg.hpScale);
  return {
    ...unit,
    name: boss.name,
    maxHp, hp: maxHp,
    armor: boss.armor,
    attacks: [...boss.attacks.map((a) => ({ ...a })), { ...GUARD }],
    dmgScale: cfg.dmgScale,
    boss: boss.id,
    heavy: true,
    scale: boss.scale,
  };
}

// opts: { blueprints, difficulty, seed, map, size, boss }
export function createBattle({ blueprints, difficulty = 'easy', seed = Date.now(), map = 'city', size = 'medium', boss = null }) {
  const cfg = DIFFICULTY[difficulty] || DIFFICULTY.easy;
  const team = blueprints.slice(0, MAX_TEAM);
  const bossDef = boss ? BOSSES[boss] : null;
  const minions = { easy: 0, normal: 1, hard: 2 }[difficulty] ?? 0;
  const enemies = bossDef ? 1 + minions : cfg.enemies + Math.max(0, team.length - 3);
  const level = generateLevel(difficulty, seed, { map, size, players: team.length, enemies });
  const rng = createRng(seed ^ 0x9e3779b9);
  const state = { level, rng, difficulty, boss: bossDef?.id || null, team: 'player', round: 1, nextId: 1, winner: null, units: [] };
  team.forEach((bp, i) => {
    const s = level.playerSpawns[i];
    state.units.push(buildUnit(bp, { id: `p${state.nextId++}`, team: 'player', x: s.x, y: s.y }));
  });
  // On hard, the first two enemies are a matching pair so they can combine.
  const pairCores = difficulty === 'hard' && !bossDef ? rng.pick(RECIPES.filter((r) => r.cores.length === 2)).cores : [];
  level.enemySpawns.forEach((s, i) => {
    const id = `e${state.nextId++}`;
    if (bossDef && i === 0) { state.units.push(buildBoss(bossDef, { id, x: s.x, y: s.y, players: team.length, cfg })); return; }
    const bp = randomEnemyBlueprint(rng, cfg.tier, pairCores[i]);
    const enemy = buildUnit(bp, { id, team: 'enemy', x: s.x, y: s.y, hpScale: cfg.hpScale });
    enemy.dmgScale = cfg.dmgScale;
    state.units.push(enemy);
  });
  return state;
}

export const getUnit = (state, id) => state.units.find((u) => u.id === id);
export const aliveUnits = (state, team) => state.units.filter((u) => u.hp > 0 && (!team || u.team === team));

export function occupied(state, exceptId, team) {
  return new Set(aliveUnits(state).filter((u) => u.id !== exceptId && (!team || u.team === team)).map((u) => posKey(u.x, u.y)));
}

export function movesFor(state, id) {
  const unit = getUnit(state, id);
  if (!unit || unit.hp <= 0 || unit.moved || unit.team !== state.team || state.winner) return new Map();
  const foe = unit.team === 'player' ? 'enemy' : 'player';
  return reachable(state.level, unit, unit, unit.move, occupied(state, id, foe), occupied(state, id, unit.team));
}

function damageUnit(state, target, amount, events) {
  if (target.hp <= 0) return;
  if (target.shield > 0) {
    const blocked = Math.min(target.shield, amount);
    target.shield -= blocked;
    amount -= blocked;
    events.push({ type: 'shield', id: target.id, amount: blocked, left: target.shield });
    if (!amount) return;
  }
  target.hp = Math.max(0, target.hp - amount);
  events.push({ type: 'damage', id: target.id, amount, hp: target.hp });
  if (target.hp === 0) events.push({ type: 'destroy', id: target.id });
  else if (target.boss && !target.enraged && target.hp <= target.maxHp / 2) {
    target.enraged = true;
    events.push({ type: 'enrage', id: target.id, name: target.name });
  }
}

function healUnit(target, amount, events) {
  const gained = Math.min(Math.round(amount), target.maxHp - target.hp);
  if (gained <= 0 || target.hp <= 0) return;
  target.hp += gained;
  events.push({ type: 'heal', id: target.id, amount: gained, hp: target.hp });
}

function addStatus(target, attack, events) {
  if (target.hp <= 0) return;
  if (attack.freeze && !target.boss) {
    target.frozen = true;
    events.push({ type: 'status', id: target.id, text: '❄️ FROZEN', color: '#80d8ff' });
  }
  if (attack.burn) {
    target.burn = { dmg: attack.burn, turns: 2 };
    events.push({ type: 'status', id: target.id, text: '🔥 BURNING', color: '#ff7043' });
  }
}

// One hit of an attack on one robot, with every special effect the weapon has.
function strike(state, unit, attack, t, events, mult = 1) {
  for (let i = 0; i < (attack.hits || 1) && t.hp > 0; i++) {
    const before = t.hp + (t.shield || 0);
    damageUnit(state, t, Math.max(1, Math.round(rollDamage(attack, unit, t, state.rng) * mult)), events);
    const dealt = before - t.hp - (t.shield || 0);
    if (attack.lifesteal) healUnit(unit, dealt * attack.lifesteal, events);
  }
  addStatus(t, attack, events);
  if (attack.type === 'melee' && t.thorns && unit.hp > 0) {
    events.push({ type: 'status', id: unit.id, text: '🌵 OUCH!', color: '#ffab40' });
    damageUnit(state, unit, t.thorns, events);
  }
}

// Grapple: drag the target along the ground until it stands next to the attacker.
function pull(state, unit, t, events) {
  const dir = Math.sign(unit.x - t.x);
  while (t.hp > 0 && dist(t, unit) > 1 && !t.heavy) {
    const nx = t.x + dir;
    if (isSolid(state.level, nx, t.y) || aliveUnits(state).some((u) => u.x === nx && u.y === t.y)) break;
    const from = { x: t.x, y: t.y };
    t.x = nx;
    events.push({ type: 'push', id: t.id, from, to: { x: nx, y: t.y } });
    applyGravity(state, events);
  }
}

function applyGravity(state, events) {
  for (const u of aliveUnits(state)) {
    if (isSolid(state.level, u.x, u.y + 1)) continue;
    const from = { x: u.x, y: u.y };
    let land = landingY(state.level, u.x, u.y);
    const blocker = aliveUnits(state).find((o) => o !== u && o.x === u.x && o.y > u.y && o.y <= land);
    if (blocker) land = blocker.y - 1;
    u.y = land;
    events.push({ type: 'fall', id: u.id, from, to: { x: u.x, y: u.y } });
    const drop = land - from.y;
    if (drop > u.fall) damageUnit(state, u, 6 * (drop - u.fall), events);
    if (cellAt(state.level, u.x, u.y) === SPIKES) damageUnit(state, u, 8, events);
  }
}

function damageCrate(state, x, y, amount, events) {
  const key = posKey(x, y);
  if (cellAt(state.level, x, y) !== CRATE) return;
  state.level.crateHp[key] = (state.level.crateHp[key] ?? 30) - amount;
  const broken = state.level.crateHp[key] <= 0;
  events.push({ type: 'crate', x, y, amount, broken });
  if (broken) {
    setCell(state.level, x, y, EMPTY);
    delete state.level.crateHp[key];
    applyGravity(state, events);
  }
}

function checkWinner(state, events) {
  if (state.winner) return;
  if (aliveUnits(state, 'enemy').length === 0) state.winner = 'player';
  else if (aliveUnits(state, 'player').length === 0) state.winner = 'enemy';
  if (state.winner) events.push({ type: 'end', winner: state.winner });
}

// Robots grab any pickup they walk, jump or land on.
function collectPickup(state, unit, cell, events) {
  const key = posKey(cell.x, cell.y);
  const kind = state.level.pickups?.[key];
  if (!kind) return;
  delete state.level.pickups[key];
  events.push({ type: 'pickup', id: unit.id, kind, x: cell.x, y: cell.y, text: PICKUPS[kind].text });
  if (kind === 'heal') {
    const amount = Math.min(30, unit.maxHp - unit.hp);
    unit.hp += amount;
    if (amount) events.push({ type: 'heal', id: unit.id, amount, hp: unit.hp });
  } else if (kind === 'power') unit.powerUp = true;
  else if (kind === 'shield') unit.armor += 3;
  else if (kind === 'speed') unit.move += 1;
}

export function moveUnit(state, id, x, y) {
  const events = [];
  const map = movesFor(state, id);
  const unit = getUnit(state, id);
  if (!map.has(posKey(x, y))) return events;
  const path = pathTo(map, x, y);
  if (x !== unit.x) unit.facing = x > unit.x ? 1 : -1;
  unit.x = x;
  unit.y = y;
  unit.moved = true;
  events.push({ type: 'move', id, path });
  for (const step of path.slice(1)) collectPickup(state, unit, step, events);
  if (cellAt(state.level, x, y) === SPIKES) damageUnit(state, unit, 8, events);
  checkWinner(state, events);
  return events;
}

export function canUse(unit, attack) {
  return unit.hp > 0 && !unit.acted && !(unit.cooldowns[attack.id] > 0);
}

function knockback(state, attacker, target, power, events) {
  if (target.heavy) return;
  const dir = Math.sign(target.x - attacker.x) || attacker.facing;
  for (let i = 0; i < power && target.hp > 0; i++) {
    const nx = target.x + dir;
    const blocked = isSolid(state.level, nx, target.y) || aliveUnits(state).some((u) => u.x === nx && u.y === target.y);
    if (blocked) { damageUnit(state, target, 5, events); break; }
    const from = { x: target.x, y: target.y };
    target.x = nx;
    events.push({ type: 'push', id: target.id, from, to: { x: nx, y: target.y } });
    applyGravity(state, events);
  }
}

// target: { unitId } or { x, y } for crates; ignored for self actions and storms.
export function performAction(state, id, attackId, target = {}) {
  const events = [];
  const unit = getUnit(state, id);
  if (!unit || unit.team !== state.team || state.winner) return events;
  const attack = unit.attacks.find((a) => a.id === attackId);
  if (!attack || !canUse(unit, attack)) return events;

  if (attack.type === 'guard') {
    unit.guarding = true;
    events.push({ type: 'guard', id });
  } else if (attack.type === 'buff') {
    unit.lockOn = true;
    events.push({ type: 'buff', id, name: attack.name });
  } else if (attack.type === 'rally') {
    for (const f of aliveUnits(state, unit.team)) f.powerUp = true;
    events.push({ type: 'buff', id, name: attack.name });
    for (const f of aliveUnits(state, unit.team)) events.push({ type: 'status', id: f.id, text: '⚡ POWER UP', color: '#ffd54f' });
  } else if (attack.type === 'heal') {
    const t = getUnit(state, target.unitId);
    if (!t || !targetsFor(state, unit, attack).units.includes(t.id)) return events;
    events.push({ type: 'attack', id, attack, from: { x: unit.x, y: unit.y }, to: { x: t.x, y: t.y } });
    healUnit(t, attack.heal, events);
  } else if (attack.type === 'storm') {
    const victims = stormVictims(state, unit, attack);
    events.push({ type: 'attack', id, attack, from: { x: unit.x, y: unit.y }, to: { x: unit.x, y: unit.y }, targets: victims.map((v) => ({ x: v.x, y: v.y })) });
    for (const v of victims) strike(state, unit, attack, v, events);
    unit.lockOn = false;
    unit.powerUp = false;
  } else {
    const valid = targetsFor(state, unit, attack);
    const t = target.unitId ? getUnit(state, target.unitId) : null;
    if (t && !valid.units.includes(t.id)) return events;
    if (!t && !valid.cells.some((c) => c.x === target.x && c.y === target.y)) return events;
    const to = t ? { x: t.x, y: t.y } : { x: target.x, y: target.y };
    if (to.x !== unit.x) unit.facing = to.x > unit.x ? 1 : -1;
    events.push({ type: 'attack', id, attack, from: { x: unit.x, y: unit.y }, to });
    if (t) strike(state, unit, attack, t, events);
    else damageCrate(state, to.x, to.y, Math.round(attack.dmg * (attack.hits || 1) * (unit.lockOn ? 1.6 : 1)), events);
    if (attack.splash) {
      for (const o of aliveUnits(state)) {
        if (o.team !== unit.team && o !== t && dist(o, to) <= 1) damageUnit(state, o, Math.round(rollDamage(attack, unit, o, state.rng) / 2), events);
      }
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        if ((dx || dy) && cellAt(state.level, to.x + dx, to.y + dy) === CRATE) damageCrate(state, to.x + dx, to.y + dy, 15, events);
      }
    }
    if (attack.chain && t) {
      // Lightning jumps from each victim to the closest enemy it has not hit yet.
      const hit = new Set([t.id]);
      let from = t;
      for (let i = 0; i < attack.chain; i++) {
        const next = aliveUnits(state).filter((o) => o.team !== unit.team && !hit.has(o.id) && dist(o, from) <= 2)
          .sort((p, q) => dist(p, from) - dist(q, from))[0];
        if (!next) break;
        hit.add(next.id);
        events.push({ type: 'attack', id, attack: { ...attack, chainHop: true }, from: { x: from.x, y: from.y }, to: { x: next.x, y: next.y } });
        strike(state, unit, attack, next, events, 0.7);
        from = next;
      }
    }
    if (t && attack.pull && t.hp > 0) pull(state, unit, t, events);
    if (t && attack.knockback && t.hp > 0) knockback(state, unit, t, attack.knockback, events);
    unit.lockOn = false;
    unit.powerUp = false;
  }
  unit.acted = true;
  unit.moved = true;
  if (attack.cooldown) unit.cooldowns[attack.id] = attack.cooldown + 1;
  checkWinner(state, events);
  return events;
}

export function mergeOptions(state, id) {
  const unit = getUnit(state, id);
  if (!unit || unit.acted || unit.team !== state.team || state.winner) return [];
  return aliveUnits(state, unit.team).filter((o) => dist(o, unit) <= 1 && canMerge(unit, o)).map((o) => o.id);
}

// Every teammate this unit could combine with, near or far, so the UI can guide the player to them.
export function combinePartners(state, id) {
  const unit = getUnit(state, id);
  if (!unit || unit.acted || unit.team !== state.team || state.winner) return [];
  return aliveUnits(state, unit.team).filter((o) => canMerge(unit, o)).map((o) => ({
    id: o.id, name: o.name, recipe: recipeFor([...unit.cores, ...o.cores]).name, near: dist(o, unit) <= 1,
  }));
}

export function mergeRobots(state, id, partnerId) {
  if (!mergeOptions(state, id).includes(partnerId)) return [];
  const a = getUnit(state, id);
  const b = getUnit(state, partnerId);
  const merged = mergeUnits(a, b, `${a.team[0]}${state.nextId++}`);
  state.units = state.units.filter((u) => u !== a && u !== b);
  state.units.push(merged);
  const events = [{ type: 'merge', ids: [a.id, b.id], newId: merged.id, name: merged.name, at: { x: merged.x, y: merged.y }, from: { x: b.x, y: b.y } }];
  applyGravity(state, events);
  return events;
}

function startTeamTurn(state, team, events) {
  state.team = team;
  if (team === 'player') state.round++;
  events.push({ type: 'turn', team, round: state.round });
  for (const u of aliveUnits(state, team)) {
    u.moved = false;
    u.acted = false;
    u.guarding = false;
    for (const k of Object.keys(u.cooldowns)) u.cooldowns[k] = Math.max(0, u.cooldowns[k] - 1);
    if (cellAt(state.level, u.x, u.y) === SPIKES) damageUnit(state, u, 8, events);
    if (u.burn && u.hp > 0) {
      damageUnit(state, u, u.burn.dmg, events);
      u.burn = --u.burn.turns > 0 ? u.burn : null;
    }
    if (u.regen && u.hp > 0) healUnit(u, u.regen, events);
    if (u.shieldMax && u.hp > 0) u.shield = Math.min(u.shieldMax, (u.shield || 0) + 10);
    if (u.frozen && u.hp > 0) {
      u.frozen = false;
      u.moved = true;
      events.push({ type: 'status', id: u.id, text: '❄️ FROZEN — can\'t move', color: '#80d8ff' });
    }
  }
  checkWinner(state, events);
}

export function endTurn(state) {
  const events = [];
  if (state.winner) return events;
  startTeamTurn(state, state.team === 'player' ? 'enemy' : 'player', events);
  return events;
}

export function hasDamagingTarget(state, unit, attack, from) {
  return isDamaging(attack) && (attack.type === 'storm' ? stormVictims(state, unit, attack, from).length > 0 : targetsFor(state, unit, attack, from).units.length > 0);
}
