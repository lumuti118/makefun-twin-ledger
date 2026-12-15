// plates-harbor-town.js — plates 1-4 of the Twin Ledger.
// Each painter draws one picture; `mut` holds the ids of the lies that
// are switched on in the right-hand twin. The left twin passes an empty
// set, so the two pictures can never drift apart by accident.

import {
  rect, roundRect, circle, ellipse, line, poly, text, skyGradient,
  cloud, star, pine, roundTree, lampPost, cat, bird, flower,
  bunting, stripedAwning, clockFace, jar, lantern, person, signBoard,
} from './paint-kit.js';

export const PANEL_W = 580;
export const PANEL_H = 460;

export function paintHarborDawn(c, mut) {
  skyGradient(c, PANEL_W, PANEL_H, '#f7b267', '#f4845f');
  circle(c, 452, 96, 44, '#ffe3a3');                            // sun
  if (!mut.has('sun-rays')) {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      line(c, 452 + Math.cos(a) * 54, 96 + Math.sin(a) * 54,
        452 + Math.cos(a) * 72, 96 + Math.sin(a) * 72, '#ffd873', 6);
    }
  }
  cloud(c, 130, 74, 1, 'rgba(255,240,220,0.9)');
  cloud(c, 330, 52, 0.75, 'rgba(255,240,220,0.8)');
  bird(c, 210, 118, 1); bird(c, 258, 96, 0.8); bird(c, 300, 128, 0.9);
  if (mut.has('extra-gull')) bird(c, 150, 150, 1.05, '#7a2e35');
  // sea
  rect(c, 0, 300, PANEL_W, 160, '#2a7f9e');
  for (let i = 0; i < 26; i++) {
    const x = 18 + (i * 67) % 545, y = 322 + (i * 29) % 118;
    line(c, x, y, x + 26, y, 'rgba(255,255,255,0.5)', 3.4);
  }
  ellipse(c, 452, 330, 60, 10, 'rgba(255,227,163,0.55)');      // sun path
  // lighthouse rock
  poly(c, [[0, 460], [0, 330], [90, 300], [168, 336], [186, 460]], '#5a4a5e');
  poly(c, [[452, 0], [580, 0], [580, 460], [520, 460], [512, 300], [486, 120]], 'rgba(90,74,94,0.0)');
  const lhX = 78;
  for (let i = 0; i < 5; i++) rect(c, lhX - 26 + i * 2, 128 + i * 38, 52 - i * 4, 38, i % 2 ? '#f4ead8' : '#c0392b');
  rect(c, lhX - 30, 112, 60, 16, '#2c2c3a');
  circle(c, lhX, 96, 17, mut.has('lamp-green') ? '#37d67a' : '#ffd873');
  c.globalAlpha = 0.28; circle(c, lhX, 96, 34, mut.has('lamp-green') ? '#37d67a' : '#ffd873'); c.globalAlpha = 1;
  poly(c, [[lhX - 24, 82], [lhX + 24, 82], [lhX, 58]], '#2c2c3a');
  rect(c, lhX - 8, 196, 16, 22, '#ffe9a8');
  // fishing boat
  const bx = 300, by = 356;
  poly(c, [[bx - 78, by], [bx + 84, by], [bx + 56, by + 42], [bx - 48, by + 42]], '#7a3b2e');
  rect(c, bx - 78, by - 8, 162, 10, '#a85b3f');
  line(c, bx, by - 6, bx, by - 128, '#5a3a28', 6);
  poly(c, [[bx + 6, by - 124], [bx + 6, by - 14], [bx + 66, by - 14]], '#fff6e0');
  if (!mut.has('sail-stripe')) {
    poly(c, [[bx + 6, by - 84], [bx + 6, by - 58], [bx + 40, by - 58], [bx + 26, by - 84]], '#c0392b');
  }
  poly(c, [[bx - 6, by - 112], [bx - 6, by - 14], [bx - 52, by - 14]], '#f2d8a7');
  poly(c, [[bx, by - 128], [bx + 34, by - 120], [bx, by - 110]],
    mut.has('flag-blue') ? '#2a6fdb' : '#e67e22');             // pennant
  person(c, bx + 34, by - 4, 0.62, '#2a6f7a', '#f2c14e');
  circle(c, bx - 34, by + 16, 9, '#f4ead8'); circle(c, bx + 6, by + 20, 9, '#f4ead8');
  circle(c, bx + 44, by + 15, 9, '#f4ead8');
  // buoy + crates on the quay
  if (!mut.has('buoy-gone')) {
    poly(c, [[478, 392], [502, 392], [490, 356]], '#e74c3c');
    rect(c, 476, 388, 28, 9, '#f4ead8');
    ellipse(c, 490, 402, 26, 6, 'rgba(255,255,255,0.55)');
  }
  rect(c, 0, 428, 210, 32, '#8a6a4a');
  for (let i = 0; i < 5; i++) line(c, i * 46, 428, i * 46, 460, '#6f543a', 4);
  const crates = mut.has('crate-extra') ? 4 : 3;
  for (let i = 0; i < crates; i++) {
    const cx = 22 + i * 44, cy = 392 - (i === 1 ? 36 : 0);
    roundRect(c, cx, cy, 40, 36, 4, '#b07a45');
    line(c, cx, cy, cx + 40, cy + 36, '#8a5a30', 3);
    line(c, cx + 40, cy, cx, cy + 36, '#8a5a30', 3);
  }
  cat(c, 196, 416, 0.72, '#2c2c3a');
}

