// Procedural robot art. Robots are drawn from their parts with feet centered at (0, 0).
// All shapes use a 100-unit tall box so they scale with `size`.
import { BOSSES } from '../data/maps.js';

export function shade(hex, amount) {
  const n = parseInt(hex.slice(1), 16);
  const f = (c) => Math.max(0, Math.min(255, Math.round(c + amount * 255)));
  const r = f((n >> 16) & 255);
  const g = f((n >> 8) & 255);
  const b = f(n & 255);
  return `rgb(${r},${g},${b})`;
}

const METAL = '#9aa5b1';
const METAL_DARK = '#5b6672';
const OUTLINE = '#1b1f24';

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function fillStroke(ctx, fill) {
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.stroke();
}

function drawLegs(ctx, legs, color, t) {
  const dark = shade(color, -0.25);
  switch (legs) {
    case 'wheels':
      rr(ctx, -26, -26, 52, 10, 4); fillStroke(ctx, dark);
      for (const x of [-18, 18]) {
        ctx.beginPath(); ctx.arc(x, -10, 10, 0, Math.PI * 2); fillStroke(ctx, '#2b2f36');
        ctx.beginPath(); ctx.arc(x, -10, 4, 0, Math.PI * 2); fillStroke(ctx, METAL);
        ctx.save(); ctx.translate(x, -10); ctx.rotate(t * 6);
        ctx.strokeStyle = METAL; ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(8, 0); ctx.stroke();
        ctx.restore(); ctx.strokeStyle = OUTLINE;
      }
      break;
    case 'tracks':
      rr(ctx, -30, -22, 60, 22, 11); fillStroke(ctx, '#33383f');
      for (const x of [-19, -6, 7, 20]) { ctx.beginPath(); ctx.arc(x, -11, 5, 0, Math.PI * 2); fillStroke(ctx, METAL); }
      rr(ctx, -20, -30, 40, 9, 3); fillStroke(ctx, dark);
      break;
    case 'jets': {
      rr(ctx, -16, -34, 32, 12, 4); fillStroke(ctx, dark);
      for (const x of [-11, 11]) {
        ctx.beginPath(); ctx.moveTo(x - 7, -24); ctx.lineTo(x + 7, -24); ctx.lineTo(x + 5, -10); ctx.lineTo(x - 5, -10); ctx.closePath(); fillStroke(ctx, METAL_DARK);
        const flame = 8 + Math.sin(t * 30 + x) * 3;
        ctx.beginPath(); ctx.moveTo(x - 4, -10); ctx.lineTo(x, -10 + flame); ctx.lineTo(x + 4, -10); ctx.closePath();
        ctx.fillStyle = '#ffb300'; ctx.fill();
      }
      break;
    }
    case 'spider':
      for (const s of [-1, 1]) for (const k of [0, 1]) {
        const reach = 18 + k * 12;
        ctx.lineWidth = 5; ctx.strokeStyle = dark;
        ctx.beginPath(); ctx.moveTo(s * 8, -30); ctx.lineTo(s * reach, -40 + k * 4); ctx.lineTo(s * (reach + 6), 0); ctx.stroke();
      }
      ctx.lineWidth = 2.5; ctx.strokeStyle = OUTLINE;
      rr(ctx, -16, -36, 32, 12, 6); fillStroke(ctx, dark);
      break;
    default: {
      const step = Math.sin(t * 8) * 2;
      for (const s of [-1, 1]) {
        rr(ctx, s * 11 - 6, -30, 12, 24 + s * step * 0.5, 4); fillStroke(ctx, METAL_DARK);
        rr(ctx, s * 11 - 9, -8, 18, 8, 3); fillStroke(ctx, dark);
      }
    }
  }
}

