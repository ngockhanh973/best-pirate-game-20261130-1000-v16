// TIDEWRAKE v16 — boot: fixed 1280x800 canvas, letterboxed to the
// window, one render per animation frame. ?shot=1..4 (or gameplay /
// decision / battle / debrief) renders that scene for screenshots;
// with no ?shot the game plays live from the sail state.
import { W, H } from './tokens.js';
import { paintShot1 } from './scene1.js';
import { paintShot2 } from './scene2.js';
import { paintShot3 } from './scene3.js';
import { paintShot4 } from './scene4.js';
import { freshRun, pressKey, shotOf, describeRun } from './state.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');

const run = freshRun();
let forcedShot = 0;

function readShotParam() {
  const q = new URLSearchParams(location.search).get('shot') || '';
  const named = { gameplay: 1, decision: 2, battle: 3, debrief: 4, start: 1, play: 2, end: 4 };
  if (named[q]) return named[q];
  const n = Number(q);
  return n >= 1 && n <= 4 ? n : 0;
}

function paint() {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const shot = forcedShot || shotOf(run);
  if (shot === 1) paintShot1(ctx);
  else if (shot === 2) paintShot2(ctx, run.picked);
  else if (shot === 3) paintShot3(ctx);
  else paintShot4(ctx);
  status.textContent = `TIDEWRAKE — ${describeRun(run)}`;
}

function fit() {
  const scale = Math.min(innerWidth / W, innerHeight / H);
  canvas.width = W;
  canvas.height = H;
  canvas.style.width = `${Math.floor(W * scale)}px`;
  canvas.style.height = `${Math.floor(H * scale)}px`;
}

function frame() {
  fit();
  paint();
  requestAnimationFrame(frame);
}

addEventListener('keydown', (e) => {
  if ([' ', 'ArrowUp', 'ArrowDown'].includes(e.key)) e.preventDefault();
  pressKey(run, e.key === ' ' ? ' ' : e.key);
  paint();
});

// Test hooks (develop-web-game): text state + deterministic stepping.
window.render_game_to_text = () => describeRun(run);
window.advanceTime = (ms) => { void ms; paint(); };
window.__tidewrake = { run, pressKey, describeRun };

forcedShot = readShotParam();
fit();
paint();
requestAnimationFrame(frame);