export function paintNightMarket(c, mut) {
  skyGradient(c, PANEL_W, PANEL_H, '#1d2440', '#3a2a55');
  for (let i = 0; i < 42; i++) {
    const x = (i * 137) % 570 + 5, y = (i * 53) % 150 + 8;
    circle(c, x, y, i % 5 === 0 ? 2.6 : 1.6, 'rgba(255,246,224,0.9)');
  }
  if (mut.has('moon-full')) circle(c, 498, 66, 30, '#fff3c9');
  else {
    circle(c, 498, 66, 30, '#fff3c9');
    circle(c, 514, 56, 26, '#232a4a');
  }
  // rooftops
  poly(c, [[0, 210], [90, 150], [190, 210]], '#2c2340');
  poly(c, [[150, 210], [290, 138], [430, 210]], '#33284a');
  poly(c, [[390, 210], [500, 152], [580, 210]], '#2c2340');
  for (let i = 0; i < 9; i++) rect(c, 36 + i * 62, 196 - (i % 3) * 14, 18, 22, i % 2 ? '#ffd873' : '#ffb85c');
  rect(c, 0, 404, PANEL_W, 56, '#241a33');
  for (let i = 0; i < 12; i++) ellipse(c, 26 + i * 50, 434 + (i % 2) * 14, 22, 7, '#33244a');
  bunting(c, 8, 120, 300, 96, ['#e74c3c', '#f2c14e', '#37b6a2', '#e88bb0']);
  bunting(c, 300, 96, 572, 126, ['#37b6a2', '#e88bb0', '#f2c14e', '#e74c3c']);
  // left stall
  rect(c, 34, 282, 196, 124, '#5a3a28');
  stripedAwning(c, 22, 238, 220, 34, '#c0392b', '#fff6e0', 8);
  rect(c, 44, 272, 8, 134, '#3a281c'); rect(c, 212, 272, 8, 134, '#3a281c');
  signBoard(c, 74, 292, 118, 34, '#7a2e35', 'NOODLES', '#ffe9a8', 21);
  const jars = mut.has('jar-missing') ? 3 : 4;
  const jarCols = ['#e67e22', '#37b6a2', '#e88bb0', '#f2c14e'];
  for (let i = 0; i < jars; i++) jar(c, 56 + i * 44, 356, 30, 42, jarCols[i]);
  ellipse(c, 132, 352, 62, 9, '#8a5a30');
  if (mut.has('noodle-bowl')) {
    ellipse(c, 132, 340, 30, 13, '#f4ead8');
    ellipse(c, 132, 336, 24, 9, '#f2c14e');
    line(c, 142, 330, 168, 306, '#8a5a30', 4);
    line(c, 150, 332, 176, 310, '#8a5a30', 4);
  }
  person(c, 268, 406, 0.95, '#7a3b69', '#f2c14e');
  // right stall
  rect(c, 352, 282, 196, 124, '#4a3428');
  stripedAwning(c, 340, 238, 220, 34, mut.has('awning-purple') ? '#8e44ad' : '#1f7a6d', '#fff6e0', 8);
  rect(c, 362, 272, 8, 134, '#33241a'); rect(c, 530, 272, 8, 134, '#33241a');
  signBoard(c, 386, 292, 128, 34, '#14424a', 'TEA ★ 5', '#c9f2e4', 21);
  if (mut.has('sign-star')) star(c, 486, 309, 11, '#ffd873');
  for (let i = 0; i < 5; i++) {
    circle(c, 384 + i * 36, 372, 15, ['#e88bb0', '#f2c14e', '#e74c3c', '#37b6a2', '#b07ad8'][i]);
    circle(c, 384 + i * 36, 366, 5, 'rgba(255,255,255,0.65)');
  }
  ellipse(c, 450, 396, 78, 9, '#8a5a30');
  // hanging lanterns
  lantern(c, 96, 196, 1, '#e74c3c');
  lantern(c, 196, 182, 0.9, mut.has('lantern-teal') ? '#37b6a2' : '#f2a541');
  lantern(c, 396, 190, 0.95, '#e88bb0');
  lantern(c, 500, 200, 1, '#f2c14e');
  if (!mut.has('cat-gone')) cat(c, 308, 428, 0.8, '#17171f');
  lampPost(c, 28, 440, true);
}

