// TIDEWRAKE v16 — shot 3, the battle: dump cargo to level the guns.
// BEFORE arc (dashed red) misses high at (800,255); AFTER arc (solid
// gold) bends 70px and strikes the rings at (880,320). Six crates
// overboard, each with its white ring. No ship-name loss: the brig
// is BRINE MERIDIAN in panel and under the hull.
import { PALETTE, FONT_HEAD, FONT_DATA } from './tokens.js';
import { CANON } from './canon.js';
import { drawSky, drawSea, drawRings, drawIsland } from './sea.js';
import { drawBrig, drawShipName, drawSloop, drawCrate } from './ship.js';
import { drawShipPanel, drawWindPanel, drawBallast, drawCompass, drawPill, drawHintFooter, roundRect } from './hud.js';
import { drawChart } from './chart.js';

const MUZZLE = [430, 370];
const BEFORE_END = [800, 255];
const AFTER_END = [880, 320];
const AFTER_CTRL = [647, 275]; // 70px off the chord: a real bend, not a straight line
const RING_C = [880, 320];

export function paintShot3(ctx) {
  drawSky(ctx);
  drawSea(ctx);
  drawRings(ctx, 430, 420, [120, 210]);
  drawIsland(ctx, 100, 270, 150, 'MARROW CAY', false);
  drawIsland(ctx, 110, 575, 140, 'COPPERLAW');
  drawShipPanel(ctx, 24, 16, 380, 164, CANON.goldAfterPrize, CANON.hullAfter, 'CREW 24, CACAO 18, POWDER 6');
  drawWindPanel(ctx, 876, 16, 380, 164, CANON.heelAfterDump, CANON.speedAfter, CANON.windAfter, 'Reload 4.1s · Kills 1 · Ports 2/6');
  // Red banner: the decision that wins the fight. Kept between the
  // two top panels (x 404–876) so it covers no panel text.
  ctx.fillStyle = PALETTE.red;
  roundRect(ctx, 410, 158, 460, 66, 10);
  ctx.fill();
  ctx.fillStyle = PALETTE.parchment;
  ctx.textAlign = 'center';
  ctx.font = `700 30px ${FONT_HEAD}`;
  ctx.fillText('DUMP CARGO TO LEVEL GUNS', 640, 192);
  ctx.font = `700 20px ${FONT_DATA}`;
  ctx.fillText('HEEL 20° → 9° · SPEED 7.8 → 8.4 kn', 640, 216);
  ctx.textAlign = 'left';
  drawPill(ctx, 360, 232, 'BEFORE — HEEL 20° · WIDE', PALETTE.red, PALETTE.parchment, 20);
  // Ship + name, enemy, compass W.
  drawBrig(ctx, 300, 290, 260, 165, CANON.heelAfterDump);
  drawShipName(ctx, 430, 462);
  drawSloop(ctx, 1010, 235, 120, 130, true);
  drawCompass(ctx, 1075, 435, 52, 'W');
  drawPill(ctx, 855, 440, 'ENEMY HULL 42%', PALETTE.ink, PALETTE.parchment, 22);
  // BEFORE: dashed red arc to the high miss point.
  ctx.strokeStyle = PALETTE.red;
  ctx.lineWidth = 4;
  ctx.setLineDash([10, 8]);
  ctx.beginPath();
  ctx.moveTo(MUZZLE[0], MUZZLE[1]);
  ctx.quadraticCurveTo(620, 260, BEFORE_END[0], BEFORE_END[1]);
  ctx.stroke();
  ctx.setLineDash([]);
  // Target rings at the AFTER endpoint.
  ctx.strokeStyle = PALETTE.parchment;
  ctx.lineWidth = 3;
  for (const r of [90, 62, 34]) {
    ctx.beginPath();
    ctx.arc(RING_C[0], RING_C[1], r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = PALETTE.parchment;
  ctx.beginPath(); ctx.arc(RING_C[0], RING_C[1], 7, 0, Math.PI * 2); ctx.fill();
  // AFTER: solid gold arc, bent hard, straight into the rings.
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(MUZZLE[0], MUZZLE[1]);
  ctx.quadraticCurveTo(AFTER_CTRL[0], AFTER_CTRL[1], AFTER_END[0], AFTER_END[1]);
  ctx.stroke();
  // Damage numbers.
  ctx.fillStyle = PALETTE.red;
  ctx.font = `700 36px ${FONT_DATA}`;
  ctx.fillText('−69', 140, 430);
  ctx.fillText('−29', 690, 355);
  drawPill(ctx, 470, 505, 'AFTER DUMP — HEEL 9° · ON TARGET', PALETTE.gold, PALETTE.ink, 20);
  drawPill(ctx, 690, 560, '−29 ×2', PALETTE.red, PALETTE.parchment, 22);
  // Six dumped crates, each ringed.
  for (let i = 0; i < 6; i++) drawCrate(ctx, 200 + i * 72, 570, 64);
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = `700 22px ${FONT_DATA}`;
  ctx.textAlign = 'center';
  ctx.fillText('— 6 CRATES OVERBOARD', 430, 678);
  ctx.textAlign = 'left';
  drawChart(ctx, { x: 796, y: 492, w: 460, h: 184 }, 19);
  drawPill(ctx, 1075, 692, 'STRUCK — PRIZE +1,400g', PALETTE.gold, PALETTE.ink, 22);
  drawBallast(ctx, 510, 720, 380, CANON.ballastAfter, CANON.heelAfterDump);
  drawHintFooter(ctx);
  if (typeof window !== 'undefined') {
    window.__v16 = window.__v16 || {};
    window.__v16.shot = 3;
    window.__v16.arc = { before: BEFORE_END, after: AFTER_END, ctrl: AFTER_CTRL, bend: 70 };
    window.__v16.crates = 6;
  }
}