function drawBody(ctx, body, color) {
  const dark = shade(color, -0.25);
  const light = shade(color, 0.2);
  switch (body) {
    case 'racer':
      ctx.beginPath(); ctx.moveTo(-26, -30); ctx.lineTo(26, -30); ctx.lineTo(24, -64); ctx.lineTo(-24, -64); ctx.closePath(); fillStroke(ctx, color);
      rr(ctx, -16, -60, 32, 12, 3); fillStroke(ctx, '#90caf9');
      for (const x of [-18, 14]) { rr(ctx, x, -40, 6, 5, 2); fillStroke(ctx, '#fff59d'); }
      rr(ctx, -6, -46, 12, 10, 2); fillStroke(ctx, dark);
      break;
    case 'jet':
      ctx.beginPath(); ctx.moveTo(-44, -44); ctx.lineTo(-18, -62); ctx.lineTo(-18, -48); ctx.closePath(); fillStroke(ctx, light);
      ctx.beginPath(); ctx.moveTo(44, -44); ctx.lineTo(18, -62); ctx.lineTo(18, -48); ctx.closePath(); fillStroke(ctx, light);
      rr(ctx, -20, -66, 40, 36, 10); fillStroke(ctx, color);
      ctx.beginPath(); ctx.moveTo(-8, -60); ctx.lineTo(8, -60); ctx.lineTo(0, -40); ctx.closePath(); fillStroke(ctx, '#e3f2fd');
      break;
    case 'titan':
      rr(ctx, -30, -70, 60, 42, 6); fillStroke(ctx, color);
      rr(ctx, -36, -72, 16, 14, 4); fillStroke(ctx, dark);
      rr(ctx, 20, -72, 16, 14, 4); fillStroke(ctx, dark);
      ctx.beginPath(); ctx.moveTo(0, -62); ctx.lineTo(10, -50); ctx.lineTo(0, -38); ctx.lineTo(-10, -50); ctx.closePath(); fillStroke(ctx, '#ffd54f');
      break;
    case 'beast':
      rr(ctx, -28, -66, 56, 38, 16); fillStroke(ctx, color);
      for (const x of [-18, -6, 6, 18]) { ctx.beginPath(); ctx.moveTo(x - 5, -64); ctx.lineTo(x, -76); ctx.lineTo(x + 5, -64); ctx.closePath(); fillStroke(ctx, light); }
      ctx.beginPath(); ctx.moveTo(-16, -44); for (let i = 0; i < 4; i++) { ctx.lineTo(-12 + i * 8, -36); ctx.lineTo(-8 + i * 8, -44); } ctx.lineTo(16, -44); ctx.closePath(); fillStroke(ctx, '#fff');
      break;
    case 'tank':
      rr(ctx, -32, -64, 64, 36, 4); fillStroke(ctx, color);
      rr(ctx, -24, -70, 48, 8, 2); fillStroke(ctx, dark);
      ctx.fillStyle = METAL;
      for (const x of [-26, -14, 14, 26]) for (const y of [-58, -36]) { ctx.beginPath(); ctx.arc(x, y, 2.5, 0, Math.PI * 2); ctx.fill(); }
      rr(ctx, -10, -56, 20, 16, 3); fillStroke(ctx, dark);
      break;
    case 'truck':
      rr(ctx, -30, -66, 60, 38, 5); fillStroke(ctx, color);
      rr(ctx, -22, -62, 44, 10, 3); fillStroke(ctx, '#90caf9');
      rr(ctx, -18, -48, 36, 12, 2); fillStroke(ctx, '#37474f');
      ctx.strokeStyle = METAL; for (let x = -14; x <= 14; x += 7) { ctx.beginPath(); ctx.moveTo(x, -47); ctx.lineTo(x, -37); ctx.stroke(); } ctx.strokeStyle = OUTLINE;
      for (const x of [-26, 20]) { ctx.beginPath(); ctx.arc(x + 3, -42, 4, 0, Math.PI * 2); fillStroke(ctx, '#fff59d'); }
      rr(ctx, -32, -34, 64, 6, 2); fillStroke(ctx, METAL);
      for (const x of [-12, -4, 4, 12]) { ctx.beginPath(); ctx.arc(x, -69, 2.5, 0, Math.PI * 2); fillStroke(ctx, '#ffb300'); }
      break;
    case 'rocket':
      for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 16, -46); ctx.lineTo(sd * 32, -30); ctx.lineTo(sd * 16, -34); ctx.closePath(); fillStroke(ctx, '#ef5350'); }
      ctx.beginPath(); ctx.moveTo(-16, -30); ctx.lineTo(-16, -58); ctx.quadraticCurveTo(0, -80, 16, -58); ctx.lineTo(16, -30); ctx.closePath(); fillStroke(ctx, color);
      ctx.beginPath(); ctx.arc(0, -52, 7, 0, Math.PI * 2); fillStroke(ctx, '#b3e5fc');
      rr(ctx, -16, -40, 32, 5, 2); fillStroke(ctx, light);
      break;
    case 'knight':
      rr(ctx, -28, -70, 56, 42, 10); fillStroke(ctx, METAL);
      for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * 27, -66, 13, 9, 0, 0, Math.PI * 2); fillStroke(ctx, dark); }
      ctx.beginPath(); ctx.moveTo(-15, -64); ctx.lineTo(15, -64); ctx.lineTo(15, -48); ctx.quadraticCurveTo(0, -30, -15, -48); ctx.closePath(); fillStroke(ctx, color);
      ctx.fillStyle = '#fff'; ctx.fillRect(-2.5, -61, 5, 22); ctx.fillRect(-10, -54, 20, 5);
      break;
    case 'shark':
      ctx.beginPath(); ctx.moveTo(-4, -66); ctx.lineTo(10, -88); ctx.lineTo(14, -66); ctx.closePath(); fillStroke(ctx, dark);
      ctx.beginPath(); ctx.ellipse(0, -48, 30, 21, 0, 0, Math.PI * 2); fillStroke(ctx, color);
      ctx.beginPath(); ctx.ellipse(0, -42, 20, 12, 0, 0, Math.PI); fillStroke(ctx, '#eceff1');
      ctx.beginPath(); ctx.moveTo(-16, -44); for (let i = 0; i < 5; i++) { ctx.lineTo(-13 + i * 7, -37); ctx.lineTo(-10 + i * 7, -44); } ctx.closePath(); fillStroke(ctx, '#fff');
      ctx.strokeStyle = dark; for (const x of [-22, -18]) { ctx.beginPath(); ctx.moveTo(x, -58); ctx.lineTo(x + 2, -48); ctx.stroke(); } ctx.strokeStyle = OUTLINE;
      break;
    case 'fortress':
      rr(ctx, -36, -66, 72, 38, 3); fillStroke(ctx, color);
      for (let x = -36; x < 36; x += 16) { rr(ctx, x, -76, 10, 11, 1); fillStroke(ctx, color); }
      ctx.strokeStyle = dark; ctx.lineWidth = 1.5;
      for (let y = -58; y < -30; y += 9) { ctx.beginPath(); ctx.moveTo(-34, y); ctx.lineTo(34, y); ctx.stroke(); }
      ctx.lineWidth = 2.5; ctx.strokeStyle = OUTLINE;
      ctx.beginPath(); ctx.moveTo(-10, -28); ctx.lineTo(-10, -44); ctx.arc(0, -44, 10, Math.PI, 0); ctx.lineTo(10, -28); ctx.closePath(); fillStroke(ctx, '#3e2723');
      for (const x of [-24, 24]) { rr(ctx, x - 4, -60, 8, 10, 1); fillStroke(ctx, '#ffd54f'); }
      break;
    default:
      rr(ctx, -24, -66, 48, 36, 6); fillStroke(ctx, color);
  }
}

