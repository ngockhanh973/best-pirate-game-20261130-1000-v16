// TIDEWRAKE v16 — HUD: parchment panels, ballast gauge, compass,
// footer pill. All text is drawn big enough to read at 300px wide:
// headlines >= 30px, labels >= 18px at 1280px.
import { PALETTE, FONT_HEAD, FONT_DATA, FONT_BADGE, HINT_TEXT, FOOTER_TEXT, HINT_Y, FOOTER_Y, FOOTER_H } from './tokens.js';

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function panel(ctx, x, y, w, h) {
  ctx.fillStyle = PALETTE.parchment;
  roundRect(ctx, x, y, w, h, 12);
  ctx.fill();
  ctx.strokeStyle = PALETTE.goldDeep;
  ctx.lineWidth = 3;
  ctx.stroke();
}

// Gold / hull / crew panel, top-left. Title is always the ship name.
export function drawShipPanel(ctx, x, y, w, h, gold, hullPct, crewLine) {
  panel(ctx, x, y, w, h);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `700 34px ${FONT_HEAD}`;
  ctx.fillText('BRINE MERIDIAN', x + 18, y + 44);
  ctx.font = `700 30px ${FONT_DATA}`;
  ctx.fillText(`GOLD ${gold.toLocaleString('en-US')}`, x + 18, y + 84);
  ctx.font = `700 21px ${FONT_DATA}`;
  ctx.fillText(`HULL ${hullPct}%`, x + 18, y + 120);
  const barX = x + 152, barW = w - 174;
  ctx.fillStyle = '#C9B58A';
  roundRect(ctx, barX, y + 102, barW, 18, 9);
  ctx.fill();
  ctx.fillStyle = hullPct > 50 ? PALETTE.sea : PALETTE.red;
  roundRect(ctx, barX, y + 102, Math.max(18, (barW * hullPct) / 100), 18, 9);
  ctx.fill();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `700 19px ${FONT_DATA}`;
  ctx.fillText(crewLine, x + 18, y + 150);
}

// Heel / speed / wind panel, top-right.
export function drawWindPanel(ctx, x, y, w, h, heel, speed, wind, sub) {
  panel(ctx, x, y, w, h);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `700 30px ${FONT_DATA}`;
  ctx.fillText(`HEEL ${heel}°`, x + 18, y + 42);
  ctx.fillText(`SPEED ${speed} kn`, x + 18, y + 82);
  ctx.fillText(`WIND ${wind} kt`, x + 18, y + 122);
  ctx.font = `700 20px ${FONT_DATA}`;
  ctx.fillText(sub, x + 18, y + 152);
}

// Ballast gauge. The HEEL suffix is part of the label (v15 dropped it).
export function drawBallast(ctx, x, y, w, tonnes, heel) {
  panel(ctx, x, y, w, 52);
  const pct = Math.round((tonnes / 120) * 100);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `700 20px ${FONT_DATA}`;
  ctx.fillText(`BALLAST ${tonnes}t / 120t · HEEL ${heel}°`, x + 16, y + 30);
  ctx.fillStyle = PALETTE.sea;
  ctx.textAlign = 'right';
  ctx.fillText(`${pct}%`, x + w - 16, y + 30);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#C9B58A';
  roundRect(ctx, x + 16, y + 40, w - 32, 8, 4);
  ctx.fill();
  ctx.fillStyle = PALETTE.sea;
  roundRect(ctx, x + 16, y + 40, ((w - 32) * pct) / 100, 8, 4);
  ctx.fill();
  if (typeof window !== 'undefined') {
    window.__v16 = window.__v16 || {};
    window.__v16.ballast = { x, y, w, text: `BALLAST ${tonnes}t / 120t · HEEL ${heel}°` };
  }
}

// Compass: dark face, gold needle pointing to `dir` ('NW' or 'W').
export function drawCompass(ctx, cx, cy, r, dir) {
  ctx.fillStyle = PALETTE.ink;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PALETTE.parchment;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = `700 22px ${FONT_DATA}`;
  ctx.textAlign = 'center';
  ctx.fillText('N', cx, cy - r - 8);
  ctx.fillText('E', cx + r + 16, cy + 8);
  ctx.fillText('W', cx - r - 16, cy + 8);
  const ang = dir === 'NW' ? -Math.PI * 0.75 : Math.PI;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(ang + Math.PI / 2);
  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath(); ctx.moveTo(0, -r + 12); ctx.lineTo(10, 10); ctx.lineTo(-10, 10); ctx.closePath(); ctx.fill();
  ctx.fillStyle = PALETTE.parchment;
  ctx.beginPath(); ctx.moveTo(0, r - 12); ctx.lineTo(10, -8); ctx.lineTo(-10, -8); ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.textAlign = 'left';
  if (typeof window !== 'undefined') {
    window.__v16 = window.__v16 || {};
    window.__v16.compass = dir;
  }
}

// Dark pill with gold text, centred on cx.
export function drawPill(ctx, cx, y, text, fill, fg, fontPx = 22) {
  ctx.font = `700 ${fontPx}px ${FONT_DATA}`;
  const w = ctx.measureText(text).width + 44;
  const x = cx - w / 2;
  ctx.fillStyle = fill;
  roundRect(ctx, x, y, w, 44, 22);
  ctx.fill();
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = fg;
  ctx.textAlign = 'center';
  ctx.fillText(text, cx, y + 30);
  ctx.textAlign = 'left';
  return { x, y, w, h: 44 };
}

export function drawHintFooter(ctx) {
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = `700 22px ${FONT_DATA}`;
  ctx.fillText(HINT_TEXT, 24, HINT_Y);
  ctx.fillStyle = 'rgba(30,42,38,0.92)';
  roundRect(ctx, 24, FOOTER_Y, 470, FOOTER_H, 20);
  ctx.fill();
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = `italic 700 20px ${FONT_DATA}`;
  ctx.fillText(FOOTER_TEXT, 42, FOOTER_Y + 27);
  if (typeof window !== 'undefined') {
    window.__v16 = window.__v16 || {};
    window.__v16.footer = { hintBottom: HINT_Y + 6, footerTop: FOOTER_Y, gap: FOOTER_Y - (HINT_Y + 6), text: FOOTER_TEXT };
  }
}