export function paintClockworkStation(c, mut) {
  skyGradient(c, PANEL_W, PANEL_H, '#f2d8a7', '#e8b4a0');
  cloud(c, 110, 62, 0.9, 'rgba(255,250,238,0.95)');
  cloud(c, 470, 48, 0.7, 'rgba(255,250,238,0.9)');
  // station building
  rect(c, 60, 150, 460, 190, '#a85b4a');
  for (let r = 0; r < 6; r++) for (let i = 0; i < 12; i++)
    rect(c, 68 + i * 38 + (r % 2) * 18, 158 + r * 30, 30, 5, 'rgba(90,40,30,0.35)');
  poly(c, [[40, 150], [290, 78], [540, 150]], '#4a3a5e');
  rect(c, 250, 84, 80, 66, '#8a4a3a');
  poly(c, [[240, 86], [290, 52], [340, 86]], '#3a2c4a');
  // the great clock: 4:00 on the true plate, 7:00 on the lying twin
  clockFace(c, 290, 118, 27, mut.has('clock-seven') ? (7 / 12) * Math.PI * 2 : (4 / 12) * Math.PI * 2, 0);
  signBoard(c, 196, 168, 188, 36, '#2c2c3a', mut.has('sign-nine') ? 'PLATFORM 9' : 'PLATFORM 4', '#ffe9a8', 22);
  for (let i = 0; i < 4; i++) {
    const wx = 92 + i * 118;
    roundRect(c, wx, 222, 58, 84, 26, '#ffe9a8');
    line(c, wx + 29, 222, wx + 29, 306, '#8a6a4a', 4);
    line(c, wx, 264, wx + 58, 264, '#8a6a4a', 4);
  }
  // train
  rect(c, 0, 392, PANEL_W, 68, '#6b5a4a');
  for (let i = 0; i < 14; i++) rect(c, 8 + i * 42, 428, 30, 9, '#4a3a2c');
  line(c, 0, 424, PANEL_W, 424, '#c9ccd4', 5);
  roundRect(c, 66, 312, 400, 86, 16, '#1f6b6b');
  rect(c, 66, 368, 400, 16, mut.has('train-stripe') ? '#e88bb0' : '#f2c14e');
  for (let i = 0; i < 6; i++) {
    const lit = !(mut.has('window-dark') && i === 3);
    roundRect(c, 88 + i * 62, 328, 44, 34, 8, lit ? '#ffe9a8' : '#24343c');
  }
  circle(c, 128, 412, 21, '#2c2c3a'); circle(c, 128, 412, 9, '#c9ccd4');
  circle(c, 404, 412, 21, '#2c2c3a'); circle(c, 404, 412, 9, '#c9ccd4');
  poly(c, [[466, 330], [522, 356], [522, 398], [466, 398]], '#175454');
  circle(c, 508, 372, 11, '#ffd873');
  if (!mut.has('steam-gone')) {
    circle(c, 500, 306, 17, 'rgba(255,252,246,0.95)');
    circle(c, 526, 282, 23, 'rgba(255,252,246,0.9)');
    circle(c, 556, 252, 28, 'rgba(255,252,246,0.82)');
  }
  // platform people + luggage
  person(c, 44, 392, 0.9, '#7a2e35', '#2c2c3a');
  person(c, 540, 392, 0.9, '#2a6f7a', '#e67e22');
  roundRect(c, 496, 352, 40, 34, 6, mut.has('case-purple') ? '#8e44ad' : '#b07a45');
  line(c, 506, 352, 506, 340, '#5a3a28', 5); line(c, 526, 352, 526, 340, '#5a3a28', 5);
  line(c, 506, 340, 526, 340, '#5a3a28', 5);
  if (mut.has('pigeon')) {
    ellipse(c, 170, 442, 17, 12, '#8a93a6');
    circle(c, 186, 432, 8, '#5a6a8a');
    poly(c, [[154, 440], [136, 432], [154, 450]], '#6a748c');
    circle(c, 188, 431, 2, '#17171f');
  }
  lampPost(c, 20, 392, !mut.has('lamp-out'));
}

