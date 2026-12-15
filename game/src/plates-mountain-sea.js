// plates-mountain-sea.js — plates 5-8 of the Twin Ledger: Mountain
// Post, Bakery Window, The Observatory and The Aquarium. Same contract
// as plates-harbor-town.js: `mut` switches the lying twin's changes on.

import {
  rect, roundRect, circle, ellipse, line, poly, text, skyGradient,
  cloud, star, pine, lampPost, cat, bird, flower, stripedAwning,
  clockFace, jar, bookRow, person, signBoard,
} from './paint-kit.js';

const W = 580, H = 460;

export function paintMountainPost(c, mut) {
  skyGradient(c, W, H, '#2a3a6b', '#7a5a8e');
  for (let i = 0; i < 36; i++) circle(c, (i * 149) % 570 + 5, (i * 41) % 130 + 6, 1.7, 'rgba(255,246,224,0.9)');
  circle(c, 84, 70, 26, '#fff3c9'); circle(c, 98, 62, 22, '#31406e');
  if (mut.has('bright-star')) star(c, 478, 74, 17, '#ffd873');
  else star(c, 478, 74, 9, '#ffe9a8');
  // peaks
  poly(c, [[-20, 330], [150, 110], [320, 330]], '#4a5578');
  poly(c, [[118, 150], [150, 110], [184, 152], [164, 140], [150, 156], [134, 140]], '#f4f6fb');
  poly(c, [[250, 330], [430, 90], [600, 330]], '#3d4a6e');
  poly(c, [[394, 134], [430, 90], [468, 136], [446, 122], [430, 140], [412, 122]], '#f4f6fb');
  rect(c, 0, 330, W, 130, '#eef2f8');
  for (let i = 0; i < 16; i++) ellipse(c, 24 + i * 37, 420 + (i % 3) * 14, 26, 7, '#dbe4f2');
  // cabin
  rect(c, 196, 268, 188, 104, '#7a4a2e');
  for (let i = 0; i < 5; i++) line(c, 196, 288 + i * 20, 384, 288 + i * 20, '#5f3820', 4);
  poly(c, [[178, 272], [290, 196], [402, 272]], '#f4f6fb');
  poly(c, [[190, 272], [290, 208], [390, 272]], '#8a3b2e');
  rect(c, 330, 214, 26, 44, '#6b5a4a');
  if (!mut.has('smoke-gone')) {
    circle(c, 346, 196, 13, 'rgba(244,246,251,0.92)');
    circle(c, 362, 172, 18, 'rgba(244,246,251,0.85)');
    circle(c, 384, 144, 23, 'rgba(244,246,251,0.75)');
  }
  rect(c, 272, 306, 38, 66, '#4a2c1c');
  circle(c, 302, 340, 4, '#f2c14e');
  rect(c, 216, 292, 36, 36, mut.has('window-dark') ? '#24343c' : '#ffd873');
  line(c, 234, 292, 234, 328, '#5f3820', 4); line(c, 216, 310, 252, 310, '#5f3820', 4);
  rect(c, 330, 292, 36, 36, '#ffd873');
  line(c, 348, 292, 348, 328, '#5f3820', 4); line(c, 330, 310, 366, 310, '#5f3820', 4);
  signBoard(c, 238, 262, 104, 28, '#2c2c3a', 'POST', '#ffe9a8', 19);
  // flag pole
  line(c, 452, 372, 452, 238, '#5a3a28', 6);
  poly(c, [[452, 240], [500, 252], [452, 266]], mut.has('flag-red') ? '#c0392b' : '#2a6fdb');
  // pines (one extra on the lying twin)
  pine(c, 66, 392, 1.05); pine(c, 124, 404, 0.85); pine(c, 508, 398, 1);
  if (mut.has('pine-extra')) pine(c, 168, 386, 0.72);
  // snowman
  circle(c, 96, 424, 30, '#ffffff'); circle(c, 96, 382, 21, '#ffffff');
  circle(c, 89, 378, 3, '#2c2c3a'); circle(c, 103, 378, 3, '#2c2c3a');
  poly(c, [[96, 384], [118, 388], [96, 390]], '#e67e22');
  rect(c, 76, 396, 40, 11, mut.has('scarf-green') ? '#1f9e6b' : '#c0392b');
  rect(c, 104, 404, 11, 30, mut.has('scarf-green') ? '#1f9e6b' : '#c0392b');
  line(c, 72, 416, 44, 398, '#6b4632', 5); line(c, 120, 416, 148, 400, '#6b4632', 5);
  // sled + signpost
  const sled = mut.has('sled-teal') ? '#1f9e8e' : '#c0392b';
  roundRect(c, 398, 416, 92, 14, 6, sled);
  line(c, 404, 440, 496, 440, '#8a6a4a', 6);
  line(c, 420, 430, 420, 440, '#8a6a4a', 5); line(c, 472, 430, 472, 440, '#8a6a4a', 5);
  rect(c, 418, 396, 54, 22, '#b07a45');
  line(c, 172, 436, 172, 356, '#5a3a28', 7);
  const dir = mut.has('sign-flipped') ? -1 : 1;
  poly(c, [[172, 362], [172 + 62 * dir, 362], [172 + 76 * dir, 374], [172 + 62 * dir, 386], [172, 386]], '#8a5a30');
  text(c, 'VALE', 172 + 32 * dir, 375, 15, '#fff6e0');
}

