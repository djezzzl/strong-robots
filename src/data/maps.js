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
// `look` adds boss-only decorations on top of the robot parts; `stars` shows how hard each one is.
export const BOSSES = {
  kong: {
    id: 'kong', name: 'Mega Kong', icon: '🦍', stars: 1, hp: 160, armor: 4, scale: 2.2, desc: 'Smashes everything close',
    bp: { color: '#5d4037', head: 'horns', body: 'beast', left: 'hammer', right: 'fist', legs: 'walker', armor: 'spikes' },
    look: { fur: '#3e2723', brow: true, eyes: '#ffeb3b' },
    attacks: [
      { id: 'boss-slam', name: 'Ground Slam', icon: '💥', type: 'storm', dmg: 22, range: 2, pierce: 0.3, cooldown: 2 },
      { id: 'boss-punch', name: 'Mega Punch', icon: '👊', type: 'melee', dmg: 30, range: 1, pierce: 0.4, knockback: 2 },
      { id: 'boss-rock', name: 'Rock Throw', icon: '🪨', type: 'arc', dmg: 18, range: 6, minRange: 2, splash: true },
    ],
  },
  hydra: {
    id: 'hydra', name: 'Hydra Tank', icon: '🐍', stars: 2, hp: 180, armor: 7, scale: 2, desc: 'Three heads, heavy guns',
    bp: { color: '#33691e', head: 'cyclops', body: 'fortress', left: 'cannon', right: 'missile', legs: 'tracks', armor: 'plates' },
    look: { heads: 3, eyes: '#76ff03' },
    attacks: [
      { id: 'boss-barrage', name: 'Hydra Barrage', icon: '🚀', type: 'arc', dmg: 24, range: 9, minRange: 1, pierce: 0.3, splash: true, cooldown: 1 },
      { id: 'boss-venom', name: 'Venom Spit', icon: '🧪', type: 'beam', dmg: 14, range: 6, burn: 8 },
      { id: 'boss-crush', name: 'Tread Crush', icon: '⚙️', type: 'melee', dmg: 22, range: 1, pierce: 0.4 },
    ],
  },
  storm: {
    id: 'storm', name: 'Storm Dragon', icon: '🐲', stars: 2, hp: 140, armor: 3, scale: 2.1, desc: 'Flies and zaps everyone',
    bp: { color: '#4a148c', head: 'dragon', body: 'rocket', left: 'tesla', right: 'tesla', legs: 'jets', armor: 'energy' },
    look: { wings: '#7c4dff', tail: true, eyes: '#00e5ff' },
    attacks: [
      { id: 'boss-thunder', name: 'Thunder Roar', icon: '🌩️', type: 'storm', dmg: 14, range: 99, pierce: 0.5, cooldown: 3 },
      { id: 'boss-breath', name: 'Plasma Breath', icon: '🔥', type: 'beam', dmg: 24, range: 8, pierce: 0.4, chain: 2 },
      { id: 'boss-claw', name: 'Sky Claw', icon: '🦅', type: 'melee', dmg: 20, range: 1 },
    ],
  },
  omega: {
    id: 'omega', name: 'Omega Destroyer', icon: '👹', stars: 3, hp: 220, armor: 6, scale: 2.4, desc: 'Doom beams and quakes',
    bp: { color: '#212121', head: 'skull', body: 'titan', left: 'cannon', right: 'saw', legs: 'spider', armor: 'heavy' },
    look: { horns: '#ff1744', aura: '#ff1744', eyes: '#ff1744' },
    attacks: [
      { id: 'boss-omega', name: 'Omega Beam', icon: '☄️', type: 'beam', dmg: 34, range: 10, pierce: 0.7, cooldown: 2 },
      { id: 'boss-quake', name: 'Earthquake', icon: '🌋', type: 'storm', dmg: 18, range: 4, pierce: 0.3, cooldown: 2 },
      { id: 'boss-saw', name: 'Doom Saw', icon: '🪚', type: 'melee', dmg: 28, range: 1, pierce: 0.5 },
      { id: 'boss-mortar', name: 'Doom Mortar', icon: '💣', type: 'arc', dmg: 20, range: 8, minRange: 2, splash: true },
    ],
  },
  kraken: {
    id: 'kraken', name: 'Kraken Mech', icon: '🐙', stars: 3, hp: 260, armor: 6, scale: 2.3, desc: 'Grabs and freezes robots',
    bp: { color: '#006064', head: 'cyclops', body: 'shark', left: 'grapple', right: 'freeze', legs: 'spider', armor: 'nano' },
    look: { tentacles: '#00838f', eyes: '#18ffff' },
    attacks: [
      { id: 'boss-tentacle', name: 'Tentacle Grab', icon: '🐙', type: 'beam', dmg: 20, range: 7, pull: true, cooldown: 1 },
      { id: 'boss-ink', name: 'Ice Ink', icon: '❄️', type: 'storm', dmg: 14, range: 3, freeze: true, cooldown: 3 },
      { id: 'boss-squeeze', name: 'Squeeze', icon: '🌀', type: 'melee', dmg: 30, range: 1, pierce: 0.6, lifesteal: 0.5 },
    ],
  },
  inferno: {
    id: 'inferno', name: 'Inferno King', icon: '🔥', stars: 4, hp: 290, armor: 7, scale: 2.4, desc: 'Sets the whole map on fire',
    bp: { color: '#bf360c', head: 'crown', body: 'knight', left: 'flame', right: 'flame', legs: 'walker', armor: 'gold' },
    look: { flames: true, aura: '#ff9100', eyes: '#ffea00', cape: '#b71c1c' },
    attacks: [
      { id: 'boss-firestorm', name: 'Firestorm', icon: '🌋', type: 'storm', dmg: 16, range: 99, burn: 8, cooldown: 3 },
      { id: 'boss-meteor', name: 'Meteor', icon: '☄️', type: 'arc', dmg: 32, range: 9, minRange: 1, pierce: 0.4, splash: true, burn: 6, cooldown: 1 },
      { id: 'boss-flamesword', name: 'Flame Sword', icon: '🗡️', type: 'melee', dmg: 22, range: 2, hits: 2, pierce: 0.4, burn: 6 },
    ],
  },
  colossus: {
    id: 'colossus', name: 'Titan Colossus', icon: '🗿', stars: 4, hp: 300, armor: 9, scale: 2.7, desc: 'Gigantic and almost unbreakable',
    bp: { color: '#546e7a', head: 'helm', body: 'fortress', left: 'drill', right: 'hammer', legs: 'tracks', armor: 'heavy' },
    look: { shoulders: '#ffd54f', rivets: true, eyes: '#ffab00' },
    attacks: [
      { id: 'boss-stomp', name: 'Titan Stomp', icon: '🦶', type: 'storm', dmg: 26, range: 2, pierce: 0.5, cooldown: 2 },
      { id: 'boss-drill', name: 'Giga Drill', icon: '🌀', type: 'melee', dmg: 40, range: 1, pierce: 1, knockback: 3 },
      { id: 'boss-boulder', name: 'Boulder Rain', icon: '🪨', type: 'arc', dmg: 26, range: 10, minRange: 1, splash: true, cooldown: 1 },
      { id: 'boss-wall', name: 'Iron Repair', icon: '🔧', type: 'heal', heal: 30, range: 0, cooldown: 5 },
    ],
  },
  void: {
    id: 'void', name: 'Void Emperor', icon: '🌌', stars: 5, hp: 340, armor: 8, scale: 2.6, desc: 'The ultimate boss!',
    bp: { color: '#311b92', head: 'crown', body: 'jet', left: 'tesla', right: 'claw', legs: 'jets', armor: 'energy' },
    look: { wings: '#000000', horns: '#e040fb', aura: '#d500f9', eyes: '#ea80fc', orbs: true },
    attacks: [
      { id: 'boss-blackhole', name: 'Black Hole', icon: '🌀', type: 'storm', dmg: 24, range: 99, pierce: 0.6, freeze: true, cooldown: 4 },
      { id: 'boss-voidchain', name: 'Void Lightning', icon: '⚡', type: 'beam', dmg: 30, range: 9, pierce: 0.6, chain: 4, cooldown: 1 },
      { id: 'boss-soulclaw', name: 'Soul Claw', icon: '🦇', type: 'melee', dmg: 34, range: 2, pierce: 0.5, lifesteal: 0.8 },
      { id: 'boss-voidheal', name: 'Dark Repair', icon: '🖤', type: 'heal', heal: 35, range: 0, cooldown: 5 },
    ],
  },
};
