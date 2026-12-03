// Catalog of robot parts. Pure data: stats, attacks and skills each part grants.

export const HEADS = {
  visor: { id: 'visor', name: 'Scout Visor', desc: '+1 range for beam weapons', beamRange: 1 },
  helm: { id: 'helm', name: 'Battle Helm', desc: '+2 armor', armor: 2 },
  radar: {
    id: 'radar', name: 'Radar Dome', desc: 'Lock-On: next attack +60%',
    skill: { id: 'lockon', name: 'Lock-On', icon: '🎯', type: 'buff', cooldown: 2 },
  },
  dragon: {
    id: 'dragon', name: 'Dragon Head', desc: 'Fire Breath: burns nearby enemies',
    skill: { id: 'fire', name: 'Fire Breath', icon: '🔥', type: 'melee', dmg: 18, range: 2, pierce: 0.5, splash: true, cooldown: 2 },
  },
  brain: {
    id: 'brain', name: 'Brain Core', desc: 'Nano Repair: heal self or a friend',
    skill: { id: 'nanorepair', name: 'Nano Repair', icon: '🔧', type: 'heal', heal: 25, range: 1, cooldown: 3 },
  },
  horns: {
    id: 'horns', name: 'Bull Horns', desc: 'Headbutt: big knockback',
    skill: { id: 'headbutt', name: 'Headbutt', icon: '🐂', type: 'melee', dmg: 16, range: 1, pierce: 0.2, knockback: 2, cooldown: 1 },
  },
  cyclops: {
    id: 'cyclops', name: 'Cyclops Eye', desc: 'Eye Laser: long, piercing beam',
    skill: { id: 'eyelaser', name: 'Eye Laser', icon: '👁️', type: 'beam', dmg: 22, range: 8, pierce: 0.8, cooldown: 2 },
  },
  crown: {
    id: 'crown', name: 'King Crown', desc: 'Battle Cry: powers up all friends',
    armor: 1, skill: { id: 'battlecry', name: 'Battle Cry', icon: '📣', type: 'rally', cooldown: 3 },
  },
  skull: {
    id: 'skull', name: 'Skull Mask', desc: 'Fear Scream: freezes enemies nearby',
    skill: { id: 'scream', name: 'Fear Scream', icon: '💀', type: 'storm', dmg: 8, range: 2, freeze: true, cooldown: 3 },
  },
  antenna: {
    id: 'antenna', name: 'Tesla Antenna', desc: 'Zap: lightning jumps to 2 more',
    skill: { id: 'zap', name: 'Tesla Zap', icon: '⚡', type: 'beam', dmg: 12, range: 5, chain: 2, cooldown: 1 },
  },
};

export const BODIES = {
  racer: { id: 'racer', name: 'Racer Chassis', core: 'Car', hp: 60, armor: 2, move: 1, desc: 'Fast car robot' },
  jet: { id: 'jet', name: 'Jet Frame', core: 'Jet', hp: 50, armor: 1, jump: 1, desc: 'Light flying robot' },
  titan: { id: 'titan', name: 'Titan Torso', core: 'Titan', hp: 90, armor: 4, move: -1, desc: 'Huge and strong' },
  beast: { id: 'beast', name: 'Beast Body', core: 'Beast', hp: 70, armor: 3, melee: 0.25, desc: 'Wild animal robot, +25% melee' },
  tank: { id: 'tank', name: 'Tank Hull', core: 'Tank', hp: 100, armor: 6, move: -1, desc: 'Heavy armor' },
  truck: { id: 'truck', name: 'Monster Truck', core: 'Car', hp: 75, armor: 3, desc: 'Tough car robot' },
  rocket: { id: 'rocket', name: 'Rocket Frame', core: 'Jet', hp: 55, armor: 1, jump: 2, move: 1, desc: 'Super fast flyer' },
  knight: { id: 'knight', name: 'Knight Armor', core: 'Titan', hp: 85, armor: 5, melee: 0.15, desc: 'Noble titan, +15% melee' },
  shark: { id: 'shark', name: 'Shark Body', core: 'Beast', hp: 75, armor: 2, melee: 0.35, desc: 'Biting beast, +35% melee' },
  fortress: { id: 'fortress', name: 'Fortress Hull', core: 'Tank', hp: 125, armor: 7, move: -2, desc: 'A walking castle' },
};

