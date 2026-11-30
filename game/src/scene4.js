// TIDEWRAKE v16 — shot 4, the debrief: THE TALLY. The ledger adds
// up in public (1,240 − 180 + 1,400 + 640 − 240 = 2,860) and no
// gain-total figure is printed anywhere. The tally panel keeps >= 20px
// of parchment below its last line.
import { PALETTE, FONT_HEAD, FONT_DATA, FONT_BADGE } from './tokens.js';
import { CANON, TALLY_ROWS, NEXT_VOYAGES, HEEL_POINTS, WIND_POINTS, SUMMARY_LINE } from './canon.js';
import { drawSky, drawSea } from './sea.js';
import { drawHintFooter, roundRect } from './hud.js';
import { drawChart } from './chart.js';

const PANEL = { x: 90, y: 30, w: 1100, h: 660 };

// Mini line graph: value labels sit ABOVE their dots, title at the
// foot so it never collides with a label.
function drawMiniGraph(ctx, x, y, w, h, title, values, max, color) {
  ctx.fillStyle = PALETTE.cream;
  roundRect(ctx, x, y, w, h, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.goldDeep;
  ctx.lineWidth = 2;
  ctx.stroke();
  const xs = [x + 55, x + w / 2, x + w - 55];
  const ys = values.map((v) => y + h - 28 - (v / max) * (h - 52));
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.beginPath();
  xs.forEach((px, i) => (i === 0 ? ctx.moveTo(px, ys[i]) : ctx.lineTo(px, ys[i])));
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.font = `700 18px ${FONT_DATA}`;
  ctx.textAlign = 'center';
  xs.forEach((px, i) => {
    ctx.beginPath(); ctx.arc(px, ys[i], 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillText(String(values[i]), px, ys[i] - 12);
  });
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'left';
  ctx.fillText(title, x + 12, y + h - 10);
  ctx.textAlign = 'left';
}

export function paintShot4(ctx) {
  drawSky(ctx, 640, 20);
  drawSea(ctx);
  // Parchment tally sheet.
  ctx.fillStyle = PALETTE.parchment;
  roundRect(ctx, PANEL.x, PANEL.y, PANEL.w, PANEL.h, 14);
  ctx.fill();
  ctx.strokeStyle = PALETTE.goldDeep;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'center';
  ctx.font = `700 54px ${FONT_HEAD}`;
  ctx.fillText('THE TALLY', 640, 108);
  ctx.fillStyle = PALETTE.goldDeep;
  ctx.font = `700 44px ${FONT_HEAD}`;
  ctx.fillText('GOLD 2,860', 640, 162);
  // Badge: bold sans 900, readable at 300px.
  ctx.font = `900 28px ${FONT_BADGE}`;
  const bw = ctx.measureText('★ NEW BEST').width + 52;
  ctx.fillStyle = PALETTE.gold;
  roundRect(ctx, 640 - bw / 2, 180, bw, 52, 26);
  ctx.fill();
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.fillText('★ NEW BEST', 640, 216);
  ctx.textAlign = 'left';
  // Left column: the voyage, chart, graphs.
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `700 30px ${FONT_HEAD}`;
  ctx.fillText('THE VOYAGE', 140, 258);
  drawChart(ctx, { x: 140, y: 270, w: 500, h: 180 }, 16);
  ctx.font = `italic 700 20px ${FONT_DATA}`;
  ctx.fillText('Copperlaw Reach → Gullrest → Saltpire', 140, 478);
  drawMiniGraph(ctx, 140, 490, 230, 110, 'HEEL °', HEEL_POINTS, 24, PALETTE.red);
  drawMiniGraph(ctx, 400, 490, 230, 110, 'WIND kt', WIND_POINTS, 20, PALETTE.sea);
  ctx.font = `700 20px ${FONT_DATA}`;
  ctx.fillText('PORTS 2/6 · KILLS 1 · RELOAD 4.1s', 140, 640);
  // Right column: the ledger.
  ctx.font = `700 30px ${FONT_HEAD}`;
  ctx.fillText('LEDGER', 680, 258);
  ctx.font = `700 24px ${FONT_DATA}`;
  TALLY_ROWS.forEach((row, i) => {
    const y = 296 + i * 36;
    ctx.fillText(row.label, 680, y);
    ctx.textAlign = 'right';
    ctx.fillText(row.value, 1140, y);
    ctx.textAlign = 'left';
  });
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(680, 466); ctx.lineTo(1140, 466); ctx.stroke();
  ctx.font = `700 34px ${FONT_DATA}`;
  ctx.fillText('FINAL GOLD', 680, 504);
  ctx.textAlign = 'right';
  ctx.fillText('2,860', 1140, 504);
  ctx.textAlign = 'left';
  ctx.font = `700 20px ${FONT_DATA}`;
  ctx.fillText(SUMMARY_LINE, 680, 542);
  ctx.font = `700 28px ${FONT_HEAD}`;
  ctx.fillText('NEXT VOYAGE — PICK 1 OF 3', 680, 580);
  ctx.font = `700 22px ${FONT_DATA}`;
  NEXT_VOYAGES.forEach((v, i) => ctx.fillText(v, 680, 608 + i * 24));
  drawHintFooter(ctx);
  if (typeof window !== 'undefined') {
    window.__v16 = window.__v16 || {};
    window.__v16.shot = 4;
    window.__v16.tally = { panelBottom: PANEL.y + PANEL.h, lastLineBottom: 656 + 6, paddingBottom: PANEL.y + PANEL.h - 662 };
    window.__v16.badge = { text: '★ NEW BEST', cx: 640, y: 180, w: bw, h: 52 };
  }
}
