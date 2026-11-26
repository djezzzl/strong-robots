// Battlefield themes, sizes, map pickups and raid bosses.

// Each theme changes the look and how bumpy/holey/cluttered the generated terrain is.
export const MAPS = {
  city: {
    id: 'city', name: 'Night City', icon: '🌃', rough: 0.55, pits: 1, crates: 1, platforms: 1,
    sky: ['#0d1b3e', '#2b4c8c', '#f39c6b'], scenery: 'buildings', far: '#1c2a4a', lights: 'rgba(255,214,79,0.5)',
    ground: ['#5d4a3a', '#66513f'], top: ['#4caf50', '#81c784'], stars: true,
  },
  desert: {
    id: 'desert', name: 'Desert Canyon', icon: '🏜️', rough: 0.7, pits: 1.5, crates: 0.6, platforms: 0.8,
    sky: ['#ffb74d', '#ffcc80', '#fff3e0'], scenery: 'dunes', far: '#d7a46a',
    ground: ['#c68642', '#b5773a'], top: ['#e0b070', '#f3cf8f'], stars: false,
  },
  ice: {
    id: 'ice', name: 'Ice Peaks', icon: '🏔️', rough: 0.8, pits: 1, crates: 0.6, platforms: 1.6,
    sky: ['#4a6fa5', '#9cc3e6', '#e3f2fd'], scenery: 'mountains', far: '#b0c4de',
    ground: ['#78909c', '#839aa6'], top: ['#e3f2fd', '#ffffff'], stars: false,
  },
  lava: {
    id: 'lava', name: 'Lava Factory', icon: '🌋', rough: 0.45, pits: 2, crates: 1.3, platforms: 1.2,
    sky: ['#1a0505', '#4a0e0e', '#ff5722'], scenery: 'chimneys', far: '#2b0f0f', lights: 'rgba(255,87,34,0.6)',
    ground: ['#3e2723', '#4e342e'], top: ['#ff7043', '#ffab91'], stars: false,
  },
  jungle: {
    id: 'jungle', name: 'Jungle Ruins', icon: '🌴', rough: 0.6, pits: 0.8, crates: 1.8, platforms: 1.4,
    sky: ['#1b5e20', '#66bb6a', '#c8e6c9'], scenery: 'trees', far: '#2e7d32',
    ground: ['#6d4c41', '#795548'], top: ['#388e3c', '#66bb6a'], stars: false,
  },
};

export const SIZES = {
  small: { id: 'small', label: 'Small', w: 14, h: 9, pickups: 2 },
  medium: { id: 'medium', label: 'Medium', w: 18, h: 10, pickups: 3 },
  large: { id: 'large', label: 'Large', w: 26, h: 12, pickups: 5 },
};

export const PICKUPS = {
  heal: { id: 'heal', icon: '❤️', name: 'Repair Kit', text: '+30 HP', color: '#69f0ae' },
  power: { id: 'power', icon: '⚡', name: 'Power Core', text: 'POWER x1.5!', color: '#ffd54f' },
  shield: { id: 'shield', icon: '🛡️', name: 'Armor Plate', text: '+3 ARMOR', color: '#4fc3f7' },
  speed: { id: 'speed', icon: '👟', name: 'Turbo Boots', text: '+1 MOVE', color: '#ff8a65' },
};

// Raid bosses are one giant robot. Their HP grows with the size of the player's team.
export const BOSSES = {
  kong: {
    id: 'kong', name: 'Mega Kong', icon: '🦍', hp: 160, armor: 4, scale: 2.2, desc: 'Smashes everything close',
    bp: { color: '#5d4037', head: 'dragon', body: 'beast', left: 'hammer', right: 'fist', legs: 'walker' },
    attacks: [
      { id: 'boss-slam', name: 'Ground Slam', icon: '💥', type: 'storm', dmg: 22, range: 2, pierce: 0.3, cooldown: 2 },
      { id: 'boss-punch', name: 'Mega Punch', icon: '👊', type: 'melee', dmg: 30, range: 1, pierce: 0.4, knockback: 2 },
      { id: 'boss-rock', name: 'Rock Throw', icon: '🪨', type: 'arc', dmg: 18, range: 6, minRange: 2, splash: true },
    ],
  },
  hydra: {
    id: 'hydra', name: 'Hydra Tank', icon: '🐍', hp: 180, armor: 7, scale: 2, desc: 'Heavy guns, very tough',
    bp: { color: '#33691e', head: 'radar', body: 'tank', left: 'cannon', right: 'missile', legs: 'tracks' },
    attacks: [
      { id: 'boss-barrage', name: 'Hydra Barrage', icon: '🚀', type: 'arc', dmg: 24, range: 9, minRange: 1, pierce: 0.3, splash: true, cooldown: 1 },
      { id: 'boss-cannon', name: 'Big Cannon', icon: '💣', type: 'arc', dmg: 20, range: 7, minRange: 1 },
      { id: 'boss-crush', name: 'Tread Crush', icon: '⚙️', type: 'melee', dmg: 22, range: 1, pierce: 0.4 },
    ],
  },
  storm: {
    id: 'storm', name: 'Storm Dragon', icon: '🐲', hp: 140, armor: 3, scale: 2.1, desc: 'Flies and zaps everyone',
    bp: { color: '#4a148c', head: 'dragon', body: 'jet', left: 'lance', right: 'lance', legs: 'jets' },
    attacks: [
      { id: 'boss-thunder', name: 'Thunder Roar', icon: '🌩️', type: 'storm', dmg: 14, range: 99, pierce: 0.5, cooldown: 3 },
      { id: 'boss-breath', name: 'Plasma Breath', icon: '🔥', type: 'beam', dmg: 24, range: 8, pierce: 0.4 },
      { id: 'boss-claw', name: 'Sky Claw', icon: '🦅', type: 'melee', dmg: 20, range: 1 },
    ],
  },
  omega: {
    id: 'omega', name: 'Omega Destroyer', icon: '👹', hp: 220, armor: 6, scale: 2.4, desc: 'The final boss!',
    bp: { color: '#212121', head: 'helm', body: 'titan', left: 'cannon', right: 'saw', legs: 'spider' },
    attacks: [
      { id: 'boss-omega', name: 'Omega Beam', icon: '☄️', type: 'beam', dmg: 34, range: 10, pierce: 0.7, cooldown: 2 },
      { id: 'boss-quake', name: 'Earthquake', icon: '🌋', type: 'storm', dmg: 18, range: 4, pierce: 0.3, cooldown: 2 },
      { id: 'boss-saw', name: 'Doom Saw', icon: '🪚', type: 'melee', dmg: 28, range: 1, pierce: 0.5 },
      { id: 'boss-mortar', name: 'Doom Mortar', icon: '💣', type: 'arc', dmg: 20, range: 8, minRange: 2, splash: true },
    ],
  },
};
