// plates-finale.js — plates 9-12 of the Twin Ledger: Circus Yard,
// Library Nook, Desert Caravan and Vesper's Workshop (the finale, where
// the twins are printed). Same `mut` contract as the other plate files.

import {
  rect, roundRect, circle, ellipse, line, poly, text, skyGradient,
  cloud, star, pine, lampPost, cat, bird, flower, bunting,
  clockFace, jar, bookRow, lantern, person, signBoard,
} from './paint-kit.js';

const W = 580, H = 460;

export function paintCircusYard(c, mut) {
  skyGradient(c, W, H, '#f7c873', '#f29a6b');
  circle(c, 516, 66, 34, '#ffe3a3');
  cloud(c, 110, 60, 0.85, 'rgba(255,250,238,0.95)');
  cloud(c, 330, 44, 0.65, 'rgba(255,250,238,0.9)');
  rect(c, 0, 384, W, 76, '#7ab648');
  for (let i = 0; i < 24; i++) line(c, 12 + i * 25, 448, 16 + i * 25, 430 - (i % 3) * 5, '#5a9432', 3.4);
  // big top
  // tent stripes as wedges from the peak
  const stripeCols = ['#c0392b', '#fff6e0'];
  for (let i = 0; i < 8; i++) {
    const x0 = 150 + i * 35, x1 = 150 + (i + 1) * 35;
    poly(c, [[290, 150], [x0, 384], [x1, 384]], stripeCols[i % 2]);
  }
  poly(c, [[262, 384], [290, 292], [318, 384]], '#2c1a2e');     // door
  line(c, 290, 150, 290, 96, '#5a3a28', 6);
  poly(c, [[290, 96], [336, 108], [290, 122]], mut.has('flag-teal') ? '#1f9e8e' : '#f2c14e');
  bunting(c, 150, 250, 430, 250, ['#e74c3c', '#f2c14e', '#37b6a2', '#e88bb0'], 11);
  signBoard(c, 216, 196, 148, 38, '#7a2e35', mut.has('ticket-nine') ? 'TICKETS 9' : 'TICKETS 5', '#ffe9a8', 23);
  // side stalls + drum + hoop
  rect(c, 26, 318, 104, 66, '#8a5a30');
  poly(c, [[16, 320], [78, 272], [140, 320]], '#1f7a6d');
  for (let i = 0; i < 4; i++) circle(c, 48 + i * 22, 348, 11, ['#e74c3c', '#f2c14e', '#37b6a2', '#e88bb0'][i]);
  ellipse(c, 478, 368, 34, 12, '#fff6e0');
  rect(c, 444, 368, 68, 34, mut.has('drum-blue') ? '#2a6fdb' : '#c0392b');
  ellipse(c, 478, 402, 34, 11, '#e8dcc4');
  line(c, 452, 374, 478, 396, '#ffe9a8', 3.4); line(c, 504, 374, 478, 396, '#ffe9a8', 3.4);
  c.strokeStyle = mut.has('hoop-red') ? '#c0392b' : '#f2c14e'; c.lineWidth = 8;
  c.beginPath(); c.arc(112, 414, 27, 0, Math.PI * 2); c.stroke();
  // juggler + balls (count lies)
  person(c, 478, 384, 0.92, '#7a3b69', '#e74c3c');
  const balls = mut.has('ball-extra') ? 4 : 3;
  const ballAt = [[446, 282], [478, 258], [510, 282], [478, 300]];
  for (let i = 0; i < balls; i++) circle(c, ballAt[i][0], ballAt[i][1], 12, ['#e74c3c', '#f2c14e', '#37b6a2', '#e88bb0'][i]);
  // balloons (one changes colour)
  const balloon = (x, y, col) => {
    ellipse(c, x, y, 21, 27, col);
    poly(c, [[x - 5, y + 26], [x + 5, y + 26], [x, y + 36]], col);
    c.strokeStyle = 'rgba(60,40,30,0.7)'; c.lineWidth = 2.2;
    c.beginPath(); c.moveTo(x, y + 36); c.quadraticCurveTo(x - 8, y + 66, x + 2, y + 92); c.stroke();
    ellipse(c, x - 7, y - 9, 6, 10, 'rgba(255,255,255,0.5)', -0.4);
  };
  balloon(66, 168, '#e74c3c');
  balloon(112, 138, mut.has('balloon-green') ? '#37d67a' : '#2a9edb');
  balloon(156, 176, '#f2c14e');
  if (!mut.has('dog-gone')) {
    ellipse(c, 372, 424, 27, 16, '#d8b48a');
    circle(c, 398, 410, 14, '#d8b48a');
    ellipse(c, 392, 398, 7, 13, '#a87f52', 0.5);
    circle(c, 402, 408, 3, '#17171f');
    circle(c, 411, 414, 4.5, '#17171f');
    rect(c, 386, 418, 20, 8, '#c0392b');
    line(c, 348, 416, 330, 400, '#d8b48a', 7);
    rect(c, 356, 434, 8, 16, '#c8a478'); rect(c, 386, 434, 8, 16, '#c8a478');
  }
  // cannon + stars on the grass
  poly(c, [[196, 430], [252, 402], [262, 420], [212, 446]], '#3a3a4a');
  circle(c, 214, 444, 15, '#5a3a28'); circle(c, 214, 444, 6, '#f2c14e');
  if (mut.has('grass-star')) star(c, 300, 436, 15, '#ffd873');
  flower(c, 532, 448, 0.8, '#e88bb0'); flower(c, 36, 450, 0.8, '#f2c14e');
}