// Worn over the body. Each armor has its own look so you can spot it in battle.
function drawArmor(ctx, armor, body, color, t) {
  const sh = SHOULDER[body] || 25;
  switch (armor) {
    case 'plates':
      for (const sd of [-1, 1]) { rr(ctx, sd > 0 ? 6 : -22, -62, 16, 14, 3); fillStroke(ctx, METAL); ctx.fillStyle = OUTLINE; for (const dx of [3, 13]) { ctx.beginPath(); ctx.arc((sd > 0 ? 6 : -22) + dx, -59, 1.4, 0, Math.PI * 2); ctx.fill(); } }
      break;
    case 'spikes':
      for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) {
        const x = sd * (sh - 6 + i * 4);
        ctx.beginPath(); ctx.moveTo(x - 3, -70 + i * 3); ctx.lineTo(x + sd * 6, -84 + i * 5); ctx.lineTo(x + 3, -68 + i * 3); ctx.closePath(); fillStroke(ctx, '#eceff1');
      }
      break;
    case 'gold':
      ctx.strokeStyle = '#ffd54f'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(-sh + 6, -66); ctx.lineTo(0, -52); ctx.lineTo(sh - 6, -66); ctx.stroke();
      ctx.lineWidth = 2.5; ctx.strokeStyle = OUTLINE;
      for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * (sh - 4), -68, 11, 7, 0, 0, Math.PI * 2); fillStroke(ctx, '#ffca28'); }
      ctx.beginPath(); ctx.arc(0, -52, 4, 0, Math.PI * 2); fillStroke(ctx, '#e91e63');
      break;
    case 'heavy':
      for (const sd of [-1, 1]) { rr(ctx, sd * sh - 13, -78, 26, 16, 5); fillStroke(ctx, '#37474f'); rr(ctx, sd * sh - 9, -76, 18, 4, 2); fillStroke(ctx, '#ffb300'); }
      rr(ctx, -26, -36, 52, 8, 2); fillStroke(ctx, '#37474f');
      break;
    case 'nano':
      ctx.fillStyle = `rgba(105,240,174,${0.5 + Math.sin(t * 4) * 0.3})`;
      for (let y = -62; y < -34; y += 8) for (let x = -18; x <= 18; x += 9) { ctx.beginPath(); ctx.arc(x + (y % 16 ? 4 : 0), y, 2, 0, Math.PI * 2); ctx.fill(); }
      break;
    default: break;
  }
}

// Each robot gets a chest decal from its name, in a second color, so twins still look different.
function accentOf(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255; const g = (n >> 8) & 255; const b = n & 255;
  return `rgb(${Math.min(255, g + 60)},${Math.min(255, b + 60)},${Math.min(255, r + 60)})`;
}

