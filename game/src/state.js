// TIDEWRAKE v16 — play state. Four states, one run, canon numbers
// all the way through. Keys: WASD helm, SPACE fire, C dump, 1/2/3
// pick a card, ENTER buy / sail on, R restart from the tally.
import { CANON } from './canon.js';

export const STATES = ['sail', 'port', 'battle', 'tally'];

export function freshRun() {
  return {
    state: 'sail',
    gold: CANON.goldStart,
    hull: CANON.hullStart,
    heel: CANON.heelStart,
    speed: CANON.speedStart,
    wind: CANON.windStart,
    reload: CANON.reloadStart,
    cacao: CANON.cacaoStart,
    powder: CANON.powderStart,
    crew: CANON.crew,
    ballast: CANON.ballastStart,
    ports: 1,
    kills: CANON.killsStart,
    picked: 1,
    fired: false,
    dumped: false,
    struck: false,
    log: ['Weigh anchor at Marrow Cay.'],
  };
}

// One key press. Returns true when the state changed.
export function pressKey(run, key) {
  const k = key.toLowerCase();
  if (run.state === 'sail') {
    if (k === ' ' || k === 'spacebar') { run.fired = true; run.log.push('Volley fired — the arc bends wide. Heel 14°.'); return true; }
    if (k === 'd' || k === 'enter') { run.state = 'port'; run.log.push('Made Copperlaw Reach.'); return true; }
    return false;
  }
  if (run.state === 'port') {
    if (k === '1' || k === '2' || k === '3') { run.picked = Number(k); return true; }
    if (k === 'enter') {
      if (run.gold === CANON.goldStart && run.picked === 1) {
        run.gold = CANON.goldAfterPort;
        run.cacao = CANON.cacaoBought;
        run.heel = CANON.heelLoaded;
        run.speed = CANON.speedLoaded;
        run.ballast = CANON.ballastStart;
        run.log.push('Bought 12 crates of cacao for 180g. Heel 14° → 20°.');
      }
      run.state = 'battle';
      run.log.push('Crimson Sloop closing — 4.5 nm and gaining.');
      return true;
    }
    return false;
  }
  if (run.state === 'battle') {
    if (k === 'c' && !run.dumped) {
      run.dumped = true;
      run.cacao = CANON.cacaoAfterDump;
      run.heel = CANON.heelAfterDump;
      run.speed = CANON.speedAfter;
      run.ballast = CANON.ballastAfter;
      run.reload = CANON.reloadBattle;
      run.log.push('Dumped 6 crates. Heel 20° → 9°. Guns level.');
      return true;
    }
    if ((k === ' ' || k === 'spacebar') && run.dumped && !run.struck) {
      run.struck = true;
      run.hull = CANON.hullAfter;
      run.gold = CANON.goldAfterPrize;
      run.kills = CANON.killsAfter;
      run.ports = 2;
      run.wind = CANON.windAfter;
      run.log.push('Struck! Prize +1,400g. Hull 31%.');
      return true;
    }
    if (k === 'enter' && run.struck) { run.state = 'tally'; run.gold = CANON.goldFinal; run.log.push('Sold 18 crates, paid 24 hands. Gold 2,860.'); return true; }
    return false;
  }
  if (run.state === 'tally') {
    if (k === 'r') { const next = freshRun(); Object.assign(run, next); return true; }
    return false;
  }
  return false;
}

export function shotOf(run) {
  return { sail: 1, port: 2, battle: 3, tally: 4 }[run.state];
}

export function describeRun(run) {
  return [
    `state=${run.state}`,
    `gold=${run.gold}`,
    `hull=${run.hull}%`,
    `heel=${run.heel}°`,
    `speed=${run.speed} kn`,
    `wind=${run.wind}`,
    `cacao=${run.cacao}`,
    `powder=${run.powder}`,
    `crew=${run.crew}`,
    `ballast=${run.ballast}t/120t`,
    `ports=${run.ports}/6`,
    `kills=${run.kills}`,
    `picked=${run.picked}`,
    `fired=${run.fired}`,
    `dumped=${run.dumped}`,
    `struck=${run.struck}`,
  ].join(' | ');
}
