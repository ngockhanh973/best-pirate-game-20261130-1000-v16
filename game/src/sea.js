// TIDEWRAKE v16 — backdrop: ember sky, low sun, teal charted sea.
// Depth comes in three layers: sky glow, sea grid with range rings,
// and parchment islands with lit windows at dusk.
import { PALETTE, W, H, SKY_H } from './tokens.js';

export function drawSky(ctx, sunX = 470, sunY = 54) {
  const g = ctx.createLinearGradient(0, 0, 0, SKY_H);
  g.addColorStop(0, PALETTE.sky);
  g.addColorStop(1, PALETTE.skyLow);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, SKY_H);
  ctx.fillStyle = PALETTE.sun;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 38, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.sunCore;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 24, 0, Math.PI * 2);
  ctx.fill();
}

export function drawSea(ctx) {
  const g = ctx.createLinearGradient(0, SKY_H, 0, H);
  g.addColorStop(0, PALETTE.sea);
  g.addColorStop(1, PALETTE.seaDeep);
  ctx.fillStyle = g;
  ctx.fillRect(0, SKY_H, W, H - SKY_H);
  // Faint chart grid.
  ctx.strokeStyle = PALETTE.seaLine;
  ctx.lineWidth = 1;
  ctx.globalAlpha = 0.45;
  for (let x = 40; x < W; x += 80) {
    ctx.beginPath(); ctx.moveTo(x, SKY_H); ctx.lineTo(x, H); ctx.stroke();
  }
  for (let y = SKY_H + 40; y < H; y += 80) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

// Range rings centred on the ship's water, for the cannon-arc read.
export function drawRings(ctx, cx, cy, radii) {
  ctx.strokeStyle = 'rgba(246,235,207,0.35)';
  ctx.lineWidth = 2;
  for (const r of radii) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }
}

// A parchment island: sand ellipse, two dark hill dots, one lit window.
export function drawIsland(ctx, x, y, w, label, labelBelow = true) {
  ctx.fillStyle = '#D9BE8C';
  ctx.beginPath();
  ctx.ellipse(x, y, w / 2, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.inkSoft;
  ctx.beginPath(); ctx.arc(x - w * 0.18, y - 2, 3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + w * 0.2, y + 1, 3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = PALETTE.gold;
  ctx.fillRect(x - 2, y - 8, 4, 4);
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = '700 20px "Trebuchet MS", Verdana, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, x, labelBelow ? y + 42 : y - 28);
  ctx.textAlign = 'left';
}