export function paintLibraryNook(c, mut) {
  rect(c, 0, 0, W, H, '#4a3428');
  rect(c, 0, 392, W, 68, '#6b4a30');
  for (let i = 0; i < 9; i++) line(c, i * 72, 392, i * 72 - 24, 460, '#54382a', 4);
  ellipse(c, 290, 436, 190, 26, '#7a2e35');
  ellipse(c, 290, 436, 150, 18, '#8e3a42');
  // shelves
  const shelf = (x, y, w) => { rect(c, x, y, w, 12, '#33241a'); };
  const colsA = ['#c0392b', '#2a6fdb', '#1f9e6b', '#f2c14e', '#8e44ad', '#e67e22', '#37b6a2'];
  const colsB = [...colsA];
  if (mut.has('book-gold')) colsB[2] = '#ffd873';
  bookRow(c, 36, 150, colsA, 19, 64); shelf(28, 150, 180);
  bookRow(c, 36, 252, colsB, 19, 64); shelf(28, 252, 180);
  bookRow(c, 386, 150, [...colsA].reverse(), 19, 64); shelf(378, 150, 180);
  bookRow(c, 386, 252, colsA, 19, 64); shelf(378, 252, 180);
  // arched window with moon
  roundRect(c, 238, 52, 104, 168, 50, '#1d2440');
  c.strokeStyle = '#33241a'; c.lineWidth = 8;
  c.beginPath(); c.roundRect(238, 52, 104, 168, 50); c.stroke();
  line(c, 290, 52, 290, 220, '#33241a', 5); line(c, 238, 136, 342, 136, '#33241a', 5);
  circle(c, 316, 92, 17, '#fff3c9'); circle(c, 326, 86, 14, '#1d2440');
  for (let i = 0; i < 12; i++) circle(c, 252 + (i * 29) % 80, 70 + (i * 37) % 130, 1.8, '#ffe9a8');
  if (mut.has('window-star')) star(c, 264, 104, 11, '#ffd873');
  // clock + picture
  clockFace(c, 290, 272, 30, mut.has('clock-three') ? (3 / 12) * Math.PI * 2 : (9 / 12) * Math.PI * 2, 0);
  roundRect(c, 64, 286, 92, 72, 6, '#f2d8a7');
  c.strokeStyle = '#8a6a2a'; c.lineWidth = 6;
  c.beginPath(); c.roundRect(64, 286, 92, 72, 6); c.stroke();
  if (mut.has('picture-boat')) {
    rect(c, 70, 330, 80, 22, '#2a7f9e');
    poly(c, [[88, 330], [132, 330], [120, 344], [98, 344]], '#7a3b2e');
    poly(c, [[110, 328], [110, 300], [130, 328]], '#fff6e0');
  } else {
    circle(c, 110, 316, 17, '#f2a541');
    poly(c, [[70, 352], [104, 318], [128, 352]], '#5a7a4a');
    poly(c, [[104, 352], [132, 326], [150, 352]], '#3f6b3a');
  }
  // armchair + cat + lamp
  roundRect(c, 196, 318, 118, 84, 22, '#7a3b4a');
  roundRect(c, 184, 348, 34, 58, 16, '#8e4658');
  roundRect(c, 292, 348, 34, 58, 16, '#8e4658');
  roundRect(c, 214, 356, 82, 34, 12, '#a8566a');
  cat(c, 252, 356, 0.78, '#2c2c3a', !mut.has('tail-down'));
  rect(c, 352, 330, 7, 78, '#2c2c3a');
  poly(c, [[330, 332], [382, 332], [368, 292], [344, 292]], mut.has('shade-teal') ? '#1f9e8e' : '#f2a541');
  c.globalAlpha = 0.2; circle(c, 356, 330, 52, '#ffd873'); c.globalAlpha = 1;
  // globe (continent lies)
  circle(c, 478, 348, 40, '#2a7f9e');
  ellipse(c, 462, 332, 17, 12, '#3a9e63', 0.5);
  ellipse(c, 494, 362, 14, 10, '#3a9e63', -0.4);
  if (mut.has('globe-island')) ellipse(c, 478, 378, 11, 7, '#e8d8a8');
  line(c, 478, 388, 478, 414, '#8a6a2a', 7);
  ellipse(c, 478, 418, 30, 8, '#8a6a2a');
  c.strokeStyle = 'rgba(242,193,78,0.8)'; c.lineWidth = 3;
  c.beginPath(); c.ellipse(478, 348, 44, 40, 0.4, 0, Math.PI * 2); c.stroke();
  // side table: mug with steam, plant
  rect(c, 96, 392, 84, 10, '#33241a');
  rect(c, 106, 402, 8, 34, '#33241a'); rect(c, 162, 402, 8, 34, '#33241a');
  roundRect(c, 116, 364, 30, 28, 6, '#e74c3c');
  c.strokeStyle = '#e74c3c'; c.lineWidth = 5;
  c.beginPath(); c.arc(150, 378, 10, -1.2, 1.2); c.stroke();
  if (!mut.has('steam-gone')) {
    c.strokeStyle = 'rgba(255,246,224,0.85)'; c.lineWidth = 3.4;
    for (const dx of [124, 136]) {
      c.beginPath(); c.moveTo(dx, 358);
      c.quadraticCurveTo(dx - 6, 344, dx, 332);
      c.quadraticCurveTo(dx + 6, 322, dx, 312); c.stroke();
    }
  }
  poly(c, [[404, 368], [440, 368], [434, 396], [410, 396]], '#c46a3a');
  const leaves = mut.has('leaf-extra') ? 5 : 4;
  for (let i = 0; i < leaves; i++) {
    const a = -Math.PI / 2 + (i - (leaves - 1) / 2) * 0.55;
    ellipse(c, 422 + Math.cos(a) * 24, 352 + Math.sin(a) * 24, 17, 8, '#2e8b57', a);
  }
  // ladder
  line(c, 528, 392, 548, 170, '#8a5a30', 7);
  line(c, 556, 392, 572, 170, '#8a5a30', 7);
  for (let i = 0; i < 6; i++) {
    const t = i / 5;
    line(c, 530 + 18 * t, 372 - 182 * t, 558 + 14 * t, 372 - 182 * t, '#a86f3a', 6);
  }
}

