// TIDEWRAKE v16 — canon numbers. Every figure below is fixed by the
// brief and must match across all four shots. No gain-total figure anywhere.
export const CANON = {
  goldStart: 1240,
  goldAfterPort: 1060,   // 1240 - 180 cacao
  goldAfterPrize: 2460,  // 1060 + 1400 prize
  goldFinal: 2860,       // 2460 + 640 cargo - 240 wages
  cacaoCost: 180,
  prize: 1400,           // 100 hull x 14g
  cargoSold: 640,        // 18 crates x 35g + 2 x 5g
  wages: 240,            // 24 hands x 10g
  cratesSold: 18,
  cratesDumped: 6,
  cacaoStart: 12,
  cacaoBought: 24,
  cacaoAfterDump: 18,
  powderStart: 8,
  powderAfter: 6,
  crew: 24,
  hullStart: 100,
  hullAfter: 31,
  hullLost: 69,
  volleyLost: 29,
  heelStart: 14,
  heelLoaded: 20,
  heelAfterDump: 9,
  speedStart: 9.2,
  speedLoaded: 7.8,
  speedAfter: 8.4,
  windStart: 'NW 14',
  windAfter: 'W 18',
  reloadStart: 3.6,
  reloadPowder: 1.6,
  reloadCrew: 2.6,
  reloadBattle: 4.1,
  ballastStart: 44,
  ballastAfter: 60,
  ballastCap: 120,
  portsStart: '1/6',
  portsAfter: '2/6',
  killsStart: 0,
  killsAfter: 1,
  enemyStartNm: 2.1,
  enemyPortNm: 4.5,
  enemyHull: 42,
};

// The six ports, in chart order. Route: top row left to right, then
// the bottom row left to right (Copperlaw is where the run begins).
export const PORTS = ['MARROW', 'GULLREST', 'SALTPIRE', 'COPPERLAW', 'WRECKBELL', 'BLACKTIDE'];

export const TALLY_ROWS = [
  { label: 'START GOLD', value: '1,240' },
  { label: 'PORT: CACAO', value: '−180' },
  { label: 'PRIZE', value: '+1,400' },
  { label: 'CARGO SOLD 18 crates', value: '+640' },
  { label: 'CREW WAGES 24 hands', value: '−240' },
];

export const NEXT_VOYAGES = [
  '1 · SAIL NORTH — ICE & IVORY',
  '2 · SAIL EAST — SPICE & STORM',
  '3 · SAIL SOUTH — WRECK & GOLD',
];

export const HEEL_POINTS = [14, 20, 9];
export const WIND_POINTS = [14, 14, 18];
export const SUMMARY_LINE = 'HULL 31% · HEEL 20° → 9° · WIND NW 14 → W 18';