function drawDecal(ctx, name = '', color) {
  let hsh = 0;
  for (const ch of name) hsh = (hsh * 31 + ch.charCodeAt(0)) >>> 0;
  const accent = accentOf(color);
  ctx.save();
  ctx.translate(hsh % 2 ? -14 : 14, -40);
  ctx.fillStyle = accent; ctx.lineWidth = 1.5;
  ctx.beginPath();
  switch (hsh % 5) {
    case 0: for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2 - Math.PI / 2; const r = i % 2 ? 2.5 : 6; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } break;
    case 1: ctx.moveTo(1, -7); ctx.lineTo(-4, 1); ctx.lineTo(0, 1); ctx.lineTo(-2, 7); ctx.lineTo(4, -1); ctx.lineTo(0, -1); break;
    case 2: ctx.arc(0, 0, 5, 0, Math.PI * 2); break;
    case 3: ctx.moveTo(-6, -2); ctx.lineTo(6, -2); ctx.lineTo(6, 2); ctx.lineTo(-6, 2); ctx.moveTo(-6, 4); ctx.lineTo(6, 4); ctx.lineTo(6, 7); ctx.lineTo(-6, 7); break;
    default: ctx.moveTo(0, -6); ctx.lineTo(6, 0); ctx.lineTo(0, 6); ctx.lineTo(-6, 0);
  }
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
}

// Heads are drawn facing the viewer; `look` nudges the eyes toward where the robot is heading.
function drawHead(ctx, head, color, t, look) {
  const dark = shade(color, -0.3);
  ctx.save();
  ctx.translate(0, -70);
  switch (head) {
    case 'helm':
      ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(-14, -16); ctx.quadraticCurveTo(0, -30, 14, -16); ctx.lineTo(14, 0); ctx.closePath(); fillStroke(ctx, METAL);
      rr(ctx, -10 + look, -12, 20, 5, 2); fillStroke(ctx, '#ff5252');
      ctx.beginPath(); ctx.moveTo(-3, -24); ctx.lineTo(0, -34); ctx.lineTo(3, -24); ctx.closePath(); fillStroke(ctx, color);
      break;
    case 'radar':
      rr(ctx, -12, -16, 24, 16, 5); fillStroke(ctx, dark);
      rr(ctx, -8 + look, -12, 16, 5, 2); fillStroke(ctx, '#69f0ae');
      ctx.save(); ctx.translate(0, -18); ctx.scale(Math.cos(t * 3), 1);
      ctx.beginPath(); ctx.ellipse(0, -6, 14, 7, 0, Math.PI, 0); fillStroke(ctx, METAL);
      ctx.restore();
      break;
    case 'dragon':
      for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 6, -18); ctx.lineTo(s * 16, -32); ctx.lineTo(s * 12, -16); ctx.closePath(); fillStroke(ctx, '#fff8e1'); }
      ctx.beginPath(); ctx.moveTo(-14, -20); ctx.lineTo(14, -20); ctx.lineTo(16, -8); ctx.lineTo(8, 0); ctx.lineTo(-8, 0); ctx.lineTo(-16, -8); ctx.closePath(); fillStroke(ctx, color);
      ctx.fillStyle = '#ffeb3b';
      for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(s * 10 + look, -14); ctx.lineTo(s * 3 + look, -12); ctx.lineTo(s * 9 + look, -9); ctx.closePath(); ctx.fill(); }
      ctx.fillStyle = OUTLINE;
      for (const s of [-1, 1]) { ctx.beginPath(); ctx.arc(s * 3, -4, 1.3, 0, Math.PI * 2); ctx.fill(); }
      break;
    case 'brain':
      rr(ctx, -12, -6, 24, 6, 2); fillStroke(ctx, dark);
      ctx.beginPath(); ctx.arc(0, -8, 13, Math.PI, 0); ctx.closePath(); ctx.fillStyle = 'rgba(200,240,255,0.6)'; ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#f48fb1'; ctx.beginPath(); ctx.arc(-4, -12, 5, 0, Math.PI * 2); ctx.arc(4, -12, 5, 0, Math.PI * 2); ctx.fill();
      break;
    case 'horns':
      for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 10, -16); ctx.quadraticCurveTo(sd * 30, -18, sd * 26, -36); ctx.quadraticCurveTo(sd * 22, -22, sd * 6, -22); ctx.closePath(); fillStroke(ctx, '#fff8e1'); }
      rr(ctx, -13, -24, 26, 24, 9); fillStroke(ctx, color);
      ctx.fillStyle = '#ff1744'; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(sd * 5 + look, -14, 3, 0, Math.PI * 2); ctx.fill(); }
      rr(ctx, -6, -8, 12, 6, 3); fillStroke(ctx, dark);
      break;
    case 'cyclops':
      ctx.beginPath(); ctx.arc(0, -12, 15, 0, Math.PI * 2); fillStroke(ctx, dark);
      ctx.beginPath(); ctx.arc(0, -12, 10, 0, Math.PI * 2); fillStroke(ctx, '#fff');
      ctx.beginPath(); ctx.arc(look * 1.5, -12, 5, 0, Math.PI * 2); fillStroke(ctx, '#e53935');
      ctx.fillStyle = '#000'; ctx.beginPath(); ctx.arc(look * 1.5, -12, 2, 0, Math.PI * 2); ctx.fill();
      break;
    case 'crown':
      rr(ctx, -12, -20, 24, 20, 5); fillStroke(ctx, METAL);
      rr(ctx, -9 + look, -14, 18, 5, 2); fillStroke(ctx, '#7c4dff');
      ctx.beginPath(); ctx.moveTo(-14, -20); ctx.lineTo(-14, -32); ctx.lineTo(-7, -25); ctx.lineTo(0, -35); ctx.lineTo(7, -25); ctx.lineTo(14, -32); ctx.lineTo(14, -20); ctx.closePath(); fillStroke(ctx, '#ffd54f');
      for (const [x, c] of [[-7, '#e91e63'], [0, '#2196f3'], [7, '#4caf50']]) { ctx.beginPath(); ctx.arc(x, -23, 2, 0, Math.PI * 2); ctx.fillStyle = c; ctx.fill(); }
      break;
    case 'skull':
      ctx.beginPath(); ctx.arc(0, -15, 14, Math.PI * 0.9, Math.PI * 2.1); ctx.lineTo(9, 0); ctx.lineTo(-9, 0); ctx.closePath(); fillStroke(ctx, '#eceff1');
      ctx.fillStyle = '#212121'; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * 6, -14, 4.5, 5, 0, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = '#ff1744'; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(sd * 6 + look * 0.6, -14, 1.8, 0, Math.PI * 2); ctx.fill(); }
      ctx.strokeStyle = '#212121'; for (let x = -6; x <= 6; x += 4) { ctx.beginPath(); ctx.moveTo(x, -5); ctx.lineTo(x, 0); ctx.stroke(); } ctx.strokeStyle = OUTLINE;
      break;
    case 'antenna':
      for (const sd of [-1, 1]) {
        ctx.beginPath(); ctx.moveTo(sd * 7, -18); ctx.lineTo(sd * 12, -34); ctx.stroke();
        ctx.beginPath(); ctx.arc(sd * 12, -36, 4, 0, Math.PI * 2); fillStroke(ctx, Math.sin(t * 10 + sd) > 0 ? '#fff176' : '#ffb300');
      }
      rr(ctx, -13, -20, 26, 20, 4); fillStroke(ctx, color);
      for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(sd * 5 + look, -11, 4, 0, Math.PI * 2); fillStroke(ctx, '#fff176'); }
      break;
    default:
      ctx.beginPath(); ctx.arc(0, -10, 13, 0, Math.PI * 2); fillStroke(ctx, METAL);
      rr(ctx, -10 + look, -15, 20, 7, 3); fillStroke(ctx, '#29b6f6');
  }
  ctx.restore();
}