export function paintDesertCaravan(c, mut) {
  skyGradient(c, W, H, '#f7b267', '#e86b6b');
  circle(c, 96, 88, 40, '#ffe3a3');
  if (!mut.has('sun-plain')) {
    c.strokeStyle = 'rgba(255,246,224,0.95)'; c.lineWidth = 9;
    c.beginPath(); c.arc(96, 88, 54, 0, Math.PI * 2); c.stroke();
    c.strokeStyle = 'rgba(255,246,224,0.6)'; c.lineWidth = 5;
    c.beginPath(); c.arc(96, 88, 66, 0, Math.PI * 2); c.stroke();
  }
  cloud(c, 330, 66, 0.8, 'rgba(255,230,210,0.9)');
  bird(c, 452, 84, 1); bird(c, 498, 108, 0.8);
  if (mut.has('bird-extra')) bird(c, 410, 122, 0.9, '#5a2e35');
  // dunes
  ellipse(c, 110, 470, 320, 130, '#e8b878');
  ellipse(c, 470, 486, 340, 140, '#dda55e');
  ellipse(c, 290, 512, 420, 120, '#f0c488');
  for (let i = 0; i < 12; i++) {
    c.strokeStyle = 'rgba(160,110,60,0.5)'; c.lineWidth = 3;
    c.beginPath(); c.arc(40 + i * 48, 428 + (i % 3) * 12, 20, 0.2, 2.4); c.stroke();
  }
  // tent
  poly(c, [[356, 392], [452, 252], [548, 392]], '#f4ead8');
  for (let i = 0; i < 4; i++) {
    const x0 = 356 + i * 48;
    poly(c, [[452, 252], [x0, 392], [x0 + 24, 392]], i % 2 ? '#c0392b' : '#e8d8b8');
  }
  poly(c, [[428, 392], [452, 318], [476, 392]], '#4a2c3a');
  line(c, 452, 252, 452, 214, '#5a3a28', 5);
  poly(c, [[452, 214], [490, 224], [452, 236]], mut.has('tent-flag') ? '#1f9e8e' : '#c0392b');
  lantern(c, 408, 356, 0.85, '#f2a541', !mut.has('lantern-out'));
  // camel with patterned blanket
  const camel = '#c98a54';
  ellipse(c, 196, 330, 74, 40, camel);
  ellipse(c, 176, 300, 30, 24, camel);                          // hump
  c.strokeStyle = camel; c.lineWidth = 26; c.lineCap = 'round';
  c.beginPath(); c.moveTo(258, 316); c.quadraticCurveTo(292, 282, 288, 238); c.stroke();
  ellipse(c, 296, 230, 24, 15, camel, 0.35);
  circle(c, 302, 224, 3.4, '#2c1a10');
  poly(c, [[282, 216], [288, 200], [296, 214]], camel);
  for (const lx of [146, 176, 222, 248]) {
    line(c, lx, 362, lx - 4, 424, camel, 15);
    ellipse(c, lx - 2, 428, 13, 6, '#a86f3a');
  }
  line(c, 126, 322, 104, 368, camel, 9);
  roundRect(c, 140, 292, 76, 44, 8, mut.has('blanket-blue') ? '#2a6fdb' : '#c0392b');
  for (let i = 0; i < 4; i++) {
    const dx = 152 + i * 18;
    poly(c, [[dx, 306], [dx + 8, 314], [dx, 322], [dx - 8, 314]], '#ffe9a8');
  }
  rect(c, 140, 330, 76, 6, '#ffe9a8');
  person(c, 92, 424, 0.9, '#2a6f7a', '#fff6e0');
  // palm with dates (count lies)
  c.strokeStyle = '#8a6a4a'; c.lineWidth = 15; c.lineCap = 'round';
  c.beginPath(); c.moveTo(52, 420); c.quadraticCurveTo(66, 330, 96, 262); c.stroke();
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * (0.08 + i * 0.15);
    c.strokeStyle = '#2e8b57'; c.lineWidth = 8;
    c.beginPath(); c.moveTo(96, 262);
    c.quadraticCurveTo(96 + Math.cos(a) * 62, 262 - Math.sin(a) * 62 - 18,
      96 + Math.cos(a) * 104, 262 - Math.sin(a) * 44 + 26); c.stroke();
  }
  const dates = mut.has('dates-extra') ? 7 : 5;
  for (let i = 0; i < dates; i++) circle(c, 82 + (i % 3) * 13, 278 + Math.floor(i / 3) * 14, 7, '#e67e22');
  // cactus with a flower, jars, rug
  roundRect(c, 516, 330, 26, 92, 13, '#2e8b57');
  roundRect(c, 488, 352, 18, 44, 9, '#2e8b57');
  roundRect(c, 540, 342, 18, 50, 9, '#37b67a');
  if (!mut.has('cactus-flower')) flower(c, 529, 348, 0.8, '#e88bb0');
  jar(c, 316, 392, 30, 40, '#b07ad8');
  jar(c, 352, 400, 24, 32, mut.has('jar-teal') ? '#37b6a2' : '#e67e22');
  poly(c, [[196, 446], [330, 446], [306, 424], [220, 424]], '#7a2e35');
  poly(c, [[226, 442], [300, 442], [288, 428], [238, 428]], '#f2c14e');
  if (mut.has('rug-star')) star(c, 263, 436, 10, '#7a2e35');
  // footprints
  for (let i = 0; i < 5; i++) ellipse(c, 120 + i * 34, 448 - (i % 2) * 8, 9, 5, 'rgba(160,110,60,0.65)', 0.4);
}

