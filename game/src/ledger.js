// ledger.js — the Twin Ledger itself: the 12 plates, every one of the
// 96 differences with its click circle and the line written into the
// book when it is found. Counts per plate: 7+7+8+7+8+8+8+8+8+9+9+9 = 96.

import {
  paintHarborDawn, paintNightMarket, paintClockworkStation, paintGreenhouse,
} from './plates-harbor-town.js';
import {
  paintMountainPost, paintBakeryWindow, paintObservatory, paintAquarium,
} from './plates-mountain-sea.js';
import {
  paintCircusYard, paintLibraryNook, paintDesertCaravan, paintVespersWorkshop,
} from './plates-finale.js';

const d = (id, x, y, r, label) => ({ id, x, y, r, label });

export const PLATES = [
  {
    name: 'Harbor Dawn', place: 'Vesper Quay, 6:04', seconds: 150, paint: paintHarborDawn,
    diffs: [
      d('lamp-green', 78, 96, 40, 'the lighthouse lamp turned green'),
      d('sun-rays', 452, 96, 74, 'the sun lost its rays'),
      d('extra-gull', 150, 150, 38, 'a fourth gull joined the dawn'),
      d('sail-stripe', 322, 285, 40, 'the red stripe left the sail'),
      d('flag-blue', 316, 237, 36, 'the pennant turned blue'),
      d('buoy-gone', 490, 378, 42, 'the buoy sank without a splash'),
      d('crate-extra', 174, 410, 42, 'a fourth crate appeared on the quay'),
    ],
  },
  {
    name: 'Night Market', place: 'Lantern Row, 21:17', seconds: 150, paint: paintNightMarket,
    diffs: [
      d('moon-full', 498, 66, 42, 'the crescent moon filled itself in'),
      d('lantern-teal', 196, 182, 40, 'the amber lantern turned teal'),
      d('jar-missing', 188, 377, 40, 'one pickle jar walked away'),
      d('noodle-bowl', 132, 336, 42, 'a bowl of noodles served itself'),
      d('awning-purple', 450, 255, 46, 'the tea awning turned purple'),
      d('sign-star', 486, 309, 38, 'a gold star joined the tea sign'),
      d('cat-gone', 308, 428, 42, 'the market cat slipped off'),
    ],
  },
  {
    name: 'Clockwork Station', place: 'Platform 4, 4:00', seconds: 165, paint: paintClockworkStation,
    diffs: [
      d('clock-seven', 290, 118, 40, 'the station clock jumped to seven'),
      d('sign-nine', 342, 186, 42, 'Platform 4 renamed itself Platform 9'),
      d('window-dark', 274, 345, 40, 'one carriage window went dark'),
      d('train-stripe', 266, 376, 44, 'the train stripe blushed pink'),
      d('steam-gone', 526, 282, 48, 'the steam vanished from the engine'),
      d('case-purple', 516, 369, 42, 'the suitcase turned purple'),
      d('pigeon', 170, 440, 40, 'a pigeon claimed the platform'),
      d('lamp-out', 44, 308, 42, 'the platform lamp went out'),
    ],
  },
  {
    name: 'The Greenhouse', place: 'Vale Glasshouse, noon', seconds: 150, paint: paintGreenhouse,
    diffs: [
      d('pane-cracked', 356, 312, 42, 'a glass pane cracked itself'),
      d('flower-blue', 460, 410, 42, 'one flower bloomed blue'),
      d('pot-extra', 342, 368, 42, 'a fourth fern pot sprouted'),
      d('can-gone', 490, 410, 44, 'the watering can wandered off'),
      d('butterfly', 133, 198, 42, 'a butterfly moved in'),
      d('bee-gone', 470, 164, 40, 'the bee clocked out early'),
      d('fern-sign', 290, 211, 46, 'the FERNS sign now reads PALMS'),
    ],
  },
  {
    name: 'Mountain Post', place: 'Vale Pass, first snow', seconds: 180, paint: paintMountainPost,
    diffs: [
      d('bright-star', 478, 74, 40, 'one star doubled its shine'),
      d('smoke-gone', 362, 172, 46, 'the chimney smoke stopped'),
      d('window-dark', 234, 310, 40, 'the left cabin window went dark'),
      d('flag-red', 476, 253, 42, 'the post flag turned red'),
      d('pine-extra', 168, 360, 44, 'a new pine grew by the cabin'),
      d('scarf-green', 96, 400, 44, 'the snowman changed his scarf'),
      d('sled-teal', 444, 420, 46, 'the sled was repainted teal'),
      d('sign-flipped', 204, 374, 46, 'the VALE signpost turned around'),
    ],
  },
  {
    name: 'Bakery Window', place: 'Crumb Lane, 7:30', seconds: 180, paint: paintBakeryWindow,
    diffs: [
      d('sign-cake', 290, 169, 52, 'BAKE & CRUMB became CAKE & CRUMB'),
      d('awning-teal', 290, 226, 48, 'the awning stripes turned teal'),
      d('cherry-gone', 176, 270, 40, 'the cherry left the cake'),
      d('croissant-extra', 352, 322, 40, 'a fourth croissant baked itself'),
      d('jar-green', 335, 369, 40, 'the jam jar turned green'),
      d('clock-eight', 443, 301, 40, 'the door clock struck eight'),
      d('cat-gone', 332, 292, 42, 'the window cat left its post'),
      d('loaf-missing', 536, 348, 42, 'one loaf left the cart'),
    ],
  },
  {
    name: 'The Observatory', place: 'Vesper Hill, midnight', seconds: 180, paint: paintObservatory,
    diffs: [
      d('planet-teal', 468, 104, 52, 'the ringed planet turned teal'),
      d('comet', 172, 84, 46, 'a comet crashed the chart'),
      d('star-extra', 246, 142, 40, 'the middle star swelled'),
      d('scope-low', 348, 196, 48, 'the telescope drooped'),
      d('dome-window', 263, 364, 40, 'one dome window went dark'),
      d('lamp-out', 162, 344, 42, 'the hill lamp went out'),
      d('book-purple', 462, 405, 42, 'one field book turned purple'),
      d('owl-gone', 520, 348, 42, 'the owl left the pine'),
    ],
  },
  {
    name: 'The Aquarium', place: 'The deep tank, feeding time', seconds: 180, paint: paintAquarium,
    diffs: [
      d('fish-green', 232, 92, 42, 'the pink fish turned green'),
      d('turtle-gone', 300, 262, 52, 'the turtle swam out of frame'),
      d('bubbles-extra', 408, 168, 58, 'three extra bubbles rose'),
      d('weed-tall', 512, 300, 46, 'the seaweed grew taller'),
      d('coral-purple', 452, 392, 46, 'the coral turned purple'),
      d('starfish-blue', 330, 438, 40, 'the starfish turned blue'),
      d('shell-gone', 206, 430, 40, 'the shell buried itself'),
      d('chest-open', 394, 386, 48, 'the treasure chest opened itself'),
    ],
  },
  {
    name: 'Circus Yard', place: 'The travelling big top', seconds: 195, paint: paintCircusYard,
    diffs: [
      d('flag-teal', 313, 109, 42, 'the tent flag turned teal'),
      d('ticket-nine', 342, 215, 40, 'tickets rose from 5 to 9'),
      d('balloon-green', 112, 138, 44, 'the blue balloon turned green'),
      d('ball-extra', 478, 282, 50, 'the juggler gained a fourth ball'),
      d('drum-blue', 478, 385, 46, 'the drum was repainted blue'),
      d('hoop-red', 112, 414, 42, 'the hoop turned red'),
      d('dog-gone', 372, 420, 46, 'the circus dog ran off'),
      d('grass-star', 300, 436, 40, 'a gold star landed on the grass'),
    ],
  },
  {
    name: 'Library Nook', place: 'The quiet corner', seconds: 210, paint: paintLibraryNook,
    diffs: [
      d('book-gold', 87, 220, 42, 'one spine turned to gold'),
      d('window-star', 264, 104, 40, 'a star appeared in the window'),
      d('clock-three', 290, 272, 44, 'the nook clock jumped to three'),
      d('picture-boat', 110, 322, 48, 'the painting became a seascape'),
      d('tail-down', 214, 350, 44, 'the chair cat lowered its tail'),
      d('shade-teal', 356, 312, 44, 'the lamp shade turned teal'),
      d('globe-island', 478, 370, 46, 'a new island rose on the globe'),
      d('steam-gone', 131, 340, 42, 'the tea stopped steaming'),
      d('leaf-extra', 422, 340, 44, 'the plant grew a fifth leaf'),
    ],
  },
  {
    name: 'Desert Caravan', place: 'The Vale crossing, dusk', seconds: 210, paint: paintDesertCaravan,
    diffs: [
      d('sun-plain', 96, 88, 68, 'the sun lost its halo'),
      d('bird-extra', 410, 122, 40, 'a third bird crossed the dusk'),
      d('tent-flag', 471, 225, 42, 'the tent flag turned teal'),
      d('lantern-out', 408, 356, 42, 'the tent lantern went out'),
      d('blanket-blue', 178, 314, 48, 'the camel blanket turned blue'),
      d('dates-extra', 95, 286, 44, 'two extra dates ripened'),
      d('cactus-flower', 529, 338, 42, 'the cactus flower vanished'),
      d('jar-teal', 364, 416, 40, 'the small jar turned teal'),
      d('rug-star', 263, 436, 42, 'a star was woven into the rug'),
    ],
  },
  {
    name: "Vesper's Workshop", place: 'Where the twins are printed', seconds: 225, paint: paintVespersWorkshop,
    diffs: [
      d('window-comet', 66, 146, 42, 'a comet crossed the workshop window'),
      d('banner-vale', 322, 70, 54, 'VESPER & VALE swapped names'),
      d('clock-twelve', 516, 84, 44, 'the workshop clock struck twelve'),
      d('poster-star', 356, 306, 40, 'the printed star grew and reddened'),
      d('gear-spokes', 452, 252, 52, 'the great gear lost a spoke'),
      d('bottle-extra', 224, 376, 44, 'a fifth ink bottle appeared'),
      d('paper-tall', 494, 368, 48, 'the paper stack grew taller'),
      d('lamp-out', 192, 326, 42, 'the workshop lamp went out'),
      d('key-gone', 516, 190, 44, 'the brass key left its hook'),
    ],
  },
];

export const TOTAL_DIFFS = PLATES.reduce((sum, p) => sum + p.diffs.length, 0);

export const MODES = [
  { id: 'story', name: 'STORY', blurb: 'the ink dries: beat the plate timer' },
  { id: 'zen', name: 'ZEN', blurb: 'no timer, no penalty, just the hunt' },
  { id: 'rush', name: 'RUSH', blurb: '60 seconds a plate, wrong stamps burn 5' },
];

export function plateSeconds(plate, modeId) {
  if (modeId === 'zen') return Infinity;
  if (modeId === 'rush') return 60;
  return plate.seconds;
}
