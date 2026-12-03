// Combining robots into super robots. Only certain body-core combinations match.
import { LEGS, ARMORS, KICK, GUARD } from '../data/parts.js';
import { collectAttacks } from './robot.js';

export const RECIPES = [
  { cores: ['Car', 'Jet'], name: 'Sky Racer', legs: 'jets', ultimate: { id: 'ult-skystorm', name: 'Sky Storm', icon: '🌪️', type: 'storm', dmg: 22, range: 8, pierce: 0.4 } },
  { cores: ['Beast', 'Titan'], name: 'Mega Beast', ultimate: { id: 'ult-megaroar', name: 'Mega Roar', icon: '🦁', type: 'melee', dmg: 34, range: 2, pierce: 0.5, splash: true } },
  { cores: ['Tank', 'Titan'], name: 'Iron Fortress', legs: 'tracks', ultimate: { id: 'ult-barrage', name: 'Fortress Barrage', icon: '🏰', type: 'arc', dmg: 40, range: 8, minRange: 1, pierce: 0.4, splash: true } },
  { cores: ['Car', 'Tank'], name: 'Road Crusher', legs: 'tracks', ultimate: { id: 'ult-crusher', name: 'Crusher Charge', icon: '🚚', type: 'melee', dmg: 45, range: 1, pierce: 0.6, knockback: 2 } },
  { cores: ['Beast', 'Jet'], name: 'Dragon Knight', legs: 'jets', ultimate: { id: 'ult-dragonflame', name: 'Dragon Flame', icon: '🐉', type: 'beam', dmg: 36, range: 7, pierce: 0.5 } },
  { cores: ['Car', 'Jet', 'Titan'], name: 'Omega Prime', legs: 'jets', ultimate: { id: 'ult-omega', name: 'Omega Cannon', icon: '☄️', type: 'beam', dmg: 60, range: 10, pierce: 0.8 } },
  { cores: ['Beast', 'Tank', 'Titan'], name: 'Giga Rex', legs: 'spider', ultimate: { id: 'ult-gigastomp', name: 'Giga Stomp', icon: '🦖', type: 'storm', dmg: 45, range: 3, pierce: 0.5 } },
  { cores: ['Beast', 'Car', 'Jet'], name: 'Thunder Dragon', legs: 'jets', ultimate: { id: 'ult-thunder', name: 'Thunder Storm', icon: '🌩️', type: 'storm', dmg: 30, range: 99, pierce: 0.5 } },
];

const key = (cores) => [...cores].sort().join('+');
const RECIPE_BY_KEY = new Map(RECIPES.map((r) => [key(r.cores), r]));

export function recipeFor(cores) {
  if (new Set(cores).size !== cores.length) return null;
  return RECIPE_BY_KEY.get(key(cores)) || null;
}

export function canMerge(a, b) {
  if (!a || !b || a.id === b.id || a.team !== b.team || a.hp <= 0 || b.hp <= 0) return false;
  return Boolean(recipeFor([...a.cores, ...b.cores]));
}

// Cores this core can combine with directly (used for garage hints).
export function partnersFor(core) {
  const result = new Set();
  for (const r of RECIPES) if (r.cores.length === 2 && r.cores.includes(core)) r.cores.filter((c) => c !== core).forEach((c) => result.add(c));
  return [...result].sort();
}

// How much stronger combined robots get: 2 robots hit 1.3x harder, 3 robots 1.6x.
export const MERGE_POWER = { 2: { dmg: 1.3, hp: 1.25, armor: 2 }, 3: { dmg: 1.6, hp: 1.45, armor: 4 } };

// Builds the super robot from all of its parts, so stats come from every robot inside it.
export function mergeUnits(a, b, newId) {
  const cores = [...a.cores, ...b.cores];
  const recipe = recipeFor(cores);
  if (!recipe) throw new Error('These robots cannot combine');
  const blueprints = [...a.blueprints, ...b.blueprints];
  const power = MERGE_POWER[Math.min(3, blueprints.length)];
  const best = [a, b].reduce((p, c) => (c.move + c.climb > p.move + p.climb ? c : p));
  const legs = recipe.legs ? LEGS[recipe.legs] : null;

  // Same weapon in two robots becomes a MEGA version.
  const byId = new Map();
  for (const bp of blueprints) {
    for (const atk of collectAttacks(bp)) {
      const prev = byId.get(atk.id);
      if (prev) byId.set(atk.id, { ...prev, name: prev.name.startsWith('Mega') ? prev.name : `Mega ${prev.name}`, dmg: prev.dmg && Math.round(prev.dmg * 1.4), heal: prev.heal && Math.round(prev.heal * 1.4), mega: true });
      else byId.set(atk.id, { ...atk });
    }
  }
  const attacks = [...byId.values()].map((atk) => ({
    ...atk,
    dmg: atk.dmg ? Math.round(atk.dmg * power.dmg) : atk.dmg,
    heal: atk.heal ? Math.round(atk.heal * power.dmg) : atk.heal,
  }));
  attacks.sort((p, q) => (q.dmg || 0) - (p.dmg || 0));
  attacks.unshift({ ...recipe.ultimate, dmg: Math.round(recipe.ultimate.dmg * (blueprints.length >= 3 ? 1.2 : 1)), cooldown: 3 });
  attacks.push({ ...KICK, dmg: Math.round(KICK.dmg * power.dmg) }, { ...GUARD });

  const suits = blueprints.map((bp) => ARMORS[bp.armor] || ARMORS.none);
  // baseMaxHp is the robots' HP before any combining bonus, so bonuses never stack twice.
  const baseMaxHp = (a.baseMaxHp ?? a.maxHp) + (b.baseMaxHp ?? b.maxHp);
  const maxHp = Math.round(baseMaxHp * power.hp) + 20;
  const healthy = (a.hp + b.hp) / (a.maxHp + b.maxHp);
  const shieldMax = suits.reduce((sum, x) => sum + (x.shield || 0), 0);
  return {
    ...a,
    id: newId,
    name: recipe.name,
    blueprints,
    cores,
    recipe: recipe.name,
    baseMaxHp,
    maxHp,
    hp: Math.max(1, Math.min(maxHp, Math.round(maxHp * healthy) + 10)),
    armor: Math.max(a.armor, b.armor) + power.armor,
    move: legs ? Math.max(best.move, legs.move) : best.move,
    climb: legs ? Math.max(best.climb, legs.climb) : best.climb,
    jump: legs ? Math.max(best.jump, legs.jump) : best.jump,
    fall: legs ? Math.max(best.fall, legs.fall) : best.fall,
    legsId: legs ? legs.id : best.legsId,
    meleeBonus: Math.max(a.meleeBonus, b.meleeBonus),
    strongGuard: a.strongGuard || b.strongGuard,
    thorns: suits.reduce((sum, x) => sum + (x.thorns || 0), 0),
    regen: suits.reduce((sum, x) => sum + (x.regen || 0), 0),
    shieldMax,
    shield: shieldMax,
    heavy: true,
    attacks,
    cooldowns: {},
    guarding: false,
    frozen: false,
    burn: null,
    lockOn: a.lockOn || b.lockOn,
    acted: true,
    power: power.dmg,
    scale: cores.length >= 3 ? 2 : 1.5,
  };
}
