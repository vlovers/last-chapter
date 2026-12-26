import {
  advanceChapter,
  advanceSecondDay,
  advanceToLeo,
  advanceToThomas,
  chooseChapterOption,
  finishSecondDay,
  startChapter,
  startSecondDay,
  startThirdDay,
  type ChapterStage,
  type ChapterState,
} from './chapter';

/**
 * Days 1–3 as an attentive newcomer might play them, up to Thomas's arrival.
 * The real engine makes every step, so the save is one a player could have.
 */
const beforeThomas: readonly (readonly [ChapterStage, readonly string[]])[] = [
  [
    'miller',
    [
      'greet',
      'town',
      'gossip',
      'what-saw',
      'challenge',
      'boundary-order',
      'orchard',
      'leave-orchard',
    ],
  ],
  ['mara', ['hello', 'joke', 'professional', 'station', 'finish-station']],
  [
    'evening',
    [
      'receipt',
      'receipt-back',
      'eleanor-notes',
      'eleanor-history',
      'repair-back',
      'letter',
      'letter-conclude',
      'keep-safe',
    ],
  ],
  ['complete', []],
  ['iris', ['welcome', 'ask-letter', 'letter-respect', 'respect-back']],
  ['anna', ['hello', 'books', 'maps', 'purchase-end']],
  ['leo', ['greet', 'finish']],
  ['day2-complete', []],
  ['eleanor', ['greet', 'timeline', 'timeline-check', 'timeline-back', 'finish']],
];
const next: Partial<Record<ChapterStage, (state: ChapterState) => ChapterState>> = {
  miller: advanceChapter,
  mara: advanceChapter,
  evening: advanceChapter,
  complete: startSecondDay,
  iris: advanceSecondDay,
  anna: advanceToLeo,
  leo: finishSecondDay,
  'day2-complete': startThirdDay,
  eleanor: advanceToThomas,
};

export function thomasVisitStart(): ChapterState {
  return beforeThomas.reduce((state, [stage, choices]) => {
    if (state.stage !== stage) throw new Error('Playtest route left the story at ' + state.stage);
    return next[stage]!(choices.reduce(chooseChapterOption, state));
  }, startChapter());
}
