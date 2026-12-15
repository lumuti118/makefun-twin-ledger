// main.js — The Twin Ledger game loop: state, scoring, consequences
// (wrong stamps, hint cost, ink blots), the drying-ink timer, and
// drawing the two twin panels with their brass find-rings.

import { PLATES, MODES, plateSeconds } from './ledger.js';
import {
  VIEW_W, VIEW_H, PANEL_LEFT, PANEL_RIGHT,
  drawHeader, drawLedgerStrip, drawTitleOverlay, drawPauseOverlay,
  drawCompleteOverlay, drawTimeUpOverlay,
} from './hud.js';
import { canvasPoint, panelAt, buttonAt, differenceAt, keyAction } from './input.js';
import { stageShot } from './shots.js';
import {
  playFind, playWrong, playHint, playComplete, playTick, playClick,
  setMuted, isMuted,
} from './audio.js';
import { rect, roundRect, circle, line, text } from './paint-kit.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

const state = {
  screen: 'title',           // title | play | pause | complete | timeup
  plateIndex: 0,
  modeIndex: 0,
  found: new Set(),
  score: 0,
  streak: 0,
  bestStreak: 0,
  wrong: 0,
  wrongInRow: 0,
  hints: 0,
  plateStreakBonus: 0,
  timeBonus: 0,
  lastStars: 0,
  stars: Array(12).fill(0),
  timeLeft: Infinity,
  timeTotal: Infinity,
  hintId: null,
  hintUntil: 0,
  blotUntil: 0,
  stamps: [],                // wrong-click red X marks, fading
  popups: [],                // floating +125 / -50 score notes
  rings: [],                 // expanding brass ring on a fresh find
  shot: null,
  lastTickSecond: -1,
};

function announce(message) { statusEl.textContent = message; }
function plate() { return PLATES[state.plateIndex]; }
function mode() { return MODES[state.modeIndex]; }

export function startPlate(index) {
  state.plateIndex = ((index % PLATES.length) + PLATES.length) % PLATES.length;
  state.found = new Set();
  state.streak = 0;
  state.wrong = 0;
  state.wrongInRow = 0;
  state.hints = 0;
  state.plateStreakBonus = 0;
  state.timeBonus = 0;
  state.hintId = null;
  state.blotUntil = 0;
  state.stamps = [];
  state.popups = [];
  state.rings = [];
  state.timeTotal = plateSeconds(plate(), mode().id);
  state.timeLeft = state.timeTotal;
  state.screen = 'play';
  announce(`Plate ${state.plateIndex + 1}, ${plate().name}. ${plate().diffs.length} differences to find.`);
}

function addPopup(panel, x, y, label, colour) {
  state.popups.push({ panel, x, y, label, colour, at: performance.now() });
}

function findDifference(diff, hit) {
  state.found.add(diff.id);
  state.streak += 1;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  state.wrongInRow = 0;
  const bonus = 25 * Math.max(0, state.streak - 1);
  state.plateStreakBonus += bonus;
  const gained = 100 + bonus;
  state.score += gained;
  if (state.hintId === diff.id) state.hintId = null;
  state.rings.push({ diff, at: performance.now() });
  addPopup(hit.name, diff.x, diff.y - 34, `+${gained}`, '#1f9e6b');
  playFind(state.streak);
  const remain = plate().diffs.length - state.found.size;
  announce(`Found: ${diff.label}. ${remain} ${remain === 1 ? 'lie' : 'lies'} left.`);
  if (remain === 0) completePlate();
}

function wrongStamp(hit) {
  state.wrong += 1;
  state.wrongInRow += 1;
  state.streak = 0;
  if (mode().id !== 'zen') {
    state.score = Math.max(0, state.score - 50);
    if (Number.isFinite(state.timeLeft)) state.timeLeft = Math.max(0, state.timeLeft - 5);
    addPopup(hit.name, hit.localX, hit.localY - 30, '-50  -5s', '#e74c3c');
  } else {
    addPopup(hit.name, hit.localX, hit.localY - 30, 'not a lie', '#8a7aa8');
  }
  state.stamps.push({ panel: hit.name, x: hit.localX, y: hit.localY, at: performance.now() });
  playWrong();
  if (state.wrongInRow >= 3 && mode().id !== 'zen') {
    state.blotUntil = performance.now() + 4000;
    state.wrongInRow = 0;
    announce('Three wrong stamps in a row — ink blots the plates for 4 seconds.');
  } else {
    announce(`Wrong stamp. ${plate().diffs.length - state.found.size} lies left.`);
  }
  if (Number.isFinite(state.timeLeft) && state.timeLeft <= 0) timeUp();
}

