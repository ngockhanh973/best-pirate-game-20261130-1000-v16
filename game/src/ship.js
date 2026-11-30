// TIDEWRAKE v16 — ships and cargo. The player ship is drawn at a
// heel: sails lean, hull sits low, gold portholes catch the dusk.
import { PALETTE, FONT_DATA } from './tokens.js';

// Player brig, drawn inside (x, y, w, h). heel tilts the masts.
export function drawBrig(ctx, x, y, w, h, heel = 14) {
  const lean = heel * 0.35;
  const hullY = y + h * 0.72;
  ctx.save();
  ctx.translate(x + w / 2, hullY);
  ctx.rotate((heel * 0.6 * Math.PI) / 180);
  ctx.translate(-(x + w / 2), -hullY);
  // Sails: two canvas rectangles with a seam, leaning with the heel.
  ctx.fillStyle = PALETTE.sail;
  ctx.fillRect(x + 18 - lean, y + 6, 78, 92);
  ctx.fillRect(x + 118 - lean, y + 22, 78, 92);
  ctx.fillStyle = 'rgba(185,127,34,0.55)';
  ctx.fillRect(x + 18 - lean, y + 46, 78, 7);
  ctx.fillRect(x + 118 - lean, y + 62, 78, 7);
  // Masts + red pennant.
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(x + 57 - lean, y); ctx.lineTo(x + 57 - lean, hullY); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 157 - lean, y + 16); ctx.lineTo(x + 157 - lean, hullY); ctx.stroke();
  ctx.fillStyle = PALETTE.red;
  ctx.beginPath();
  ctx.moveTo(x + 57 - lean, y + 2);
  ctx.lineTo(x + 92 - lean, y + 12);
  ctx.lineTo(x + 57 - lean, y + 22);
  ctx.closePath();
  ctx.fill();
  // Hull: dark brown trapezoid + gold portholes.
  ctx.fillStyle = PALETTE.hull;
  ctx.beginPath();
  ctx.moveTo(x, hullY);
  ctx.lineTo(x + w, hullY);
  ctx.lineTo(x + w - 18, hullY + 34);
  ctx.lineTo(x + 18, hullY + 34);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.gold;
  const n = 5;
  for (let i = 0; i < n; i++) {
    ctx.beginPath();
    ctx.arc(x + 28 + i * ((w - 56) / (n - 1)), hullY + 17, 6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

// Ship's name painted under the hull, centred on cx.
export function drawShipName(ctx, cx, y) {
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = `700 22px ${FONT_DATA}`;
  ctx.textAlign = 'center';
  ctx.fillText('BRINE MERIDIAN', cx, y);
  ctx.textAlign = 'left';
  if (typeof window !== 'undefined') {
    window.__v16 = window.__v16 || {};
    window.__v16.shipName = { cx, y, text: 'BRINE MERIDIAN' };
  }
}

// The enemy: a red-sailed sloop. Label goes below by default, or
// above the sail when labelAbove is set (shot 3's compass sits low).
export function drawSloop(ctx, x, y, w, h, labelAbove = false) {
  ctx.fillStyle = PALETTE.red;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y);
  ctx.lineTo(x + w - 8, y + h * 0.62);
  ctx.lineTo(x + 8, y + h * 0.62);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.redDeep;
  ctx.beginPath();
  ctx.moveTo(x + w / 2, y);
  ctx.lineTo(x + w / 2, y + h * 0.62);
  ctx.lineTo(x + 8, y + h * 0.62);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h * 0.72); ctx.stroke();
  ctx.fillStyle = PALETTE.hull;
  ctx.beginPath();
  ctx.moveTo(x, y + h * 0.72);
  ctx.lineTo(x + w, y + h * 0.72);
  ctx.lineTo(x + w - 12, y + h);
  ctx.lineTo(x + 12, y + h);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = `700 20px ${FONT_DATA}`;
  ctx.textAlign = 'center';
  ctx.fillText('CRIMSON SLOOP', x + w / 2, labelAbove ? y - 12 : y + h + 26);
  ctx.textAlign = 'left';
}

// One dumped crate: brown box, X brace, white ring beneath (6/6 in shot 3).
export function drawCrate(ctx, x, y, s) {
  ctx.strokeStyle = PALETTE.parchment;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(x + s / 2, y + s + 8, s * 0.62, 10, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = '#7A4A22';
  ctx.fillRect(x, y, s, s);
  ctx.strokeStyle = '#4A2E1B';
  ctx.lineWidth = 4;
  ctx.strokeRect(x, y, s, s);
  ctx.beginPath();
  ctx.moveTo(x + 4, y + 4); ctx.lineTo(x + s - 4, y + s - 4);
  ctx.moveTo(x + s - 4, y + 4); ctx.lineTo(x + 4, y + s - 4);
  ctx.stroke();
}