export function paintBakeryWindow(c, mut) {
  skyGradient(c, W, H, '#f7d9b0', '#f2b8a0');
  cloud(c, 96, 54, 0.75, 'rgba(255,250,238,0.95)');
  bird(c, 470, 66, 0.9); bird(c, 512, 88, 0.75);
  // shop front
  rect(c, 70, 110, 440, 300, '#f4e3c8');
  rect(c, 70, 110, 440, 26, '#a85b3f');
  signBoard(c, 176, 146, 228, 46, '#7a2e35', mut.has('sign-cake') ? 'CAKE & CRUMB' : 'BAKE & CRUMB', '#ffe9a8', 27);
  stripedAwning(c, 92, 208, 396, 36, mut.has('awning-teal') ? '#1f9e8e' : '#c0392b', '#fff6e0', 10);
  // window
  roundRect(c, 104, 258, 272, 132, 10, '#bfe3ea');
  c.strokeStyle = '#8a5a30'; c.lineWidth = 7;
  c.beginPath(); c.roundRect(104, 258, 272, 132, 10); c.stroke();
  line(c, 240, 258, 240, 390, '#8a5a30', 5);
  rect(c, 112, 336, 256, 10, '#8a5a30');
  // tiered cake with a cherry
  ellipse(c, 176, 336, 52, 9, '#e8e0d0');
  roundRect(c, 134, 306, 84, 30, 6, '#e88bb0');
  roundRect(c, 146, 282, 60, 26, 6, '#f4b8d0');
  if (!mut.has('cherry-gone')) { circle(c, 176, 272, 10, '#c0392b'); line(c, 176, 264, 186, 252, '#2e8b57', 3); }
  for (let i = 0; i < 5; i++) circle(c, 146 + i * 16, 308, 5, '#fff6e0');
  // croissants on the shelf (one extra lies)
  const crois = mut.has('croissant-extra') ? 4 : 3;
  for (let i = 0; i < crois; i++) {
    const cx = 262 + i * 30;
    ellipse(c, cx, 322, 15, 10, '#d89a4a', 0.4);
    ellipse(c, cx, 322, 8, 6, '#b57a32', 0.4);
  }
  for (let i = 0; i < 4; i++) ellipse(c, 136 + i * 44, 368, 19, 12, '#c98a4a');
  jar(c, 318, 348, 34, 42, mut.has('jar-green') ? '#37b67a' : '#e88bb0');
  // door with clock
  roundRect(c, 404, 258, 78, 152, 10, '#5a7a4a');
  roundRect(c, 416, 272, 54, 58, 8, '#ffe9a8');
  circle(c, 468, 348, 5, '#f2c14e');
  clockFace(c, 443, 301, 21, mut.has('clock-eight') ? (8 / 12) * Math.PI * 2 : (5 / 12) * Math.PI * 2, Math.PI);
  // street
  rect(c, 0, 410, W, 50, '#b09a80');
  for (let i = 0; i < 10; i++) line(c, i * 64, 410, i * 64 - 18, 460, '#97836c', 4);
  lampPost(c, 36, 436, true);
  // flower boxes + cat in the window
  rect(c, 104, 390, 272, 20, '#7a4a2e');
  for (let i = 0; i < 8; i++) flower(c, 126 + i * 34, 402, 0.62, ['#e74c3c', '#f2c14e', '#e88bb0'][i % 3]);
  if (!mut.has('cat-gone')) cat(c, 332, 292, 0.66, '#8a5a30');
  // bread cart
  roundRect(c, 496, 356, 66, 40, 8, '#8a5a30');
  circle(c, 510, 408, 13, '#4a3428'); circle(c, 548, 408, 13, '#4a3428');
  const loaves = mut.has('loaf-missing') ? 2 : 3;
  for (let i = 0; i < loaves; i++) {
    ellipse(c, 514 + i * 22, 348, 15, 10, '#d89a4a');
    line(c, 506 + i * 22, 342, 514 + i * 22, 348, '#a86f2e', 3);
  }
  person(c, 540, 410, 0.78, '#7a3b69', '#f2c14e');
}

