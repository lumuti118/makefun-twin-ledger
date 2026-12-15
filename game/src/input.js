// input.js — mouse and keyboard for the spotter: turning a click on
// either twin into panel coordinates, hit-testing the ledger's
// difference circles, and the button / key map.

import { PANEL_LEFT, PANEL_RIGHT, BUTTONS, VIEW_W, VIEW_H } from './hud.js';

export function canvasPoint(canvas, event) {
  const box = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - box.left) / box.width) * VIEW_W,
    y: ((event.clientY - box.top) / box.height) * VIEW_H,
  };
}

export function panelAt(point) {
  for (const [name, panel] of [['left', PANEL_LEFT], ['right', PANEL_RIGHT]]) {
    if (point.x >= panel.x && point.x <= panel.x + panel.w
      && point.y >= panel.y && point.y <= panel.y + panel.h) {
      return { name, panel, localX: point.x - panel.x, localY: point.y - panel.y };
    }
  }
  return null;
}

export function buttonAt(point) {
  return BUTTONS.find((b) => point.x >= b.x && point.x <= b.x + b.w
    && point.y >= b.y && point.y <= b.y + b.h) ?? null;
}

// The nearest unfound difference whose circle holds the click, or null.
// Circles are generous (r 40-54) so a fair spot always counts.
export function differenceAt(plate, found, localX, localY) {
  let best = null;
  let bestDist = Infinity;
  for (const diff of plate.diffs) {
    if (found.has(diff.id)) continue;
    const dist = Math.hypot(diff.x - localX, diff.y - localY);
    if (dist <= diff.r && dist < bestDist) { best = diff; bestDist = dist; }
  }
  return best;
}

export const KEY_ACTIONS = {
  h: 'hint', p: 'pause', r: 'restart', m: 'mode', s: 'sound',
  ' ': 'advance', enter: 'advance',
  arrowright: 'next-plate', arrowleft: 'prev-plate',
};

export function keyAction(event) {
  return KEY_ACTIONS[event.key.toLowerCase()] ?? null;
}
