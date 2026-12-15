// paint-kit.js — the shared brushes. Every plate is drawn with these
// small shape helpers so both twins come from the same hand; a plate
// painter only decides what changes when a difference is switched on.

export function rect(c, x, y, w, h, fill) {
  c.fillStyle = fill; c.fillRect(x, y, w, h);
}
export function roundRect(c, x, y, w, h, r, fill) {
  c.fillStyle = fill; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill();
}
export function circle(c, x, y, r, fill) {
  c.fillStyle = fill; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
}
export function ellipse(c, x, y, rx, ry, fill, rot = 0) {
  c.fillStyle = fill; c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2); c.fill();
}
export function line(c, x1, y1, x2, y2, stroke, width = 3) {
  c.strokeStyle = stroke; c.lineWidth = width; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
}
export function poly(c, points, fill) {
  c.fillStyle = fill; c.beginPath();
  c.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) c.lineTo(points[i][0], points[i][1]);
  c.closePath(); c.fill();
}
export function text(c, str, x, y, size, fill, align = 'center', weight = 'bold') {
  c.fillStyle = fill; c.textAlign = align; c.textBaseline = 'middle';
  c.font = `${weight} ${size}px Georgia, 'Times New Roman', serif`;
  c.fillText(str, x, y);
}
export function skyGradient(c, w, h, top, bottom) {
  const g = c.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, top); g.addColorStop(1, bottom);
  c.fillStyle = g; c.fillRect(0, 0, w, h);
}
export function cloud(c, x, y, s, fill) {
  ellipse(c, x, y, 34 * s, 15 * s, fill);
  ellipse(c, x - 24 * s, y + 5 * s, 24 * s, 11 * s, fill);
  ellipse(c, x + 26 * s, y + 5 * s, 26 * s, 12 * s, fill);
  ellipse(c, x + 2 * s, y - 10 * s, 22 * s, 13 * s, fill);
}
export function star(c, x, y, r, fill) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 === 0 ? r : r * 0.45;
    pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]);
  }
  poly(c, pts, fill);
}
export function pine(c, x, y, s, green = '#1f6b4a', trunk = '#6b4632') {
  rect(c, x - 4 * s, y - 18 * s, 8 * s, 20 * s, trunk);
  poly(c, [[x, y - 96 * s], [x - 30 * s, y - 40 * s], [x + 30 * s, y - 40 * s]], green);
  poly(c, [[x, y - 78 * s], [x - 36 * s, y - 14 * s], [x + 36 * s, y - 14 * s]], green);
}
export function roundTree(c, x, y, s, leaf = '#2e8b57') {
  rect(c, x - 5 * s, y - 44 * s, 10 * s, 46 * s, '#6b4632');
  circle(c, x, y - 74 * s, 36 * s, leaf);
  circle(c, x - 28 * s, y - 52 * s, 24 * s, leaf);
  circle(c, x + 28 * s, y - 52 * s, 24 * s, leaf);
}
export function house(c, x, y, w, h, wall, roof) {
  rect(c, x, y, w, h, wall);
  poly(c, [[x - 10, y], [x + w / 2, y - h * 0.55], [x + w + 10, y]], roof);
  rect(c, x + w / 2 - 13, y + h - 46, 26, 46, '#5a3a28');
  circle(c, x + w / 2 + 7, y + h - 24, 3, '#f2c14e');
  rect(c, x + 12, y + 18, 26, 26, '#ffe9a8');
  rect(c, x + w - 38, y + 18, 26, 26, '#ffe9a8');
  line(c, x + 25, y + 18, x + 25, y + 44, '#8a6a4a', 3);
  line(c, x + w - 25, y + 18, x + w - 25, y + 44, '#8a6a4a', 3);
}
export function lampPost(c, x, y, lit = true, glow = '#ffd873') {
  rect(c, x - 3, y - 92, 6, 92, '#2c2c3a');
  line(c, x, y - 92, x + 20, y - 92, '#2c2c3a', 5);
  circle(c, x + 24, y - 84, 11, lit ? glow : '#5a5a6a');
  if (lit) { c.globalAlpha = 0.25; circle(c, x + 24, y - 84, 24, glow); c.globalAlpha = 1; }
  poly(c, [[x + 10, y - 96], [x + 38, y - 96], [x + 24, y - 108]], '#2c2c3a');
}
export function cat(c, x, y, s, fur = '#3a3a4a', tailUp = true) {
  ellipse(c, x, y, 26 * s, 16 * s, fur);                       // body
  circle(c, x + 24 * s, y - 14 * s, 14 * s, fur);              // head
  poly(c, [[x + 14 * s, y - 24 * s], [x + 18 * s, y - 38 * s], [x + 24 * s, y - 25 * s]], fur);
  poly(c, [[x + 26 * s, y - 26 * s], [x + 32 * s, y - 38 * s], [x + 34 * s, y - 23 * s]], fur);
  circle(c, x + 28 * s, y - 15 * s, 2.4 * s, '#ffd873');       // eye
  const ty = tailUp ? y - 34 * s : y + 6 * s;
  c.strokeStyle = fur; c.lineWidth = 7 * s; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - 24 * s, y - 4 * s);
  c.quadraticCurveTo(x - 44 * s, y - 10 * s, x - 40 * s, ty); c.stroke();
  rect(c, x - 16 * s, y + 10 * s, 8 * s, 14 * s, fur);
  rect(c, x + 10 * s, y + 10 * s, 8 * s, 14 * s, fur);
}
export function bird(c, x, y, s, fill = '#2c2c3a') {
  c.strokeStyle = fill; c.lineWidth = 3.4 * s; c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x - 16 * s, y); c.quadraticCurveTo(x - 6 * s, y - 10 * s, x, y);
  c.quadraticCurveTo(x + 6 * s, y - 10 * s, x + 16 * s, y);
  c.stroke();
}
export function flower(c, x, y, s, petal, center = '#f2c14e') {
  line(c, x, y, x, y - 26 * s, '#2e8b57', 3.4 * s);
  ellipse(c, x - 8 * s, y - 12 * s, 8 * s, 4 * s, '#2e8b57', -0.6);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    circle(c, x + Math.cos(a) * 9 * s, y - 32 * s + Math.sin(a) * 9 * s, 7.5 * s, petal);
  }
  circle(c, x, y - 32 * s, 6 * s, center);
}
export function bunting(c, x1, y1, x2, y2, colors, n = 9) {
  c.strokeStyle = 'rgba(40,30,20,0.65)'; c.lineWidth = 2.4;
  c.beginPath(); c.moveTo(x1, y1);
  c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 34, x2, y2); c.stroke();
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + 34) + t * t * y2;
    poly(c, [[x - 10, y], [x + 10, y], [x, y + 20]], colors[i % colors.length]);
  }
}
export function stripedAwning(c, x, y, w, h, a, b, stripes = 8) {
  const sw = w / stripes;
  for (let i = 0; i < stripes; i++) rect(c, x + i * sw, y, sw + 1, h, i % 2 ? a : b);
  for (let i = 0; i < stripes; i++) circle(c, x + i * sw + sw / 2, y + h, sw / 2, i % 2 ? a : b);
}
export function clockFace(c, x, y, r, hourAngle, minAngle, face = '#fff6e0') {
  circle(c, x, y, r, face);
  c.strokeStyle = '#5a3a28'; c.lineWidth = 4;
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(c, x + Math.sin(a) * (r - 7), y - Math.cos(a) * (r - 7), 2.2, '#5a3a28');
  }
  line(c, x, y, x + Math.sin(hourAngle) * r * 0.5, y - Math.cos(hourAngle) * r * 0.5, '#2c2c3a', 5);
  line(c, x, y, x + Math.sin(minAngle) * r * 0.78, y - Math.cos(minAngle) * r * 0.78, '#2c2c3a', 3.4);
  circle(c, x, y, 4, '#c0392b');
}
export function jar(c, x, y, w, h, fill, lid = '#8a6a4a') {
  roundRect(c, x, y, w, h, 6, fill);
  rect(c, x - 2, y - 8, w + 4, 10, lid);
  c.globalAlpha = 0.35; rect(c, x + 5, y + 6, 6, h - 14, '#ffffff'); c.globalAlpha = 1;
}
export function bookRow(c, x, y, colors, w = 16, h = 52) {
  colors.forEach((col, i) => {
    rect(c, x + i * (w + 3), y - h, w, h, col);
    rect(c, x + i * (w + 3) + 3, y - h + 7, w - 6, 4, 'rgba(255,240,200,0.8)');
  });
}
export function lantern(c, x, y, s, body, lit = true) {
  line(c, x, y - 34 * s, x, y - 16 * s, '#2c2c3a', 3);
  ellipse(c, x, y, 17 * s, 21 * s, body);
  c.strokeStyle = 'rgba(60,30,10,0.45)'; c.lineWidth = 2;
  for (const dx of [-11, 0, 11]) {
    c.beginPath(); c.ellipse(x, y, Math.abs(dx) * s + 3, 21 * s, 0, 0, Math.PI * 2); c.stroke();
  }
  rect(c, x - 9 * s, y - 24 * s, 18 * s, 6 * s, '#8a6a2a');
  rect(c, x - 9 * s, y + 18 * s, 18 * s, 6 * s, '#8a6a2a');
  line(c, x, y + 24 * s, x, y + 38 * s, '#c0392b', 3.4 * s);
  if (lit) { c.globalAlpha = 0.22; circle(c, x, y, 34 * s, '#ffd873'); c.globalAlpha = 1; }
}
export function person(c, x, y, s, coat, hat) {
  circle(c, x, y - 62 * s, 13 * s, '#f2c9a0');                 // head
  rect(c, x - 16 * s, y - 78 * s, 32 * s, 7 * s, hat);         // hat brim
  rect(c, x - 10 * s, y - 94 * s, 20 * s, 17 * s, hat);        // hat top
  poly(c, [[x - 15 * s, y], [x - 11 * s, y - 50 * s], [x + 11 * s, y - 50 * s], [x + 15 * s, y]], coat);
  line(c, x - 11 * s, y - 44 * s, x - 24 * s, y - 20 * s, coat, 8 * s);
  line(c, x + 11 * s, y - 44 * s, x + 24 * s, y - 20 * s, coat, 8 * s);
}
export function signBoard(c, x, y, w, h, board, str, ink = '#fff6e0', size = 22) {
  roundRect(c, x, y, w, h, 8, board);
  c.strokeStyle = 'rgba(255,246,224,0.75)'; c.lineWidth = 2.4;
  c.beginPath(); c.roundRect(x + 5, y + 5, w - 10, h - 10, 6); c.stroke();
  text(c, str, x + w / 2, y + h / 2 + 1, size, ink);
}