// How far from the center each body's shoulders sit.
const SHOULDER = { racer: 27, jet: 22, titan: 36, beast: 29, tank: 33, truck: 31, rocket: 19, knight: 34, shark: 29, fortress: 37 };
// Bodies come in different sizes so a fortress towers over a rocket.
const BODY_SCALE = { racer: 0.94, jet: 0.9, rocket: 0.88, titan: 1.08, knight: 1.06, tank: 1.06, fortress: 1.14, truck: 1, beast: 1, shark: 1.02 };

// Arms hang at the robot's sides; weapons are drawn in a mirrored space so they always point outward.
function drawArm(ctx, arm, color, body, side, t) {
  const dark = shade(color, -0.25);
  ctx.save();
  ctx.translate(side * (SHOULDER[body] || 25), -64);
  ctx.scale(side, 1);
  ctx.rotate(-0.3);
  rr(ctx, -6, -2, 12, 24, 5); fillStroke(ctx, dark);
  ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); fillStroke(ctx, METAL_DARK);
  ctx.translate(0, 22);
  ctx.rotate(0.75);
  ctx.scale(0.85, 0.85);
  switch (arm) {
    case 'blaster': rr(ctx, -4, -6, 26, 10, 3); fillStroke(ctx, METAL_DARK); rr(ctx, 18, -4, 8, 6, 2); fillStroke(ctx, '#ef5350'); break;
    case 'lance': rr(ctx, -4, -4, 36, 6, 3); fillStroke(ctx, METAL); ctx.fillStyle = '#80d8ff'; ctx.fillRect(28, -3, 8, 4); break;
    case 'cannon': rr(ctx, -6, -9, 28, 16, 6); fillStroke(ctx, '#424a52'); ctx.beginPath(); ctx.arc(22, -1, 6, 0, Math.PI * 2); fillStroke(ctx, '#1b1f24'); break;
    case 'missile':
      rr(ctx, -6, -12, 24, 18, 3); fillStroke(ctx, METAL_DARK);
      for (const y of [-8, -1]) { ctx.beginPath(); ctx.moveTo(18, y - 2); ctx.lineTo(26, y + 1); ctx.lineTo(18, y + 4); ctx.closePath(); fillStroke(ctx, '#ff7043'); }
      break;
    case 'fist': rr(ctx, -4, -8, 20, 18, 6); fillStroke(ctx, color); ctx.beginPath(); ctx.moveTo(6, -6); ctx.lineTo(6, 8); ctx.stroke(); break;
    case 'saw':
      ctx.save(); ctx.translate(12, 0); ctx.rotate(t * 12);
      ctx.beginPath();
      for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; const r = i % 2 ? 10 : 14; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
      ctx.closePath(); fillStroke(ctx, '#cfd8dc');
      ctx.restore();
      break;
    case 'hammer': rr(ctx, -2, -3, 22, 6, 2); fillStroke(ctx, '#8d6e63'); rr(ctx, 16, -12, 14, 24, 3); fillStroke(ctx, METAL_DARK); break;
    case 'shield':
      ctx.rotate(-0.75);
      ctx.beginPath(); ctx.moveTo(-2, -16); ctx.lineTo(14, -12); ctx.lineTo(14, 8); ctx.lineTo(6, 18); ctx.lineTo(-2, 8); ctx.closePath(); fillStroke(ctx, METAL);
      ctx.beginPath(); ctx.moveTo(6, -8); ctx.lineTo(6, 10); ctx.stroke();
      break;
    case 'repair': rr(ctx, -2, -3, 22, 6, 2); fillStroke(ctx, METAL); ctx.beginPath(); ctx.arc(22, 0, 7, 0.6, Math.PI * 2 - 0.6); ctx.lineWidth = 5; ctx.strokeStyle = '#66bb6a'; ctx.stroke(); break;
    case 'freeze':
      rr(ctx, -4, -6, 18, 12, 4); fillStroke(ctx, '#e1f5fe');
      ctx.beginPath(); ctx.moveTo(14, -6); ctx.lineTo(28, -10); ctx.lineTo(28, 10); ctx.lineTo(14, 6); ctx.closePath(); fillStroke(ctx, '#4fc3f7');
      ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
      for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI; ctx.beginPath(); ctx.moveTo(34 + Math.cos(a) * 5, Math.sin(a) * 5); ctx.lineTo(34 - Math.cos(a) * 5, -Math.sin(a) * 5); ctx.stroke(); }
      break;
    case 'flame': {
      rr(ctx, -6, -8, 14, 16, 4); fillStroke(ctx, '#d84315');
      rr(ctx, 8, -3, 16, 6, 2); fillStroke(ctx, METAL_DARK);
      const f = 6 + Math.sin(t * 25) * 3;
      ctx.beginPath(); ctx.moveTo(24, -5); ctx.quadraticCurveTo(34 + f, -9, 38 + f, 0); ctx.quadraticCurveTo(34 + f, 9, 24, 5); ctx.closePath(); ctx.fillStyle = '#ff9100'; ctx.fill();
      ctx.beginPath(); ctx.moveTo(24, -2); ctx.quadraticCurveTo(30 + f, 0, 24, 2); ctx.fillStyle = '#ffea00'; ctx.fill();
      break;
    }
    case 'tesla':
      rr(ctx, -4, -3, 18, 6, 2); fillStroke(ctx, METAL_DARK);
      for (const x of [8, 14, 20]) { ctx.beginPath(); ctx.ellipse(x, 0, 2.5, 8, 0, 0, Math.PI * 2); fillStroke(ctx, '#ff8f00'); }
      ctx.beginPath(); ctx.arc(28, 0, 6, 0, Math.PI * 2); fillStroke(ctx, '#fff176');
      ctx.strokeStyle = '#fff59d'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(28, -6); ctx.lineTo(32 + Math.sin(t * 40) * 3, -12); ctx.lineTo(30, -16); ctx.stroke();
      break;
    case 'grapple':
      rr(ctx, -4, -5, 16, 10, 3); fillStroke(ctx, METAL_DARK);
      ctx.strokeStyle = '#8d6e63'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(12, 0); ctx.lineTo(22, 0); ctx.stroke();
      ctx.strokeStyle = METAL; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(22, 0); ctx.lineTo(30, 0); ctx.arc(30, 6, 6, -Math.PI / 2, Math.PI / 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(30, 0); ctx.arc(30, -6, 6, Math.PI / 2, -Math.PI / 2, true); ctx.stroke();
      break;
    case 'drill':
      rr(ctx, -4, -8, 12, 16, 3); fillStroke(ctx, '#ffb300');
      ctx.beginPath(); ctx.moveTo(8, -9); ctx.lineTo(36, 0); ctx.lineTo(8, 9); ctx.closePath(); fillStroke(ctx, METAL);
      ctx.strokeStyle = METAL_DARK; ctx.lineWidth = 2;
      for (let i = 0; i < 4; i++) { const x = 10 + ((i * 7 + t * 40) % 24); const hh = 9 * (1 - (x - 8) / 28); ctx.beginPath(); ctx.moveTo(x, -hh); ctx.lineTo(x + 3, hh); ctx.stroke(); }
      break;
    case 'sword':
      rr(ctx, -2, -3, 10, 6, 2); fillStroke(ctx, '#5d4037');
      rr(ctx, 7, -8, 4, 16, 2); fillStroke(ctx, '#ffd54f');
      ctx.save(); ctx.shadowColor = '#00e5ff'; ctx.shadowBlur = 10;
      rr(ctx, 11, -3, 32, 6, 3); fillStroke(ctx, '#84ffff');
      ctx.restore();
      break;
    case 'claw':
      rr(ctx, -4, -7, 16, 14, 5); fillStroke(ctx, '#6a1b9a');
      for (const y of [-6, 0, 6]) { ctx.beginPath(); ctx.moveTo(12, y - 2); ctx.quadraticCurveTo(26, y - 4, 28, y + 4); ctx.quadraticCurveTo(22, y, 12, y + 2); ctx.closePath(); fillStroke(ctx, '#e1bee7'); }
      break;
    default: break;
  }
  ctx.restore();
}