export function paintObservatory(c, mut) {
  skyGradient(c, W, H, '#141a38', '#2c2a55');
  for (let i = 0; i < 70; i++) {
    const x = (i * 113) % 574 + 3, y = (i * 67) % 300 + 4;
    circle(c, x, y, i % 7 === 0 ? 2.8 : 1.6, 'rgba(255,246,224,0.92)');
  }
  // ringed planet
  circle(c, 468, 104, 40, mut.has('planet-teal') ? '#37b6a2' : '#e8a87c');
  ellipse(c, 468, 104, 72, 17, 'rgba(242,193,78,0.0)');
  c.strokeStyle = '#f2c14e'; c.lineWidth = 7;
  c.beginPath(); c.ellipse(468, 104, 70, 16, -0.28, 0, Math.PI * 2); c.stroke();
  circle(c, 452, 90, 9, 'rgba(255,255,255,0.35)');
  circle(c, 88, 78, 24, '#fff3c9'); circle(c, 102, 70, 20, '#1a2044');
  if (mut.has('comet')) {
    circle(c, 172, 84, 9, '#c9f2ff');
    poly(c, [[172, 84], [104, 52], [116, 70], [162, 94]], 'rgba(160,220,255,0.65)');
  }
  // constellation chart lines
  const cons = [[150, 150], [196, 118], [246, 142], [282, 104], [330, 128]];
  for (let i = 0; i < cons.length - 1; i++)
    line(c, cons[i][0], cons[i][1], cons[i + 1][0], cons[i + 1][1], 'rgba(160,200,255,0.55)', 2.4);
  cons.forEach(([x, y], i) => star(c, x, y, mut.has('star-extra') && i === 2 ? 13 : 8, '#ffe9a8'));
  // hill + dome
  ellipse(c, 290, 520, 430, 190, '#232046');
  rect(c, 176, 300, 228, 116, '#4a4468');
  for (let i = 0; i < 4; i++)
    rect(c, 196 + i * 52, 344, 30, 40, mut.has('dome-window') && i === 1 ? '#24343c' : '#ffd873');
  c.fillStyle = '#8a93b8';
  c.beginPath(); c.arc(290, 302, 118, Math.PI, 0); c.fill();
  c.strokeStyle = '#5a628c'; c.lineWidth = 4;
  for (const dx of [-76, -38, 0, 38, 76]) {
    c.beginPath(); c.moveTo(290 + dx, 302);
    c.quadraticCurveTo(290 + dx * 0.7, 216, 290, 186); c.stroke();
  }
  // telescope through the slit (angle lies)
  rect(c, 330, 196, 34, 108, '#141a38');
  const tilt = mut.has('scope-low') ? 0.32 : -0.12;
  c.save(); c.translate(348, 252); c.rotate(tilt);
  roundRect(c, -11, -118, 23, 128, 10, '#c9a24a');
  rect(c, -11, -84, 23, 9, '#8a6a2a');
  rect(c, -11, -44, 23, 9, '#8a6a2a');
  roundRect(c, -15, -132, 31, 22, 8, '#8a6a2a');
  circle(c, 0, -121, 8, '#bfe3ea');
  roundRect(c, -7, 8, 15, 22, 6, '#5a4a2a');
  c.restore();
  line(c, 348, 300, 318, 356, '#2c2c3a', 7);
  line(c, 348, 300, 380, 356, '#2c2c3a', 7);
  // door, lamp, books by the step
  roundRect(c, 262, 352, 52, 64, 22, '#332c52');
  circle(c, 304, 386, 4, '#f2c14e');
  lampPost(c, 138, 428, !mut.has('lamp-out'));
  const bookCols = ['#c0392b', '#2a6fdb', '#1f9e6b', '#f2c14e'];
  if (mut.has('book-purple')) bookCols[1] = '#8e44ad';
  bookRow(c, 430, 428, bookCols, 17, 46);
  pine(c, 66, 430, 0.95, '#1d4a3a'); pine(c, 520, 434, 0.85, '#1d4a3a');
  if (!mut.has('owl-gone')) {
    ellipse(c, 520, 348, 15, 19, '#8a6a4a');
    circle(c, 514, 340, 6.5, '#fff6e0'); circle(c, 527, 340, 6.5, '#fff6e0');
    circle(c, 514, 340, 3, '#17171f'); circle(c, 527, 340, 3, '#17171f');
    poly(c, [[520, 346], [515, 352], [526, 352]], '#e67e22');
  }
  signBoard(c, 196, 428, 188, 28, '#141a38', 'VESPER OBSERVATORY', '#c9d4ff', 16);
}

