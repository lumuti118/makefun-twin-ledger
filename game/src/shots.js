// shots.js — screenshot staging (?shot=cover|hint|aquarium|complete).
// Each shot puts the real game into a mid-hunt state a player reaches:
// brass rings on the finds, several lies still unfound, the REMAINING
// counter counting them, and the ledger naming what was written.

export function stageShot(state, name, startPlate) {
  const set = (plateIndex, foundIds, extra) => {
    startPlate(plateIndex);
    state.found = new Set(foundIds);
    Object.assign(state, extra);
    state.screen = 'play';
  };
  if (name === 'cover') {
    // Night Market, 4 of 7 written, 3 lies left, streak running.
    set(1, ['moon-full', 'lantern-teal', 'awning-purple', 'sign-star'], {
      score: 1450, streak: 4, bestStreak: 4, wrong: 1, hints: 0,
      timeLeft: 107, plateStreakBonus: 150,
    });
  } else if (name === 'hint') {
    // Observatory: a hint rings the drooping telescope, one wrong
    // stamp still wet on the left twin, 5 lies left.
    set(6, ['planet-teal', 'comet', 'book-purple'], {
      score: 980, streak: 0, bestStreak: 3, wrong: 2, hints: 1,
      timeLeft: 74, plateStreakBonus: 50,
      hintId: 'scope-low', hintUntil: performance.now() + 60000,
      stamps: [{ panel: 'left', x: 150, y: 368, at: performance.now() }],
    });
  } else if (name === 'aquarium') {
    // The Aquarium, 6 of 8 written, 2 lies left, long streak.
    set(7, ['fish-green', 'bubbles-extra', 'coral-purple', 'starfish-blue', 'shell-gone', 'chest-open'], {
      score: 3260, streak: 6, bestStreak: 6, wrong: 0, hints: 0,
      timeLeft: 96, plateStreakBonus: 375,
    });
  } else if (name === 'complete') {
    // Vesper's Workshop finished: every lie ringed, stars awarded.
    startPlate(11);
    state.found = new Set([
      'window-comet', 'banner-vale', 'clock-twelve', 'poster-star',
      'gear-spokes', 'bottle-extra', 'paper-tall', 'lamp-out', 'key-gone',
    ]);
    Object.assign(state, {
      score: 9840, streak: 9, bestStreak: 9, wrong: 1, hints: 0,
      timeLeft: 58, timeBonus: 290, plateStreakBonus: 900, lastStars: 3,
      screen: 'complete',
    });
    state.stars[11] = 3;
  } else if (name === 'title') {
    startPlate(1);
    state.screen = 'title';
  }
  state.shot = name;
}