// Robots face the viewer so both arms are always visible. `facing` only turns the eyes.
// opts: { size, facing, t, glow, alpha, flash, secondary, look }
export function drawRobot(ctx, x, y, bp, opts = {}) {
  const { size = 60, facing = 1, t = 0, glow = null, alpha = 1, flash = 0, secondary = null, look = null } = opts;
  const bob = bp.legs === 'jets' ? Math.sin(t * 4) * 3 - 6 : 0;
  const k = BODY_SCALE[bp.body] || 1;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y + bob * (size / 100));
  ctx.scale((size / 100) * k, (size / 100) * k);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  if (look) drawBossBack(ctx, look, t);
  if (flash > 0) { ctx.shadowColor = '#ffffff'; ctx.shadowBlur = 50 * flash; } else if (glow) { ctx.shadowColor = glow; ctx.shadowBlur = 24; }
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = OUTLINE;
  drawLegs(ctx, bp.legs, bp.color, t);
  drawBody(ctx, bp.body, bp.color);
  ctx.shadowBlur = 0;
  drawDecal(ctx, bp.name, bp.color);
  drawArmor(ctx, bp.armor, bp.body, bp.color, t);
  drawArm(ctx, bp.left, bp.color, bp.body, -1, t);
  drawArm(ctx, bp.right, bp.color, bp.body, 1, t);
  if (secondary) {
    ctx.beginPath(); ctx.arc(0, -48, 9, 0, Math.PI * 2); ctx.lineWidth = 3;
    ctx.fillStyle = secondary; ctx.strokeStyle = '#ffd54f'; ctx.fill(); ctx.stroke();
    ctx.lineWidth = 2.5; ctx.strokeStyle = OUTLINE;
  }
  drawHead(ctx, bp.head, bp.color, t, facing < 0 ? -2 : 2);
  if (look) drawBossFront(ctx, look, bp, t);
  if (bp.armor === 'energy') {
    ctx.globalAlpha = alpha * (0.16 + Math.sin(t * 3) * 0.05);
    ctx.fillStyle = '#4fc3f7';
    ctx.beginPath(); ctx.ellipse(0, -50, 50, 58, 0, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = alpha * 0.7; ctx.strokeStyle = '#81d4fa'; ctx.lineWidth = 2; ctx.stroke();
  }
  ctx.restore();
}

