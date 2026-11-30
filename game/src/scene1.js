// TIDEWRAKE v16 — shot 1, gameplay thesis: ship under sail on a
// charted sea, crew/cargo panel, enemy sail on the horizon, cannon
// arc on the water, wind + heel, and the six-port chart.
import { PALETTE, W } from './tokens.js';
import { CANON } from './canon.js';
import { drawSky, drawSea, drawRings, drawIsland } from './sea.js';
import { drawBrig, drawShipName, drawSloop } from './ship.js';
import { drawShipPanel, drawWindPanel, drawBallast, drawCompass, drawPill, drawHintFooter } from './hud.js';
import { drawChart } from './chart.js';

export function paintShot1(ctx) {
  drawSky(ctx);
  drawSea(ctx);
  drawRings(ctx, 430, 420, [120, 210, 300]);
  // Islands carry the port names on the open sea.
  drawIsland(ctx, 110, 285, 150, 'MARROW CAY');
  drawIsland(ctx, 500, 150, 150, 'GULLREST');
  drawIsland(ctx, 700, 150, 150, 'SALTPIRE');
  drawIsland(ctx, 110, 585, 160, 'COPPERLAW REACH');
  drawIsland(ctx, 480, 640, 170, 'WRECKBELL SOUND');
  // Panels.
  drawShipPanel(ctx, 24, 16, 380, 164, CANON.goldStart, CANON.hullStart, 'CREW 24, CACAO 12, POWDER 8');
  drawWindPanel(ctx, 876, 16, 380, 164, CANON.heelStart, CANON.speedStart, CANON.windStart, 'Reload 3.6s · Kills 0 · Ports 1/6');
  // The thesis pill: the arc bends with heel, so the shot misses.
  drawPill(ctx, 330, 196, 'ARC BENDS WITH HEEL — MISS', PALETTE.ink, PALETTE.gold, 20);
  // Player ship + name, enemy sloop, compass NW.
  drawBrig(ctx, 300, 300, 260, 165, CANON.heelStart);
  drawShipName(ctx, 430, 500);
  drawSloop(ctx, 940, 170, 120, 130);
  drawCompass(ctx, 1085, 420, 58, 'NW');
  drawPill(ctx, 855, 428, 'ENEMY 2.1 nm', PALETTE.ink, PALETTE.parchment, 22);
  // Miss arc: dashed red from the muzzle to the crossed ring.
  ctx.strokeStyle = PALETTE.red;
  ctx.lineWidth = 4;
  ctx.setLineDash([10, 8]);
  ctx.beginPath();
  ctx.moveTo(430, 360);
  ctx.quadraticCurveTo(560, 260, 620, 200);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.fillStyle = PALETTE.red;
  ctx.beginPath(); ctx.arc(620, 200, 16, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = PALETTE.parchment;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(612, 192); ctx.lineTo(628, 208);
  ctx.moveTo(628, 192); ctx.lineTo(612, 208);
  ctx.stroke();
  // Six-port chart, bottom-right. Labels are measured, never crowded.
  drawChart(ctx, { x: 796, y: 496, w: 460, h: 188 }, 19);
  drawBallast(ctx, 520, 720, 380, CANON.ballastStart, CANON.heelStart);
  drawHintFooter(ctx);
  if (typeof window !== 'undefined') {
    window.__v16 = window.__v16 || {};
    window.__v16.shot = 1;
    window.__v16.shipBox = { x: 300, y: 300, w: 260, h: 165 };
  }
}