export const ARMS = {
  blaster: {
    id: 'blaster', name: 'Blaster', desc: 'Laser shots, needs clear line',
    attack: { id: 'blaster', name: 'Blaster', icon: '🔫', type: 'beam', dmg: 14, range: 6, pierce: 0, cooldown: 0 },
  },
  lance: {
    id: 'lance', name: 'Laser Lance', desc: 'Pierces armor',
    attack: { id: 'lance', name: 'Laser Lance', icon: '⚡', type: 'beam', dmg: 18, range: 5, pierce: 0.6, cooldown: 0 },
  },
  cannon: {
    id: 'cannon', name: 'Cannon', desc: 'Lobs shells over walls, splash',
    attack: { id: 'cannon', name: 'Cannon', icon: '💣', type: 'arc', dmg: 24, range: 6, minRange: 2, pierce: 0.2, splash: true, cooldown: 1 },
  },
  missile: {
    id: 'missile', name: 'Missile Pod', desc: 'Long range homing missile',
    attack: { id: 'missile', name: 'Missiles', icon: '🚀', type: 'missile', dmg: 30, range: 9, pierce: 0.3, cooldown: 2 },
  },
  fist: {
    id: 'fist', name: 'Power Fist', desc: 'Huge punch, knocks back',
    attack: { id: 'fist', name: 'Power Punch', icon: '👊', type: 'melee', dmg: 26, range: 1, pierce: 0.2, knockback: 1, cooldown: 0 },
  },
  saw: {
    id: 'saw', name: 'Saw Blade', desc: 'Cuts through armor',
    attack: { id: 'saw', name: 'Saw Blade', icon: '🪚', type: 'melee', dmg: 20, range: 1, pierce: 0.7, cooldown: 0 },
  },
  hammer: {
    id: 'hammer', name: 'Hammer', desc: 'Ground Slam hits everything around',
    attack: { id: 'hammer', name: 'Ground Slam', icon: '🔨', type: 'melee', dmg: 22, range: 1, pierce: 0.3, splash: true, cooldown: 1 },
  },
  shield: { id: 'shield', name: 'Shield', desc: '+3 armor, better Guard', armor: 3, guard: true },
  repair: {
    id: 'repair', name: 'Repair Arm', desc: 'Fix yourself or a friend',
    attack: { id: 'repair', name: 'Repair', icon: '🛠️', type: 'heal', heal: 30, range: 1, cooldown: 2 },
  },
  freeze: {
    id: 'freeze', name: 'Freeze Ray', desc: 'Frozen enemies cannot move',
    attack: { id: 'freeze', name: 'Freeze Ray', icon: '❄️', type: 'beam', dmg: 12, range: 5, freeze: true, cooldown: 2 },
  },
  flame: {
    id: 'flame', name: 'Flamethrower', desc: 'Sets enemies on fire for 2 turns',
    attack: { id: 'flame', name: 'Flamethrower', icon: '🔥', type: 'melee', dmg: 12, range: 2, burn: 7, cooldown: 1 },
  },
  tesla: {
    id: 'tesla', name: 'Tesla Coil', desc: 'Lightning jumps between enemies',
    attack: { id: 'tesla', name: 'Chain Lightning', icon: '🌩️', type: 'beam', dmg: 15, range: 4, pierce: 0.3, chain: 3, cooldown: 1 },
  },
  grapple: {
    id: 'grapple', name: 'Grapple Hook', desc: 'Pulls an enemy right next to you',
    attack: { id: 'grapple', name: 'Grapple', icon: '🪝', type: 'beam', dmg: 10, range: 6, pull: true, cooldown: 1 },
  },
  drill: {
    id: 'drill', name: 'Mega Drill', desc: 'Ignores all armor',
    attack: { id: 'drill', name: 'Drill', icon: '🌀', type: 'melee', dmg: 22, range: 1, pierce: 1, cooldown: 0 },
  },
  sword: {
    id: 'sword', name: 'Laser Sword', desc: 'Slashes twice',
    attack: { id: 'sword', name: 'Double Slash', icon: '⚔️', type: 'melee', dmg: 13, range: 1, pierce: 0.3, hits: 2, cooldown: 0 },
  },
  claw: {
    id: 'claw', name: 'Vampire Claw', desc: 'Steals HP from the enemy',
    attack: { id: 'claw', name: 'Leech Claw', icon: '🧛', type: 'melee', dmg: 18, range: 1, pierce: 0.2, lifesteal: 0.6, cooldown: 0 },
  },
};

// Armor is worn over the body. Each kind gives a different defence trick.
export const ARMORS = {
  none: { id: 'none', name: 'No Armor', desc: 'Light and simple' },
  plates: { id: 'plates', name: 'Steel Plates', desc: '+3 armor', armor: 3 },
  spikes: { id: 'spikes', name: 'Spike Armor', desc: 'Melee attackers get hurt', armor: 1, thorns: 8 },
  energy: { id: 'energy', name: 'Energy Shield', desc: 'Blocks 25 damage, recharges', shield: 25 },
  nano: { id: 'nano', name: 'Nano Skin', desc: 'Heals 6 HP every turn', regen: 6 },
  gold: { id: 'gold', name: 'Golden Armor', desc: '+2 armor, +20 HP', armor: 2, hp: 20 },
  heavy: { id: 'heavy', name: 'Heavy Armor', desc: '+5 armor, -1 move, no knockback', armor: 5, move: -1, heavy: true },
};

export const LEGS = {
  walker: { id: 'walker', name: 'Walker Legs', desc: 'Good at everything', move: 4, climb: 2, jump: 2, fall: 3 },
  wheels: { id: 'wheels', name: 'Wheels', desc: 'Very fast, bad at climbing', move: 6, climb: 1, jump: 1, fall: 2 },
  tracks: { id: 'tracks', name: 'Tracks', desc: 'Sturdy, +2 armor', move: 4, climb: 1, jump: 1, fall: 4, armor: 2 },
  jets: { id: 'jets', name: 'Jet Boosters', desc: 'Flies over everything', move: 5, climb: 4, jump: 4, fall: 99 },
  spider: { id: 'spider', name: 'Spider Legs', desc: 'Climbs tall walls', move: 4, climb: 3, jump: 1, fall: 3 },
};

export const COLORS = ['#e53935', '#1e88e5', '#fdd835', '#43a047', '#8e24aa', '#fb8c00', '#00acc1', '#eceff1'];

export const SLOTS = [
  { key: 'head', label: 'Head', table: HEADS },
  { key: 'body', label: 'Body', table: BODIES },
  { key: 'left', label: 'Left Arm', table: ARMS },
  { key: 'right', label: 'Right Arm', table: ARMS },
  { key: 'armor', label: 'Armor', table: ARMORS },
  { key: 'legs', label: 'Legs', table: LEGS },
];

export const GUARD = { id: 'guard', name: 'Guard', icon: '🛡️', type: 'guard', cooldown: 0 };

// Every robot can always kick, so it is never stuck when weapons are cooling down.
export const KICK = { id: 'kick', name: 'Kick', icon: '🦶', type: 'melee', dmg: 9, range: 1, pierce: 0, cooldown: 0 };
