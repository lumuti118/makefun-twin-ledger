// hud.js — everything around the twin pictures: the header with the
// big REMAINING counter, score, streak and drying-ink timer; the
// ledger strip that names every find; and the title / pause /
// plate-complete overlays. Panels themselves live in main.js.

import { rect, roundRect, circle, line, text, star } from './paint-kit.js';
import { PLATES, TOTAL_DIFFS, MODES } from './ledger.js';

export const VIEW_W = 1280;
export const VIEW_H = 720;
export const PANEL_LEFT = { x: 36, y: 148, w: 580, h: 460 };
export const PANEL_RIGHT = { x: 664, y: 148, w: 580, h: 460 };

export const BUTTONS = [
  { id: 'hint', x: 884, y: 640, w: 118, h: 44, label: 'HINT  -150' },
  { id: 'pause', x: 1012, y: 640, w: 92, h: 44, label: 'PAUSE' },
  { id: 'mode', x: 1114, y: 640, w: 118, h: 44, label: 'MODE' },
];

export function formatClock(seconds) {
  if (!Number.isFinite(seconds)) return '--:--';
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function drawBackdrop(c) {
  const g = c.createLinearGradient(0, 0, 0, VIEW_H);
  g.addColorStop(0, '#241a33'); g.addColorStop(1, '#171021');
  c.fillStyle = g; c.fillRect(0, 0, VIEW_W, VIEW_H);
  for (let i = 0; i < 60; i++) {
    circle(c, (i * 211) % VIEW_W, (i * 97) % VIEW_H, 1.6, 'rgba(255,233,168,0.16)');
  }
}

export function drawHeader(c, s) {
  drawBackdrop(c);
  const plate = PLATES[s.plateIndex];
  text(c, 'THE TWIN LEDGER', 40, 34, 25, '#f2c14e', 'left');
  text(c, `Plate ${s.plateIndex + 1} of 12 — ${plate.name}`, 40, 72, 34, '#fff6e0', 'left');
  text(c, plate.place, 40, 106, 19, '#c9b8e8', 'left', 'normal');
  // plate progress dots
  for (let i = 0; i < 12; i++) {
    const x = 44 + i * 26;
    circle(c, x, 132, 8, i === s.plateIndex ? '#f2c14e' : (s.stars[i] ? '#37b67a' : '#4a3a5e'));
    if (i === s.plateIndex) text(c, String(i + 1), x, 133, 11, '#241a33');
  }
  // the counter the whole game hangs on
  const remain = plate.diffs.length - s.found.size;
  circle(c, 640, 66, 54, '#fff6e0');
  c.strokeStyle = '#f2c14e'; c.lineWidth = 6;
  c.beginPath(); c.arc(640, 66, 54, 0, Math.PI * 2); c.stroke();
  text(c, String(remain), 640, 58, 52, remain === 0 ? '#1f9e6b' : '#7a2e35');
  text(c, remain === 1 ? 'LIE LEFT' : 'LIES LEFT', 640, 94, 15, '#7a2e35');
  text(c, `found ${s.found.size} of ${plate.diffs.length}`, 640, 134, 18, '#c9b8e8', 'center', 'normal');
  // score / streak / mode
  text(c, `SCORE ${s.score.toLocaleString('en-US')}`, 1240, 36, 27, '#fff6e0', 'right');
  const streakLabel = s.streak >= 2 ? `STREAK x${s.streak}  +${25 * s.streak} a find` : 'streak —';
  text(c, streakLabel, 1240, 68, 20, s.streak >= 2 ? '#ffb85c' : '#8a7aa8', 'right');
  const mode = MODES[s.modeIndex];
  text(c, `${mode.name} MODE`, 1240, 98, 19, '#37b6a2', 'right');
  // drying-ink timer bar
  const frac = Number.isFinite(s.timeLeft) && s.timeTotal > 0
    ? Math.max(0, Math.min(1, s.timeLeft / s.timeTotal)) : 1;
  roundRect(c, 884, 116, 356, 16, 8, '#3a2a4e');
  const urgent = Number.isFinite(s.timeLeft) && s.timeLeft <= 15 && s.screen === 'play';
  roundRect(c, 884, 116, Math.max(16, 356 * frac), 16, 8, urgent ? '#e74c3c' : '#f2c14e');
  text(c, formatClock(s.timeLeft), 1062, 124, 15, '#241a33');
}

export function drawLedgerStrip(c, s) {
  const plate = PLATES[s.plateIndex];
  roundRect(c, 36, 620, 824, 84, 12, '#fff6e0');
  c.strokeStyle = '#c9a24a'; c.lineWidth = 3;
  c.beginPath(); c.roundRect(36, 620, 824, 84, 12); c.stroke();
  line(c, 76, 620, 76, 704, '#e88bb0', 3);
  text(c, 'LEDGER', 56, 644, 11, '#7a2e35');
  text(c, `${s.found.size}/${plate.diffs.length}`, 56, 674, 21, '#241a33');
  const written = plate.diffs.filter((diff) => s.found.has(diff.id));
  if (written.length === 0) {
    text(c, 'Nothing written yet — click where the twins disagree.', 96, 650, 20, '#5a4a6e', 'left', 'normal');
    text(c, 'Wrong stamps cost 50 points and 5 seconds. A hint costs 150.', 96, 680, 18, '#8a7aa8', 'left', 'normal');
  } else {
    written.slice(-3).forEach((diff, i) => {
      const n = written.length - Math.min(3, written.length) + i + 1;
      text(c, `${n}. ${diff.label}`, 96, 642 + i * 24, 20, i === Math.min(3, written.length) - 1 ? '#7a2e35' : '#5a4a6e', 'left', 'normal');
    });
  }
  for (const b of BUTTONS) {
    const label = b.id === 'mode' ? `MODE: ${MODES[s.modeIndex].name}`
      : b.id === 'pause' && s.screen === 'pause' ? 'RESUME' : b.label;
    roundRect(c, b.x, b.y, b.w, b.h, 12, b.id === 'hint' ? '#7a2e35' : '#3a2a4e');
    c.strokeStyle = '#f2c14e'; c.lineWidth = 2.4;
    c.beginPath(); c.roundRect(b.x, b.y, b.w, b.h, 12); c.stroke();
    text(c, label, b.x + b.w / 2, b.y + b.h / 2 + 1, label.length > 10 ? 15 : 18, '#fff6e0');
  }
  text(c, 'H hint · P pause · R restart · ←/→ plate · S sound', 1058, 700, 16, '#8a7aa8');
}

function overlayPanel(c, w, h, dim = 0.72) {
  c.fillStyle = `rgba(18,10,28,${dim})`; c.fillRect(0, 0, VIEW_W, VIEW_H);
  const x = (VIEW_W - w) / 2, y = (VIEW_H - h) / 2;
  roundRect(c, x, y, w, h, 20, '#fff6e0');
  c.strokeStyle = '#c9a24a'; c.lineWidth = 5;
  c.beginPath(); c.roundRect(x, y, w, h, 20); c.stroke();
  return { x, y };
}

export function drawTitleOverlay(c, s) {
  const { x, y } = overlayPanel(c, 760, 520);
  text(c, 'THE TWIN LEDGER', 640, y + 64, 52, '#7a2e35');
  text(c, 'Vesper & Vale print every picture twice. One twin always lies.', 640, y + 112, 21, '#5a4a6e', 'center', 'normal');
  text(c, `12 plates · ${TOTAL_DIFFS} differences · 3 modes · 1 lying picture`, 640, y + 150, 24, '#241a33');
  const lines = [
    'Click either picture where the twins disagree.',
    'Every find is ringed in brass and written into the ledger.',
    'Wrong stamp: -50 points, -5 seconds, streak broken.',
    'Hint: -150 points, and the plate caps at 2 stars.',
    'Three wrong stamps in a row blot the plate with ink.',
  ];
  lines.forEach((str, i) => text(c, str, 640, y + 196 + i * 32, 20, '#5a4a6e', 'center', 'normal'));
  MODES.forEach((mode, i) => {
    const bx = x + 70 + i * 214;
    roundRect(c, bx, y + 372, 196, 62, 14, i === s.modeIndex ? '#7a2e35' : '#e8dcc4');
    text(c, mode.name, bx + 98, y + 394, 23, i === s.modeIndex ? '#fff6e0' : '#5a4a6e');
    text(c, mode.id === 'story' ? 'beat the timer' : mode.id === 'zen' ? 'no timer' : '60s a plate',
      bx + 98, y + 418, 16, i === s.modeIndex ? '#ffe9a8' : '#8a7aa8', 'center', 'normal');
  });
  text(c, 'Click a mode, then press SPACE — or just click to start spotting', 640, y + 478, 20, '#7a2e35');
}

export function drawPauseOverlay(c) {
  const { y } = overlayPanel(c, 520, 300);
  text(c, 'INK HELD', 640, y + 84, 46, '#7a2e35');
  text(c, 'The plates wait. The timer does not run.', 640, y + 140, 21, '#5a4a6e', 'center', 'normal');
  text(c, 'Press P or SPACE to keep spotting', 640, y + 206, 22, '#241a33');
}

export function drawCompleteOverlay(c, s) {
  const plate = PLATES[s.plateIndex];
  const last = s.plateIndex === PLATES.length - 1;
  const { y } = overlayPanel(c, 600, 440, 0.5);
  text(c, last ? 'THE LEDGER IS FULL' : `PLATE ${s.plateIndex + 1} COMPLETE`, 640, y + 62, 40, '#7a2e35');
  text(c, `${plate.name} — all ${plate.diffs.length} lies written down`, 640, y + 106, 22, '#5a4a6e', 'center', 'normal');
  for (let i = 0; i < 3; i++) {
    star(c, 572 + i * 68, y + 162, 30, i < s.lastStars ? '#f2c14e' : '#d8cbb0');
  }
  const rows = [
    `Finds ${plate.diffs.length} × 100`, `Streak bonuses +${s.plateStreakBonus}`,
    `Wrong stamps ${s.wrong} × -50`, `Hints ${s.hints} × -150`,
    `Time bonus +${s.timeBonus}`, `Campaign score ${s.score.toLocaleString('en-US')}`,
  ];
  rows.forEach((str, i) => {
    text(c, str, 640, y + 222 + i * 30, 20, i === rows.length - 1 ? '#7a2e35' : '#5a4a6e', 'center', 'normal');
  });
  text(c, last ? 'SPACE — back to Plate 1, the twins reprint' : 'SPACE — next plate', 640, y + 410, 22, '#241a33');
}

export function drawTimeUpOverlay(c, s) {
  const plate = PLATES[s.plateIndex];
  const remain = plate.diffs.length - s.found.size;
  const { y } = overlayPanel(c, 620, 360);
  text(c, 'THE INK DRIED', 640, y + 76, 46, '#7a2e35');
  text(c, `${remain} ${remain === 1 ? 'lie' : 'lies'} on ${plate.name} stayed unwritten.`, 640, y + 132, 22, '#5a4a6e', 'center', 'normal');
  text(c, `Found ${s.found.size} of ${plate.diffs.length} · score ${s.score.toLocaleString('en-US')}`, 640, y + 176, 21, '#241a33');
  text(c, 'R — reprint this plate and try again', 640, y + 244, 22, '#7a2e35');
  text(c, 'M — switch to ZEN and hunt without the clock', 640, y + 284, 20, '#5a4a6e', 'center', 'normal');
}
