// TIDEWRAKE v16 — shot 2, the decision: PICK 1 OF 3 at Copperlaw
// Reach. The ship sits clear of the ballast gauge (gap >= 10px);
// the picked card is cacao, the choice the whole run turns on.
import { PALETTE, FONT_HEAD, FONT_DATA, W } from './tokens.js';
import { CANON } from './canon.js';
import { drawSky, drawSea, drawIsland } from './sea.js';
import { drawBrig, drawShipName } from './ship.js';
import { panel, drawBallast, drawPill, drawHintFooter, roundRect } from './hud.js';

const CARDS = [
  { key: '1', name: 'CACAO', gain: '+12 crates', cost: '−180g', picked: true,
    lines: ['HEEL 14° → 20°', 'SPEED 9.2 → 7.8 kn', 'GOLD → 1,060'] },
  { key: '2', name: 'POWDER', gain: '+8 kegs', cost: '−140g', picked: false,
    lines: ['RELOAD 3.6s → 1.6s', 'HEEL 14° → 17°', 'AMMO FOR 8 VOLLEYS'] },
  { key: '3', name: 'CREW', gain: '+6 hands', cost: '−200g', picked: false,
    lines: ['RELOAD 3.6s → 2.6s', 'SPEED 9.2 → 9.8 kn', 'WAGES +60g A VOYAGE'] },
];
const CARD_X = [130, 510, 890];
const CARD_Y = 165;
const CARD_W = 260;
const CARD_H = 350;

function drawCard(ctx, card, x, selected) {
  panel(ctx, x, CARD_Y, CARD_W, CARD_H);
  if (card.picked) {
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 5;
    roundRect(ctx, x, CARD_Y, CARD_W, CARD_H, 12);
    ctx.stroke();
  }
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'center';
  ctx.font = `700 36px ${FONT_HEAD}`;
  ctx.fillText(card.name, x + CARD_W / 2, CARD_Y + 72);
  ctx.fillStyle = PALETTE.red;
  ctx.font = `700 28px ${FONT_DATA}`;
  ctx.fillText(card.gain, x + CARD_W / 2, CARD_Y + 118);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `700 32px ${FONT_DATA}`;
  ctx.fillText(card.cost, x + CARD_W / 2, CARD_Y + 162);
  ctx.strokeStyle = PALETTE.goldDeep;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x + 30, CARD_Y + 188); ctx.lineTo(x + CARD_W - 30, CARD_Y + 188); ctx.stroke();
  ctx.font = `700 21px ${FONT_DATA}`;
  card.lines.forEach((line, i) => ctx.fillText(line, x + CARD_W / 2, CARD_Y + 228 + i * 36));
  ctx.font = `italic 700 18px ${FONT_DATA}`;
  ctx.fillText(`Press ${card.key} · ENTER to buy`, x + CARD_W / 2, CARD_Y + 332);
  ctx.textAlign = 'left';
  if (card.picked) {
    ctx.fillStyle = PALETTE.gold;
    roundRect(ctx, x + 78, CARD_Y - 20, 104, 36, 18);
    ctx.fill();
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `700 20px ${FONT_DATA}`;
    ctx.textAlign = 'center';
    ctx.fillText('✓ PICKED', x + CARD_W / 2, CARD_Y + 6);
    ctx.textAlign = 'left';
  }
}

export function paintShot2(ctx, selected = 1) {
  drawSky(ctx, 150, 54);
  drawSea(ctx);
  ctx.fillStyle = PALETTE.parchment;
  ctx.textAlign = 'center';
  ctx.font = `700 54px ${FONT_HEAD}`;
  ctx.fillText('COPPERLAW REACH', W / 2, 62);
  ctx.fillStyle = PALETTE.gold;
  ctx.font = `italic 700 24px ${FONT_DATA}`;
  ctx.fillText('Cheap cacao here — load deep, sell far.', W / 2, 100);
  ctx.font = `700 30px ${FONT_DATA}`;
  ctx.fillText('PICK 1 OF 3 — GOLD 1,240', W / 2, 140);
  ctx.textAlign = 'left';
  drawPill(ctx, 985, 114, 'ENEMY 4.5 nm', PALETTE.ink, PALETTE.parchment, 22);
  CARDS.forEach((c, i) => drawCard(ctx, c, CARD_X[i], selected));
  // Hold panel: what the pick does to the ship, in one line each.
  panel(ctx, 330, 545, 640, 72);
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'center';
  ctx.font = `700 28px ${FONT_DATA}`;
  ctx.fillText('HEEL 14° → 20°', 650, 576);
  ctx.font = `700 20px ${FONT_DATA}`;
  ctx.fillText('HOLD NOW — CACAO 12 · POWDER 8 · CREW 24', 650, 604);
  ctx.textAlign = 'left';
  // Ship, kept well left of the ballast gauge.
  drawBrig(ctx, 40, 525, 210, 130, CANON.heelStart);
  drawShipName(ctx, 145, 678);
  drawIsland(ctx, 1120, 580, 130, 'SALTPIRE');
  drawBallast(ctx, 330, 640, 640, CANON.ballastStart, CANON.heelStart);
  drawPill(ctx, 650, 706, 'SAIL ON', PALETTE.gold, PALETTE.ink, 24);
  drawHintFooter(ctx);
  if (typeof window !== 'undefined') {
    window.__v16 = window.__v16 || {};
    window.__v16.shot = 2;
    // Ship hull right edge 250, ballast left edge 330.
    window.__v16.shipBallastGap = 330 - 250;
    window.__v16.shipBox = { x: 40, y: 525, w: 210, h: 130 };
  }
}