export function paintGreenhouse(c, mut) {
  skyGradient(c, PANEL_W, PANEL_H, '#bfe8d8', '#eaf6d8');
  circle(c, 70, 62, 30, '#ffe3a3');
  cloud(c, 300, 56, 0.8, 'rgba(255,255,255,0.9)');
  cloud(c, 492, 84, 0.65, 'rgba(255,255,255,0.85)');
  roundTree(c, 52, 330, 1.05, '#3a9e63');
  roundTree(c, 532, 336, 0.95, '#2e8b57');
  // glass house
  poly(c, [[140, 190], [290, 84], [440, 190]], 'rgba(190,235,240,0.75)');
  rect(c, 140, 190, 300, 196, 'rgba(205,242,238,0.65)');
  c.strokeStyle = '#2f6b5e'; c.lineWidth = 6;
  c.beginPath(); c.moveTo(140, 386); c.lineTo(140, 190); c.lineTo(290, 84);
  c.lineTo(440, 190); c.lineTo(440, 386); c.stroke();
  line(c, 215, 140, 215, 386, '#2f6b5e', 4);
  line(c, 365, 140, 365, 386, '#2f6b5e', 4);
  line(c, 140, 262, 440, 262, '#2f6b5e', 4);
  line(c, 290, 84, 290, 386, '#2f6b5e', 4);
  if (mut.has('pane-cracked')) {
    line(c, 330, 286, 356, 312, '#ffffff', 3);
    line(c, 356, 312, 344, 338, '#ffffff', 3);
    line(c, 356, 312, 380, 322, '#ffffff', 3);
    line(c, 356, 312, 338, 300, '#ffffff', 3);
  }
  // door + path
  roundRect(c, 262, 292, 56, 94, 24, '#7a4a2e');
  circle(c, 306, 342, 4.5, '#f2c14e');
  poly(c, [[262, 386], [318, 386], [348, 460], [232, 460]], '#d8c9a3');
  rect(c, 0, 386, PANEL_W, 74, '#5aa653');
  for (let i = 0; i < 30; i++) {
    const x = (i * 71) % 570 + 4;
    line(c, x, 452, x + 4, 434 - (i % 4) * 4, '#3f8a3a', 3);
  }
  // flower beds
  const petals = ['#e74c3c', '#e88bb0', '#f2c14e', '#b07ad8', '#e67e22'];
  for (let i = 0; i < 6; i++) flower(c, 46 + i * 34, 442, 0.95, petals[i % 5]);
  for (let i = 0; i < 6; i++) {
    const col = mut.has('flower-blue') && i === 2 ? '#2a6fdb' : petals[(i + 2) % 5];
    flower(c, 392 + i * 34, 442, 0.95, col);
  }
  // pots inside the glass
  const pots = mut.has('pot-extra') ? 4 : 3;
  for (let i = 0; i < pots; i++) {
    const px = 168 + i * 52;
    poly(c, [[px, 352], [px + 36, 352], [px + 30, 384], [px + 6, 384]], '#c46a3a');
    circle(c, px + 18, 332, 19, '#2e8b57');
    circle(c, px + 6, 342, 12, '#3a9e63');
    circle(c, px + 30, 342, 12, '#3a9e63');
  }
  // watering can
  if (!mut.has('can-gone')) {
    roundRect(c, 452, 398, 44, 34, 8, '#37b6a2');
    poly(c, [[496, 406], [528, 390], [532, 400], [498, 420]], '#2a9684');
    c.strokeStyle = '#2a9684'; c.lineWidth = 6;
    c.beginPath(); c.arc(474, 398, 17, Math.PI, 0); c.stroke();
  }
  // butterfly + bee
  if (mut.has('butterfly')) {
    ellipse(c, 118, 196, 17, 11, '#b07ad8', -0.6);
    ellipse(c, 148, 196, 17, 11, '#e88bb0', 0.6);
    ellipse(c, 133, 202, 5, 15, '#3a2c4a');
  }
  if (!mut.has('bee-gone')) {
    ellipse(c, 470, 168, 14, 10, '#f2c14e');
    rect(c, 464, 159, 5, 18, '#2c2c3a'); rect(c, 474, 159, 5, 18, '#2c2c3a');
    ellipse(c, 468, 154, 11, 6, 'rgba(255,255,255,0.85)', -0.5);
  }
  pine(c, 540, 300, 0.8);
  signBoard(c, 236, 196, 108, 30, '#2f6b5e', mut.has('fern-sign') ? 'PALMS' : 'FERNS', '#eaf6d8', 19);
}
