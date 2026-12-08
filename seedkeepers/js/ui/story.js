


// seeds, genetics, bets and the garden; no cultural or ceremonial material is used for either character.

import { LOT_CAP } from '../core/model.js';
import { GARDEN } from '../edition.js';

export const NAMES = { guide: 'Garden notes' };
export const SCENE_STATUS = 'Test-candidate dialogue: review required.';

const L = (mood, text) => ({ who: 'guide', mood, text });
const E = (mood, text) => ({ who: 'guide', mood, text });
const OPEN_QUESTION = {
  1: ['corn grew from a smooth kernel', 'wrinkled kernels', 'Sweet'],
  2: ['bean has a stem that keeps growing', 'a stem that stops in flowers', 'Determinate'],
  3: ['squash has dark young fruit', 'light young fruit', 'Light'],
};

export const SCENES = {};

const BET = {};

const LABEL = {};

const REACTIONS = {};

export const PREDICTION_LINES = { match: [], miss: [], unsure: [] };

// Deterministic variety: the same harvest always shows the same line.
export function predictionLine(kind, seed) {
  return null;

}


export function scenesFor(events, state) {
  return [];

}

export function allScenes() {
  return [...Object.values(SCENES), ...Object.values(BET).map(lines => ({ lines })), ...Object.values(LABEL).map(lines => ({ lines })),
    { lines: Object.values(REACTIONS) }, { lines: [...PREDICTION_LINES.match, ...PREDICTION_LINES.miss, ...PREDICTION_LINES.unsure] }];
}


export function replayableScenes(state) {
  return [];

}

// What each requester says on the open request card.
export const REQUEST_LINES = [{ who: 'guide', mood: 'smile', text: '' }, { who: 'guide', mood: 'skeptical', text: '' }, { who: 'guide', mood: 'laugh', text: '' }, { who: 'guide', mood: 'thinking', text: '' }, { who: 'guide', mood: 'excited', text: '' }];

// The single most useful nudge right now, in a character's voice. Uses only what the player can see.
export function hintFor(s, opts = {}) {
  const hint = hintVoiced(s, opts);
  // Garden edition: the same hint text in a neutral voice (every hint is about plots, water or the shelf).
  return (hint) ? { ...hint, who: 'guide' } : hint;
}

function hintVoiced(s, { tutorialOn = false } = {}) {
  if (tutorialOn) return null;
  const plots = s.plots.map((pl, i) => [pl, i]).filter(([pl]) => pl);
  const plantOf = pl => s.plants.find(p => p.id === pl.plantId);
  const ripe = pl => { const p = plantOf(pl); const pol = pl.pollination; return p.crop === 1 ? !!pol && pol.ticks === 2 : p.crop === 2 ? pl.age === 5 : !!pol && pol.ticks === 3; };
  const ripeN = plots.filter(([pl]) => ripe(pl)).length;
  // A ripe corn ear can fill two shelf spaces (smooth and wrinkled). From the visible shelf count only,
  // say when there may be no room, rather than pointing at a Harvest all ready the game would refuse.
  if (ripeN && s.lots.length >= LOT_CAP - 1) return L('thinking', `${ripeN === 1 ? 'Something is' : `${ripeN} plants are`} ripe, but the seed shelf is full. Compost a lot or two, then Harvest all ready. Ripe plants wait without water.`);
  if (ripeN) return L('smile', `${ripeN === 1 ? 'Something is' : `${ripeN} plants are`} ripe. Harvest all ready gathers them, and they wait without water.`);
  for (const [pl, i] of plots) {
    const p = plantOf(pl);
    if (p.crop === 1 && pl.age === 3 && pl.earBagged && !pl.pollination) return E('thinking', `Plot ${i + 1}'s bagged ear is waiting. Collect pollen and pollinate it this morning; pollen won't keep overnight.`);
    if (p.crop === 3 && pl.femalePhase === 'open' && pl.budTaped && !pl.pollination) return L('surprised', `Plot ${i + 1}'s taped flower is open. Pollinate it today or it will wither.`);
    if (p.crop === 2 && pl.age === 2 && !pl.pollination) return E('smile', `Plot ${i + 1}'s bean is at buds. Cross it now if you like; otherwise it pollinates itself when it flowers.`);
    if (p.crop === 1 && pl.age === 2 && !pl.earBagged) return E('thinking', `Plot ${i + 1}'s ear is forming. Bag it now if you want to choose its father; tomorrow the wind decides.`);
    if (p.crop === 3 && pl.femalePhase === 'bud' && !pl.budTaped) return L('thinking', `Plot ${i + 1} has a female bud. Tape it if you want to choose the pollen yourself.`);
  }
  const thirsty = plots.filter(([pl]) => !ripe(pl) && pl.wateredAt !== s.morning && !(pl.mulched && pl.wateredAt === s.morning - 1)).length;
  if (thirsty && s.waterUsed < 6) return L('smile', `${thirsty} ${thirsty === 1 ? 'plant still needs' : 'plants still need'} water this morning. Unwatered plants just wait.`);
  if (s.lots.length >= 110) return L('thinking', 'The seed shelf is nearly full. Compost lots you no longer need so harvests have room.');
  // Nothing urgent: suggest an open question from what the player knows (a dominant look, carrier or not unknown).
  for (const [pl, i] of plots) {
    const p = plantOf(pl);
    if (!p.observed || p.possibilities !== 3 || pl.pollination) continue; // 3 = could be AA or Aa; not yet crossed
    const [what, rec, line] = OPEN_QUESTION[p.crop];
    return E('thinking', `Here's an open question: plot ${i + 1}'s ${what}, but it might hide a recessive copy. Cross it with a ${line} plant. If any of its offspring show ${rec}, it was a carrier.`);
  }
  if (plots.length < 9 && s.lots.some(l => s.unlocked[l.crop - 1])) return L('smile', 'There is room in the garden. Plant something from your shelf.');
  return null;
}
