// TIDEWRAKE v16 — identity EMBERLANTERN: a salt-chart at dusk.
// One look across all four shots: ember sky, deep teal sea, gold ink,
// parchment panels, green-black ink. Boldness lives in one place only:
// the ember sky band + the gold arc. Everything else stays quiet.
export const IDENTITY = 'EMBERLANTERN';
export const SHIP_NAME = 'BRINE MERIDIAN';
export const FOOTER_TEXT = 'CHART OF THE SIX PORTS — EMBERLANTERN';
export const HINT_TEXT = 'WASD HELM · SPACE FIRE · C DUMP';

export const PALETTE = {
  sea: '#0E4A52',       // deep teal water
  seaDeep: '#0A3940',   // darker water, lower half
  seaLine: '#1B6B74',   // chart grid on water
  sky: '#B4552D',       // burnt ember dusk
  skyLow: '#C96A35',    // ember glow at the horizon
  sun: '#F2C063',       // low sun disc
  sunCore: '#F7D891',   // sun heart
  gold: '#E8A93D',      // prize gold, arcs, accents
  goldDeep: '#B97F22',  // dark gold for text on parchment
  parchment: '#F2E3C2', // panel paper
  cream: '#F6EBCF',     // lighter panel paper
  ink: '#1E2A26',       // green-black ink (not pure black)
  inkSoft: '#3D4A44',   // secondary ink
  red: '#C0392B',       // damage / enemy red
  redDeep: '#8E2A1F',   // dark red banner
  sail: '#EFCB7E',      // canvas sails
  hull: '#4A2E1B',      // ship hull brown
  chartBg: '#123A42',   // dark chart panel
  chartLine: '#E8A93D', // route line on chart
};

// Type: Palatino serif carries the headlines (a chart-ledger voice);
// Trebuchet sans carries every data label (legible small, new for v16).
export const FONT_HEAD = '"Palatino Linotype", Palatino, Georgia, serif';
export const FONT_DATA = '"Trebuchet MS", Verdana, sans-serif';
export const FONT_BADGE = '"Trebuchet MS", Verdana, sans-serif';

// Canvas is drawn at a fixed 1280x800 and scaled to fit the window.
export const W = 1280;
export const H = 800;
export const SKY_H = 108;
export const HINT_Y = 712;   // baseline of the hint line
export const FOOTER_Y = 736; // top of the footer pill
export const FOOTER_H = 40;