export function paintAquarium(c, mut) {
  skyGradient(c, W, H, '#1a6b8e', '#0d3a5e');
  for (let i = 0; i < 22; i++) {
    const x = 14 + (i * 83) % 552;
    c.globalAlpha = 0.1; poly(c, [[x, 0], [x + 26, 0], [x + 66, 300], [x + 18, 300]], '#c9f2ff'); c.globalAlpha = 1;
  }
  rect(c, 0, 398, W, 62, '#e8d8a8');
  for (let i = 0; i < 18; i++) ellipse(c, 20 + i * 33, 430 + (i % 3) * 10, 15, 5, '#d8c48e');
  // seaweed
  const weed = (x, h, col) => {
    c.strokeStyle = col; c.lineWidth = 9; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x, 420);
    c.bezierCurveTo(x - 16, 420 - h * 0.4, x + 16, 420 - h * 0.7, x - 6, 420 - h); c.stroke();
  };
  weed(44, 150, '#1f9e6b'); weed(74, 104, '#37b67a');
  weed(512, mut.has('weed-tall') ? 196 : 128, '#1f9e6b'); weed(542, 92, '#37b67a');
  weed(252, 84, '#2a9e7a');
  // coral + starfish + shell
  const coral = (x, y, col) => {
    c.strokeStyle = col; c.lineWidth = 11; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 52); c.stroke();
    c.beginPath(); c.moveTo(x, y - 30); c.lineTo(x - 26, y - 58); c.stroke();
    c.beginPath(); c.moveTo(x, y - 38); c.lineTo(x + 26, y - 66); c.stroke();
    circle(c, x, y - 56, 8, col); circle(c, x - 28, y - 62, 7, col); circle(c, x + 28, y - 70, 7, col);
  };
  coral(132, 430, '#e88b6b'); coral(452, 434, mut.has('coral-purple') ? '#b07ad8' : '#e86b8b');
  star(c, 330, 438, 19, mut.has('starfish-blue') ? '#2a9edb' : '#e67e22');
  if (!mut.has('shell-gone')) {
    c.fillStyle = '#f4d8e8'; c.beginPath(); c.arc(206, 436, 21, Math.PI, 0); c.fill();
    for (let i = 0; i < 5; i++) line(c, 206, 436, 190 + i * 8, 418, '#d8a8c8', 3);
  }
  // treasure chest (lid lies open)
  roundRect(c, 356, 388, 76, 42, 6, '#7a4a2e');
  rect(c, 356, 404, 76, 8, '#f2c14e');
  circle(c, 394, 414, 8, '#f2c14e');
  if (mut.has('chest-open')) {
    c.save(); c.translate(356, 390); c.rotate(-0.7);
    roundRect(c, 0, -24, 76, 26, 10, '#8a5a30'); c.restore();
    circle(c, 380, 386, 9, '#ffd873'); circle(c, 402, 382, 9, '#ffd873'); circle(c, 416, 388, 8, '#f2c14e');
  } else roundRect(c, 356, 366, 76, 26, 12, '#8a5a30');
  // fish school
  const fish = (x, y, s, col, flip = 1) => {
    ellipse(c, x, y, 26 * s, 14 * s, col);
    poly(c, [[x - 24 * s * flip, y], [x - 42 * s * flip, y - 14 * s], [x - 42 * s * flip, y + 14 * s]], col);
    circle(c, x + 14 * s * flip, y - 3 * s, 3.4 * s, '#0d2a3e');
    c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 3 * s;
    c.beginPath(); c.arc(x + 2 * s * flip, y, 10 * s, -1.1, 1.1); c.stroke();
  };
  fish(150, 128, 1.05, '#f2a541');
  fish(232, 92, 0.85, mut.has('fish-green') ? '#37d67a' : '#e86b8b');
  fish(318, 140, 0.95, '#f2c14e');
  fish(428, 96, 0.8, '#7ad8f2', -1);
  fish(492, 168, 0.9, '#b07ad8', -1);
  fish(108, 222, 0.75, '#7ad8f2');
  // turtle
  if (!mut.has('turtle-gone')) {
    ellipse(c, 300, 262, 46, 30, '#2e8b57');
    ellipse(c, 300, 258, 34, 21, '#3a9e63');
    poly(c, [[282, 244], [300, 236], [318, 244], [310, 262], [290, 262]], '#1f6b4a');
    circle(c, 352, 254, 13, '#57b67a'); circle(c, 356, 250, 3, '#0d2a3e');
    ellipse(c, 268, 290, 16, 8, '#57b67a', 0.6);
    ellipse(c, 334, 290, 16, 8, '#57b67a', -0.6);
  }
  // bubbles (count lies)
  const bubbles = mut.has('bubbles-extra') ? 8 : 5;
  for (let i = 0; i < bubbles; i++) {
    const bx = 386 + (i % 3) * 22, by = 300 - i * 26;
    c.strokeStyle = 'rgba(220,246,255,0.9)'; c.lineWidth = 2.6;
    c.beginPath(); c.arc(bx, by, 7 + (i % 3) * 3, 0, Math.PI * 2); c.stroke();
    circle(c, bx - 3, by - 3, 2, 'rgba(255,255,255,0.9)');
  }
  // jellyfish
  ellipse(c, 84, 316, 26, 20, 'rgba(232,139,176,0.9)');
  for (let i = 0; i < 5; i++) {
    c.strokeStyle = 'rgba(232,139,176,0.85)'; c.lineWidth = 4;
    c.beginPath(); c.moveTo(66 + i * 9, 332);
    c.quadraticCurveTo(60 + i * 9, 356, 68 + i * 9, 378); c.stroke();
  }
}