// Boss-only decorations drawn behind the robot: wings, tails, tentacles, capes, auras.
function drawBossBack(ctx, look, t) {
  if (look.aura) {
    const g = ctx.createRadialGradient(0, -50, 10, 0, -50, 80);
    g.addColorStop(0, look.aura); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha *= 0.35 + Math.sin(t * 4) * 0.1;
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -50, 80, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha /= 0.35 + Math.sin(t * 4) * 0.1;
  }
  ctx.lineWidth = 2.5; ctx.strokeStyle = OUTLINE;
  if (look.cape) { ctx.beginPath(); ctx.moveTo(-28, -68); ctx.quadraticCurveTo(-44, -20, -36 + Math.sin(t * 3) * 3, 0); ctx.lineTo(36 + Math.sin(t * 3 + 1) * 3, 0); ctx.quadraticCurveTo(44, -20, 28, -68); ctx.closePath(); fillStroke(ctx, look.cape); }
  if (look.wings) {
    const flap = Math.sin(t * 5) * 8;
    for (const sd of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(sd * 14, -62); ctx.lineTo(sd * 78, -100 - flap); ctx.lineTo(sd * 70, -70 - flap); ctx.lineTo(sd * 84, -60 - flap); ctx.lineTo(sd * 62, -48); ctx.lineTo(sd * 70, -34); ctx.lineTo(sd * 18, -44); ctx.closePath();
      fillStroke(ctx, look.wings);
    }
  }
  if (look.tail) { ctx.lineWidth = 9; ctx.strokeStyle = OUTLINE; ctx.beginPath(); ctx.moveTo(10, -30); ctx.quadraticCurveTo(60, -10, 70 + Math.sin(t * 3) * 6, -50); ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = '#7c4dff'; ctx.stroke(); ctx.lineWidth = 2.5; ctx.strokeStyle = OUTLINE; }
  if (look.tentacles) {
    for (let i = 0; i < 6; i++) {
      const sd = i % 2 ? 1 : -1; const reach = 30 + Math.floor(i / 2) * 14;
      ctx.lineWidth = 8; ctx.strokeStyle = look.tentacles;
      ctx.beginPath(); ctx.moveTo(sd * 10, -40); ctx.bezierCurveTo(sd * reach, -60 + Math.sin(t * 3 + i) * 10, sd * (reach + 10), -10, sd * (reach + 4 + Math.sin(t * 2 + i) * 6), 0); ctx.stroke();
    }
    ctx.lineWidth = 2.5; ctx.strokeStyle = OUTLINE;
  }
  if (look.heads) {
    for (const sd of [-1, 1]) {
      ctx.lineWidth = 8; ctx.strokeStyle = '#2e7d32'; ctx.beginPath(); ctx.moveTo(sd * 20, -66); ctx.quadraticCurveTo(sd * 40, -86, sd * 34, -100 + Math.sin(t * 3 + sd) * 4); ctx.stroke();
      ctx.lineWidth = 2.5; ctx.strokeStyle = OUTLINE;
      ctx.save(); ctx.translate(sd * 34, -100 + Math.sin(t * 3 + sd) * 4);
      ctx.beginPath(); ctx.ellipse(0, 0, 13, 9, 0, 0, Math.PI * 2); fillStroke(ctx, '#558b2f');
      ctx.fillStyle = look.eyes; ctx.beginPath(); ctx.arc(sd * 4, -2, 2.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(sd * 6, 3); ctx.lineTo(sd * 14, 5); ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.strokeStyle = OUTLINE;
      ctx.restore();
    }
  }
}

// Boss-only decorations drawn in front: horns, brows, glowing orbs, flames, gold shoulders.
function drawBossFront(ctx, look, bp, t) {
  if (look.horns) for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 8, -88); ctx.quadraticCurveTo(sd * 26, -98, sd * 22, -118); ctx.quadraticCurveTo(sd * 16, -100, sd * 2, -92); ctx.closePath(); fillStroke(ctx, look.horns); }
  if (look.brow) { rr(ctx, -16, -92, 32, 7, 3); fillStroke(ctx, look.fur); }
  if (look.fur) for (const sd of [-1, 1]) for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(sd * (18 + i * 5), -70 + i * 2); ctx.lineTo(sd * (26 + i * 6), -76 + i * 6); ctx.lineTo(sd * (20 + i * 5), -62 + i * 4); ctx.closePath(); fillStroke(ctx, look.fur); }
  if (look.shoulders) for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * 40, -72, 16, 11, 0, Math.PI, 0); fillStroke(ctx, look.shoulders); }
  if (look.rivets) { ctx.fillStyle = '#ffd54f'; for (const x of [-28, -14, 14, 28]) { ctx.beginPath(); ctx.arc(x, -32, 2.5, 0, Math.PI * 2); ctx.fill(); } }
  if (look.orbs) for (let i = 0; i < 3; i++) {
    const a = t * 2 + (i / 3) * Math.PI * 2;
    ctx.save(); ctx.shadowColor = look.aura; ctx.shadowBlur = 14;
    ctx.beginPath(); ctx.arc(Math.cos(a) * 56, -54 + Math.sin(a) * 20, 6, 0, Math.PI * 2); fillStroke(ctx, look.eyes);
    ctx.restore();
  }
  if (look.flames) for (let i = 0; i < 5; i++) {
    const x = -24 + i * 12; const f = 10 + Math.sin(t * 12 + i * 2) * 5;
    ctx.beginPath(); ctx.moveTo(x - 5, -72); ctx.quadraticCurveTo(x, -72 - f * 2, x + 5, -72); ctx.closePath(); ctx.fillStyle = i % 2 ? '#ff9100' : '#ffea00'; ctx.fill();
  }
}

// Draws a unit (normal or combined) using its blueprints.
export function drawUnit(ctx, x, y, unit, opts = {}) {
  const [first, ...rest] = unit.blueprints;
  // A super robot wears the first robot's head and body with its partner's right arm and armor.
  const partner = rest[0];
  const main = unit.recipe ? { ...first, legs: unit.legsId, right: partner?.right || first.right, armor: partner && partner.armor !== 'none' ? partner.armor : first.armor } : first;
  const glow = unit.recipe ? '#ffd54f' : opts.glow;
  if (unit.recipe && rest.length > 1) {
    // Triple combos get wings made from the third robot's color.
    ctx.save();
    ctx.translate(x, y - (opts.size || 60) * 0.55);
    ctx.fillStyle = rest[1].color; ctx.strokeStyle = '#ffd54f'; ctx.lineWidth = 3;
    for (const s of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(s * (opts.size || 60) * 0.75, -(opts.size || 60) * 0.35); ctx.lineTo(s * (opts.size || 60) * 0.55, (opts.size || 60) * 0.1); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  }
  const look = unit.boss ? BOSSES[unit.boss]?.look : null;
  drawRobot(ctx, x, y, main, { ...opts, glow, look, secondary: rest[0]?.color || null });
}