function useHint() {
  if (state.screen !== 'play') return;
  const unfound = plate().diffs.filter((diff) => !state.found.has(diff.id));
  if (unfound.length === 0) return;
  state.hints += 1;
  state.score = Math.max(0, state.score - 150);
  const pick = unfound[Math.floor(Math.random() * unfound.length)];
  state.hintId = pick.id;
  state.hintUntil = performance.now() + 3500;
  playHint();
  announce('Hint: a ring pulses around one unfound lie. Minus 150 points.');
}

function completePlate() {
  state.timeBonus = Number.isFinite(state.timeLeft) ? Math.ceil(state.timeLeft) * 5 : 0;
  state.score += state.timeBonus;
  let stars = 3;
  if (state.hints > 0) stars = Math.min(stars, 2);
  if (state.wrong >= 3) stars -= 1;
  state.lastStars = Math.max(1, stars);
  state.stars[state.plateIndex] = Math.max(state.stars[state.plateIndex], state.lastStars);
  state.screen = 'complete';
  playComplete(state.lastStars);
  announce(`Plate complete. ${state.lastStars} stars. Score ${state.score}.`);
}

function timeUp() {
  state.screen = 'timeup';
  announce(`The ink dried with ${plate().diffs.length - state.found.size} lies left.`);
}

function cycleMode() {
  state.modeIndex = (state.modeIndex + 1) % MODES.length;
  playClick();
  startPlate(state.plateIndex);
  announce(`${mode().name} mode: ${mode().blurb}.`);
}