export function paintVespersWorkshop(c, mut) {
  rect(c, 0, 0, W, H, '#3a2a44');
  for (let i = 0; i < 8; i++) rect(c, 0, i * 58, W, 3, 'rgba(20,12,28,0.55)');
  rect(c, 0, 398, W, 62, '#54382a');
  for (let i = 0; i < 9; i++) line(c, i * 72, 398, i * 72 - 20, 460, '#402a1e', 4);
  // arched window, moon, banner
  roundRect(c, 36, 44, 118, 164, 56, '#1d2440');
  c.strokeStyle = '#241a33'; c.lineWidth = 8;
  c.beginPath(); c.roundRect(36, 44, 118, 164, 56); c.stroke();
  line(c, 95, 44, 95, 208, '#241a33', 5);
  circle(c, 122, 88, 19, '#fff3c9'); circle(c, 134, 80, 16, '#1d2440');
  for (let i = 0; i < 9; i++) circle(c, 50 + (i * 31) % 92, 64 + (i * 43) % 126, 1.9, '#ffe9a8');
  if (mut.has('window-comet')) {
    circle(c, 66, 150, 6, '#c9f2ff');
    poly(c, [[66, 150], [42, 128], [50, 142], [62, 158]], 'rgba(160,220,255,0.7)');
  }
  signBoard(c, 196, 48, 252, 44, '#7a2e35', mut.has('banner-vale') ? 'VALE & VESPER' : 'VESPER & VALE', '#ffe9a8', 26);
  bunting(c, 180, 104, 470, 104, ['#e74c3c', '#f2c14e', '#37b6a2', '#e88bb0'], 10);
  clockFace(c, 516, 84, 32, mut.has('clock-twelve') ? 0 : (6 / 12) * Math.PI * 2, 0);
  // the great press
  rect(c, 196, 330, 220, 18, '#2c2c3a');
  rect(c, 212, 348, 16, 62, '#2c2c3a'); rect(c, 384, 348, 16, 62, '#2c2c3a');
  rect(c, 226, 196, 18, 140, '#4a4468'); rect(c, 368, 196, 18, 140, '#4a4468');
  rect(c, 214, 178, 184, 26, '#5a5280');
  line(c, 306, 204, 306, 262, '#c9ccd4', 12);
  roundRect(c, 252, 262, 108, 26, 6, '#8a93b8');
  // printed sheet on the bed: a little harbor, star lies
  roundRect(c, 232, 292, 148, 40, 4, '#fff6e0');
  circle(c, 262, 308, 11, '#f2a541');
  poly(c, [[286, 330], [316, 302], [346, 330]], '#2a7f9e');
  if (mut.has('poster-star')) star(c, 356, 306, 12, '#c0392b');
  else star(c, 356, 306, 7, '#f2c14e');
  // gear wheel (spokes lie)
  const gear = (x, y, r, spokes) => {
    circle(c, x, y, r, '#c9a24a');
    circle(c, x, y, r * 0.62, '#3a2a44');
    for (let i = 0; i < spokes; i++) {
      const a = (i / spokes) * Math.PI * 2;
      line(c, x, y, x + Math.cos(a) * r * 0.92, y + Math.sin(a) * r * 0.92, '#c9a24a', 9);
      circle(c, x + Math.cos(a) * r, y + Math.sin(a) * r, 8, '#c9a24a');
    }
    circle(c, x, y, 10, '#8a6a2a');
  };
  gear(452, 252, 46, mut.has('gear-spokes') ? 5 : 6);
  gear(514, 330, 32, 6);
  line(c, 452, 252, 514, 330, 'rgba(201,162,74,0.5)', 5);
  // ink bottles (count + colour lie)
  const bottles = mut.has('bottle-extra') ? 5 : 4;
  const inkCols = ['#2a6fdb', '#c0392b', '#1f9e6b', '#8e44ad', '#f2a541'];
  for (let i = 0; i < bottles; i++) jar(c, 44 + i * 40, 356, 28, 40, inkCols[i], '#2c2c3a');
  rect(c, 32, 396, 228, 12, '#33241a');
  // paper stack (height lies)
  const sheets = mut.has('paper-tall') ? 9 : 6;
  for (let i = 0; i < sheets; i++) {
    roundRect(c, 448 + (i % 2) * 4, 392 - i * 7, 92, 9, 3, i % 2 ? '#f4ead8' : '#fff6e0');
  }
  // lamp, cat on the press, key on a hook
  lampPost(c, 168, 410, !mut.has('lamp-out'));
  cat(c, 306, 166, 0.72, '#17171f');
  if (!mut.has('key-gone')) {
    circle(c, 516, 168, 13, 'rgba(0,0,0,0)');
    c.strokeStyle = '#f2c14e'; c.lineWidth = 6;
    c.beginPath(); c.arc(516, 166, 12, 0, Math.PI * 2); c.stroke();
    line(c, 516, 178, 516, 214, '#f2c14e', 7);
    line(c, 516, 202, 532, 202, '#f2c14e', 6);
    line(c, 516, 214, 530, 214, '#f2c14e', 6);
  }
  // shelf of finished twins
  rect(c, 36, 248, 128, 10, '#33241a');
  for (let i = 0; i < 3; i++) {
    roundRect(c, 44 + i * 42, 206, 34, 42, 3, '#fff6e0');
    circle(c, 61 + i * 42, 220, 8, ['#f2a541', '#37b6a2', '#e88bb0'][i]);
    poly(c, [[48 + i * 42, 244], [61 + i * 42, 228], [74 + i * 42, 244]], '#5a7a4a');
  }
  person(c, 120, 410, 0.88, '#7a2e35', '#f2c14e');
}
