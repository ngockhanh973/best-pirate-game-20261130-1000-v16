// TIDEWRAKE v16 — the six-port chart. This is the v15 fix #1: every
// label is centred on its own dot, rows are split top/bottom, and the
// layout is measured (not eyeballed) so no two label boxes touch.
// Geometry: dots at 20% / 50% / 80% of the panel width; top-row dots
// at 40% height with labels ABOVE, bottom-row dots at 74% height
// with labels BELOW. Label boxes are recorded to window.__v16 for
// machine measurement (gap >= 8px between any pair, >= 6px to edge).
import { PALETTE, FONT_DATA } from './tokens.js';
import { PORTS } from './canon.js';

const DOT_X = [0.2, 0.5, 0.8];
const ROW_Y = [0.4, 0.74];

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// Compute dot centres + label boxes for a chart rect. Pure geometry:
// the caller passes a measure(text, px) so the boxes match the render.
export function chartLayout(rect, fontPx, measure) {
  const dots = [];
  const labels = [];
  for (let row = 0; row < 2; row++) {
    for (let col = 0; col < 3; col++) {
      const i = row * 3 + col;
      const cx = rect.x + DOT_X[col] * rect.w;
      const cy = rect.y + ROW_Y[row] * rect.h;
      dots.push({ name: PORTS[i], x: cx, y: cy });
      const tw = measure(PORTS[i], fontPx);
      const lx = cx - tw / 2;
      const ly = row === 0 ? cy - fontPx - 16 : cy + 12;
      labels.push({ name: PORTS[i], x: lx, y: ly, w: tw, h: fontPx + 4 });
    }
  }
  return { dots, labels, rect };
}

// Smallest gap between any two label boxes (0 when they overlap),
// and smallest distance from any label box to the panel edge.
export function chartGaps(layout) {
  let pairGap = Infinity;
  const ls = layout.labels;
  for (let a = 0; a < ls.length; a++) {
    for (let b = a + 1; b < ls.length; b++) {
      const dx = Math.max(ls[b].x - (ls[a].x + ls[a].w), ls[a].x - (ls[b].x + ls[b].w));
      const dy = Math.max(ls[b].y - (ls[a].y + ls[a].h), ls[a].y - (ls[b].y + ls[b].h));
      const gap = dx >= 0 && dy >= 0 ? Math.hypot(dx, dy) : Math.max(dx, dy);
      pairGap = Math.min(pairGap, gap);
    }
  }
  let edgeGap = Infinity;
  for (const l of ls) {
    edgeGap = Math.min(edgeGap, l.x - layout.rect.x, layout.rect.x + layout.rect.w - (l.x + l.w),
      l.y - layout.rect.y, layout.rect.y + layout.rect.h - (l.y + l.h));
  }
  return { pairGap: Math.round(pairGap), edgeGap: Math.round(edgeGap) };
}

export function drawChart(ctx, rect, fontPx) {
  const measure = (t, px) => {
    ctx.font = `700 ${px}px ${FONT_DATA}`;
    return ctx.measureText(t).width;
  };
  const layout = chartLayout(rect, fontPx, measure);
  // Panel: dark chart paper, red-brown rim, gold title.
  ctx.fillStyle = PALETTE.chartBg;
  roundRect(ctx, rect.x, rect.y, rect.w, rect.h, 10);
  ctx.fill();
  ctx.strokeStyle = PALETTE.redDeep;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = PALETTE.gold;
  ctx.font = `700 ${Math.round(fontPx * 1.05)}px ${FONT_DATA}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('CHART — 6 PORTS', rect.x + 16, rect.y + Math.round(fontPx * 1.5));
  // Route: top row left to right, then diagonal down to the bottom row.
  ctx.strokeStyle = PALETTE.chartLine;
  ctx.lineWidth = 3;
  ctx.beginPath();
  layout.dots.forEach((d, i) => (i === 0 ? ctx.moveTo(d.x, d.y) : ctx.lineTo(d.x, d.y)));
  ctx.stroke();
  // Dots: visited ports gold-filled, the rest parchment.
  layout.dots.forEach((d, i) => {
    ctx.beginPath();
    ctx.arc(d.x, d.y, 7, 0, Math.PI * 2);
    ctx.fillStyle = i < 2 ? PALETTE.gold : PALETTE.parchment;
    ctx.fill();
    ctx.strokeStyle = PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.stroke();
  });
  // Labels, each centred on its dot. Top row sits above, bottom below.
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = `700 ${fontPx}px ${FONT_DATA}`;
  ctx.textAlign = 'center';
  layout.labels.forEach((l, i) => {
    const d = layout.dots[i];
    const baseline = i < 3 ? d.y - 14 : d.y + fontPx + 12;
    ctx.fillText(l.name, d.x, baseline);
  });
  ctx.textAlign = 'left';
  if (typeof window !== 'undefined') {
    window.__v16 = window.__v16 || {};
    window.__v16.chart = { rect, fontPx, labels: layout.labels, dots: layout.dots, gaps: chartGaps(layout) };
  }
  return layout;
}