function drawPanel(panel, isRight, now) {
  // brass frame + paper mount
  roundRect(ctx, panel.x - 8, panel.y - 8, panel.w + 16, panel.h + 16, 14, '#c9a24a');
  roundRect(ctx, panel.x - 3, panel.y - 3, panel.w + 6, panel.h + 6, 10, '#fff6e0');
  ctx.save();
  ctx.beginPath(); ctx.roundRect(panel.x, panel.y, panel.w, panel.h, 8); ctx.clip();
  ctx.translate(panel.x, panel.y);
  const mut = isRight ? new Set(plate().diffs.map((diff) => diff.id)) : new Set();
  plate().paint(ctx, mut);
  // hint ring pulses on both twins
  if (state.hintId && now < state.hintUntil) {
    const diff = plate().diffs.find((entry) => entry.id === state.hintId);
    if (diff && !state.found.has(diff.id)) {
      const pulse = 62 + Math.sin(now / 160) * 12;
      ctx.strokeStyle = '#ffdf6b'; ctx.lineWidth = 5;
      ctx.setLineDash([12, 9]);
      ctx.beginPath(); ctx.arc(diff.x, diff.y, pulse, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = 'rgba(122,46,53,0.85)'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(diff.x, diff.y, pulse + 6, 0, Math.PI * 2); ctx.stroke();
    }
  }
  // brass rings on every find, numbered in ledger order
  const written = plate().diffs.filter((diff) => state.found.has(diff.id));
  written.forEach((diff, i) => {
    ctx.strokeStyle = '#ffd873'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(diff.x, diff.y, 27, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#7a2e35'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(diff.x, diff.y, 32, 0, Math.PI * 2); ctx.stroke();
    circle(ctx, diff.x + 24, diff.y - 24, 13, '#7a2e35');
    text(ctx, String(i + 1), diff.x + 24, diff.y - 23, 15, '#fff6e0');
  });
  // fresh-find ring expands and fades
  for (const ring of state.rings) {
    const age = (now - ring.at) / 650;
    if (age >= 1) continue;
    ctx.globalAlpha = 1 - age;
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(ring.diff.x, ring.diff.y, 30 + age * 46, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = 1;
  }
  // wrong stamps fade over 1.4 seconds
  for (const stamp of state.stamps) {
    if ((stamp.panel === 'right') !== isRight) continue;
    const age = (now - stamp.at) / 1400;
    if (age >= 1) continue;
    ctx.globalAlpha = 1 - age * 0.55;
    line(ctx, stamp.x - 17, stamp.y - 17, stamp.x + 17, stamp.y + 17, '#e74c3c', 8);
    line(ctx, stamp.x + 17, stamp.y - 17, stamp.x - 17, stamp.y + 17, '#e74c3c', 8);
    ctx.globalAlpha = 1;
  }
  // ink blot after three wrong stamps in a row
  if (now < state.blotUntil) {
    const splats = [[140, 130, 74], [330, 250, 92], [470, 120, 60], [220, 380, 66], [450, 370, 80]];
    ctx.globalAlpha = 0.82;
    for (const [x, y, r] of splats) {
      circle(ctx, x, y, r, '#241a33');
      circle(ctx, x + r * 0.7, y + r * 0.4, r * 0.45, '#241a33');
      circle(ctx, x - r * 0.6, y - r * 0.3, r * 0.35, '#241a33');
    }
    ctx.globalAlpha = 1;
    text(ctx, 'INK BLOT!', panel.w / 2, 44, 34, '#fff6e0');
  }
  ctx.restore();
  roundRect(ctx, panel.x + panel.w / 2 - 92, panel.y + 10, 184, 30, 15, 'rgba(23,16,33,0.82)');
  text(ctx, isRight ? 'THE LYING TWIN' : 'THE TRUE PLATE',
    panel.x + panel.w / 2, panel.y + 26, 16, isRight ? '#e88bb0' : '#c9b8e8');
}

function drawPopups(now) {
  for (const popup of state.popups) {
    const age = (now - popup.at) / 1200;
    if (age >= 1) continue;
    const panel = popup.panel === 'right' ? PANEL_RIGHT : PANEL_LEFT;
    ctx.globalAlpha = 1 - age;
    text(ctx, popup.label, panel.x + popup.x, panel.y + popup.y - age * 42, 27, popup.colour);
    ctx.globalAlpha = 1;
  }
}

function draw(now) {
  drawHeader(ctx, state);
  drawPanel(PANEL_LEFT, false, now);
  drawPanel(PANEL_RIGHT, true, now);
  drawPopups(now);
  drawLedgerStrip(ctx, state);
  if (state.screen === 'title') drawTitleOverlay(ctx, state);
  if (state.screen === 'pause') drawPauseOverlay(ctx);
  if (state.screen === 'complete') drawCompleteOverlay(ctx, state);
  if (state.screen === 'timeup') drawTimeUpOverlay(ctx, state);
}

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state.screen === 'play' && Number.isFinite(state.timeLeft) && !state.shot) {
    state.timeLeft -= dt;
    const second = Math.ceil(state.timeLeft);
    if (second <= 10 && second >= 1 && second !== state.lastTickSecond) {
      state.lastTickSecond = second;
      playTick();
    }
    if (state.timeLeft <= 0) { state.timeLeft = 0; timeUp(); }
  }
  draw(now);
  requestAnimationFrame(frame);
}

function advance() {
  if (state.screen === 'title' || state.screen === 'pause') {
    state.screen = 'play'; playClick();
  } else if (state.screen === 'complete') {
    startPlate(state.plateIndex + 1); playClick();
  } else if (state.screen === 'timeup') {
    startPlate(state.plateIndex);
  }
}

canvas.addEventListener('pointerdown', (event) => {
  const point = canvasPoint(canvas, event);
  const button = buttonAt(point);
  if (button && state.screen !== 'title') {
    if (button.id === 'hint') useHint();
    if (button.id === 'pause') {
      state.screen = state.screen === 'pause' ? 'play' : 'pause';
      playClick();
    }
    if (button.id === 'mode') cycleMode();
    return;
  }
  if (state.screen !== 'play') { advance(); return; }
  const hit = panelAt(point);
  if (!hit) return;
  const diff = differenceAt(plate(), state.found, hit.localX, hit.localY);
  if (diff) findDifference(diff, hit);
  else wrongStamp(hit);
});

window.addEventListener('keydown', (event) => {
  const action = keyAction(event);
  if (!action) return;
  if (action === 'advance') { event.preventDefault(); advance(); }
  if (action === 'hint') useHint();
  if (action === 'pause' && (state.screen === 'play' || state.screen === 'pause')) {
    state.screen = state.screen === 'pause' ? 'play' : 'pause';
  }
  if (action === 'restart') startPlate(state.plateIndex);
  if (action === 'mode') cycleMode();
  if (action === 'sound') { setMuted(!isMuted()); announce(isMuted() ? 'Sound off.' : 'Sound on.'); }
  if (action === 'next-plate') startPlate(state.plateIndex + 1);
  if (action === 'prev-plate') startPlate(state.plateIndex - 1);
});

// boot: a staged screenshot state, or the title over Plate 1
const params = new URLSearchParams(window.location.search);
startPlate(0);
state.screen = 'title';
const shotName = params.get('shot');
if (shotName) stageShot(state, shotName, startPlate);

window.__twinLedger = {
  state: () => ({
    screen: state.screen,
    plate: state.plateIndex + 1,
    plateName: plate().name,
    found: state.found.size,
    total: plate().diffs.length,
    remain: plate().diffs.length - state.found.size,
    score: state.score,
    streak: state.streak,
    wrong: state.wrong,
    hints: state.hints,
    mode: mode().name,
    timeLeft: Number.isFinite(state.timeLeft) ? Math.round(state.timeLeft) : null,
  }),
  diffs: () => plate().diffs.map((diff) => ({ ...diff, found: state.found.has(diff.id) })),
  startPlate,
};
window.__shotReady = true;
requestAnimationFrame(frame);
