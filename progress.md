# TIDEWRAKE v16 — progress.md

Original prompt: build v16 of the make.fun pirate game (best-pirate-game-20261130-1000),
fixing v15's chart-label pile-up (the reason v15 lost 0.25 to v9), restoring the ship
name BRINE MERIDIAN, un-overlapping shot 2's ship/ballast, restoring "· HEEL 14°/9°"
on the ballast gauge, and keeping everything v15 already passed. New code only —
no prior-version code was read (only its 4 screenshot JPGs + the brief).
Repo: ngockhanh973/best-pirate-game-20261130-1000-v16. Anchor: makefun anchor
a127aee68f439f175273eee32e4e848856957e6a round 34415818 (root commit = freshness.json only).

## §2b evidence
1. **frontend-design — identity + tokens (before code):** identity EMBERLANTERN
   ("salt-chart dusk": ember sky, deep teal sea, gold ink, parchment panels,
   green-black ink). Tokens in game/src/tokens.js: sea #0E4A52, sky #B4552D/#C96A35,
   gold #E8A93D, parchment #F2E3C2, ink #1E2A26, red #C0392B. Type: Palatino serif
   headlines + Trebuchet sans data (both NEW vs v15). Layout: ember sky band (108px),
   teal charted sea, parchment panels top-left/top-right, chart bottom-right,
   footer pill bottom-left. Boldness in ONE place only: ember sky + gold arc.
   Anti-default review: dropped the "A · B · C" meta-string tell from the crew
   line (now comma-joined ledger style); no eyebrow caps, no #0B0B0B, no monospace
   data labels, no "→" links.
2. **ui-ux-pro-max — palette/font NEW each version:** ran
   `python3 ~/workspace/custom-skills/ui-ux-pro-max/scripts/search.py "pirate game
   nautical adventure" --design-system -p "TIDEWRAKE"` → recommended Retro-Futurism
   (neon/CRT/synthwave, Inter). REJECTED with reason: neon/CRT breaks the brief's
   pinned "salt-chart dusk" canon identity and the v9/v15 visual continuity the
   judge rewards; used the dusk system above instead (palette + fonts in §2b.1).
3. **senior-frontend — 375px first + real browser:** design is a fixed 1280x800
   canvas letterboxed to fit (no horizontal scroll by construction). Ran the real
   checker: `node check_ui.mjs http://127.0.0.1:8125/?shot=1 --out v16-tools/.ui-check
   --widths 375,1280` → 375px: consoleErrors [], overflowPx 0; 1280px: consoleErrors [],
   overflowPx 0. Only note: "0 h1 elements" — expected, content is canvas-drawn
   (page carries aria-label + live status instead). Screenshots viewed, not just
   listed. (Probe fallback also run: playwright-core + cached chromium 1255, no download.)
4. **subagent-driven-development — spec-compliance review before proxy:** this build
   IS the spec review of the brief, line by line — see measure.py (a)–(n), 41/41 PASS.
   No proxy judging in this task (per brief: build only, no GLM).
5. **show-me — marks:** crops/chart-marks-1/3/4.png number the 6 chart label boxes
   1–6 in red on the real renders (all separated — the v15 defect is gone);
   crops/w300-*.png are the 300px judging-size views; crops/chart-1/3/4.png,
   tally-bottom.png, badge-300.png are the raw crops. Issues found by looking and
   fixed in this session: ballast "37%"/"50%" overlapping HEEL text; hull bar
   covering "100%"; shot-2 ship name over the hint line; shot-3 "−29 ×2" pill
   hidden behind the chart; shot-3 "CRIMSON SLOOP" behind the compass; shot-3
   "COPPERLAW REACH" clipped by crate 1; banner covering panel text (fixed by
   moving the banner between the panels).
6. **canvas-design — 1 identity across 4 shots:** EMBERLANTERN look (ember sky,
   teal sea, parchment, gold) is identical in shots 1–4; same footer pill, hint
   line, chart style, ship, compass and ballast gauge throughout. Final refine
   pass only tightened existing elements (no new elements added).

## Fixes measured (measure.py 41/41 PASS, v16-tools/measure.json)
- (a) Chart: 6 labels, pairGap shot1=16 / shot3=16 / shot4=47 (≥8), edgeGap 14/13/15 (≥6).
- (b) Panel title + ship name "BRINE MERIDIAN" shots 1/3 (panel + under hull).
- (c) Shot 2 ship–ballast gap 80px (≥10); ship name readable.
- (d) Ballast "BALLAST 44t / 120t · HEEL 14°" (shots 1/2), "BALLAST 60t / 120t · HEEL 9°" (shot 3).
- (e) No "PROFIT" string in game/ (grep clean); summary "HULL 31% · HEEL 20° → 9° · WIND NW 14 → W 18".
- (f) Compass shot 3 = W, shot 1 = NW.
- (g) 15 files, each ≤200 lines (max 143); index.html 16 lines.
- (h) Badge "★ NEW BEST" 232×52px, bold sans 900.
- (i) Footer hint→pill gap 18px (≥10).
- (j) Canon: 1240−180+1400+640−240=2860; prize 100×14=1400; cargo 18×35+2×5=640; wages 24×10=240.
- (k) 6 crates, each ringed, shot 3. (l) Tally bottom padding 28px (≥20).
- (m) AFTER arc bend 70px (≥60), endpoints BEFORE (800,255) / AFTER (880,320).
- (n) 4 screenshots 1280×800, each ≤256 KiB; 0 console errors; 375px overflow 0.

## Live play (real keys, shoot.mjs / play-log.txt)
start sail gold=1240 hull=100% heel=14° → SPACE fired → D port → 1 pick cacao →
ENTER buy+sail gold=1060 heel=20° speed=7.8 cacao=24 → C dump heel=9° speed=8.4
cacao=18 ballast=60t → SPACE fire gold=2460 hull=31% kills=1 ports=2/6 wind=W 18 →
ENTER tally gold=2860 → R restart to sail, all canon values restored.

## Skills applied (SKILL.md read)
develop-web-game (window.render_game_to_text + advanceTime + Playwright loop),
frontend-design (§2b.1), ui-ux-pro-max (§2b.2), senior-frontend (§2b.3),
show-me (§2b.5), canvas-design (§2b.6), subagent-driven-development (§2b.4),
makefun_judge_verification (judge deductions from v15 verified against crops
before acting: chart overlap TRUE, tally-cut claim FALSE, arc-straight subjective).

## Files
- game/src/tokens.js, canon.js, chart.js, sea.js, ship.js, hud.js (shared)
- game/src/scene1..4.js (one shot each), state.js, boot.js; game/index.html (16 lines)
- main.ts (37 lines, written in 2 messages), serve.ts, shots.json, vendor/makefun-game.ts (kit copy, unmodified)
- screenshots/ 1-gameplay.jpg, 2-decision.jpg, 3-battle.jpg, 4-debrief.jpg (real renders)
- Tooling: ~/workspace/makefun/best-pirate-game-20261130-1000-work/v16-tools/ (shoot.mjs, measure.mjs, measure.py, play-log.txt, measure.json, crops/, .ui-check/)

## TODO / for coordinator
- No submit in this task (per brief). Pre-submit-check to run before reporting done.
- Feed re-scan + GLM judging are the coordinator's next steps, not this build's.
