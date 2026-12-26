import { quietEvening } from '../content/quiet-evening';
import { finalReading } from '../content/day-five';
import { leoDecision } from '../content/day-four-leo';
import { preparationEvening } from '../content/preparation-evening';
import { maraDecision } from '../content/day-four-mara';
import { irisDecision } from '../content/day-four-iris';
import { bookClub } from '../content/book-club';
import { noraVisit } from '../content/nora';
import { thomasVisit } from '../content/thomas';
import { eleanorVisit } from '../content/eleanor';
import { leoVisit } from '../content/leo';
import { annaVisit } from '../content/anna';
import { irisVisit } from '../content/iris';
import { millerVisit } from '../content/first-day';
import { maraVisit } from '../content/mara';
import { firstEvening } from '../content/evening';
import {
  availableOptions,
  selectOption,
  startDialogue,
  type DialogueState,
  type DialogueStory,
} from './dialogue';

export type ChapterStage =
  | 'miller'
  | 'mara'
  | 'evening'
  | 'complete'
  | 'iris'
  | 'anna'
  | 'leo'
  | 'day2-complete'
  | 'eleanor'
  | 'thomas'
  | 'nora'
  | 'book-club'
  | 'quiet-evening'
  | 'day3-complete'
  | 'day4-iris'
  | 'day4-mara'
  | 'day4-leo'
  | 'day4-evening'
  | 'day4-complete'
  | 'day5-reading'
  | 'season-complete';
const stages: readonly ChapterStage[] = ['miller', 'mara', 'evening', 'complete'];

export interface ChapterState {
  readonly stage: ChapterStage;
  readonly dialogue: DialogueState;
  readonly flags: readonly string[];
}

export const stageStory = (stage: ChapterStage): DialogueStory => {
  switch (stage) {
    case 'miller':
      return millerVisit;
    case 'mara':
      return maraVisit;
    case 'evening':
      return firstEvening;
    case 'complete':
      return firstEvening;
    case 'iris':
      return irisVisit;
    case 'anna':
      return annaVisit;
    case 'leo':
    case 'day2-complete':
      return leoVisit;
    case 'eleanor':
      return eleanorVisit;
    case 'thomas':
      return thomasVisit;
    case 'quiet-evening':
      return quietEvening;
    case 'book-club':
    case 'day3-complete':
      return bookClub;
    case 'day4-iris':
      return irisDecision;
    case 'day4-mara':
      return maraDecision;
    case 'day4-evening':
      return preparationEvening;
    case 'day4-leo':
    case 'day4-complete':
      return leoDecision;
    case 'day5-reading':
    case 'season-complete':
      return finalReading;
    case 'nora':
      return noraVisit;
  }
};

export const startChapter = (): ChapterState => ({
  stage: 'miller',
  dialogue: startDialogue(millerVisit),
  flags: [],
});

export function chooseChapterOption(state: ChapterState, id: string): ChapterState {
  if (
    state.stage === 'complete' ||
    state.stage === 'day2-complete' ||
    state.stage === 'day3-complete' ||
    state.stage === 'day4-complete' ||
    state.stage === 'season-complete'
  )
    throw new Error('Chapter segment completed');
  const next = selectOption(stageStory(state.stage), state.dialogue, id);
  return { ...state, dialogue: next, flags: [...new Set([...state.flags, ...next.flags])] };
}

export function advanceChapter(state: ChapterState): ChapterState {
  if (
    state.stage === 'complete' ||
    state.stage === 'day2-complete' ||
    state.stage === 'day3-complete'
  )
    return state;
  if (!['miller', 'mara', 'evening'].includes(state.stage)) {
    throw new Error('Use the explicit Day 2 transitions');
  }
  if (availableOptions(stageStory(state.stage), state.dialogue).length > 0) {
    throw new Error('Finish the conversation before continuing');
  }
  const nextStage = stages[stages.indexOf(state.stage) + 1];
  if (!nextStage) throw new Error('Invalid chapter stage');
  const flags = [...new Set([...state.flags, ...state.dialogue.flags])];
  return {
    ...state,
    stage: nextStage,
    flags,
    dialogue: { ...startDialogue(stageStory(nextStage)), flags },
  };
}

/** Explicitly begin Day 2, preserving discoveries and consent decisions from Day 1. */
export function startSecondDay(state: ChapterState): ChapterState {
  if (state.stage !== 'complete') throw new Error('Finish Day 1 before starting Day 2');
  return { ...state, stage: 'iris', dialogue: { ...startDialogue(irisVisit), flags: state.flags } };
}

/** Finish the current Day 2 sequence after Leo's visit. */
export function finishSecondDay(state: ChapterState): ChapterState {
  if (state.stage !== 'leo') throw new Error('Finish all Day 2 visits first');
  if (availableOptions(leoVisit, state.dialogue).length) throw new Error('Finish the conversation');
  return {
    ...state,
    stage: 'day2-complete',
    flags: [...new Set([...state.flags, ...state.dialogue.flags])],
  };
}

/** Move from the Iris encounter to Anna, retaining Day 1 and Day 2 flags. */
export function advanceSecondDay(state: ChapterState): ChapterState {
  if (state.stage !== 'iris') throw new Error('Finish Day 1 before meeting Anna');
  if (availableOptions(irisVisit, state.dialogue).length)
    throw new Error('Finish the Iris conversation');
  const flags = [...new Set([...state.flags, ...state.dialogue.flags])];
  return { ...state, stage: 'anna', flags, dialogue: { ...startDialogue(annaVisit), flags } };
}

/** Continue Day 2 after Anna's visit. */
export function advanceToLeo(state: ChapterState): ChapterState {
  if (state.stage !== 'anna') throw new Error('Finish Anna first');
  if (availableOptions(annaVisit, state.dialogue).length) throw new Error('Finish Anna first');
  const flags = [...new Set([...state.flags, ...state.dialogue.flags])];
  return { ...state, stage: 'leo', flags, dialogue: { ...startDialogue(leoVisit), flags } };
}

/** Start Day 3 after all Day 2 conversations, retaining world discoveries. */
export function startThirdDay(state: ChapterState): ChapterState {
  if (state.stage !== 'day2-complete') throw new Error('Finish Day 2 first');
  return {
    ...state,
    stage: 'eleanor',
    dialogue: { ...startDialogue(eleanorVisit), flags: state.flags },
  };
}

/** Finish the current Day 3 sequence after Thomas's visit. */
export function finishThirdDay(state: ChapterState): ChapterState {
  if (state.stage !== 'book-club' && state.stage !== 'quiet-evening')
    throw new Error('Finish the evening first');
  if (availableOptions(stageStory(state.stage), state.dialogue).length)
    throw new Error('Finish the conversation');
  return {
    ...state,
    stage: 'day3-complete',
    flags: [...new Set([...state.flags, ...state.dialogue.flags])],
  };
}

/** Advance Day 3 from Eleanor to Thomas without losing previous discoveries. */
export function advanceToThomas(state: ChapterState): ChapterState {
  if (state.stage !== 'eleanor') throw new Error('Finish Eleanor first');
  if (availableOptions(eleanorVisit, state.dialogue).length)
    throw new Error('Finish Eleanor first');
  const flags = [...new Set([...state.flags, ...state.dialogue.flags])];
  return {
    ...state,
    stage: 'thomas',
    flags,
    dialogue: { ...startDialogue(thomasVisit), flags },
  };
}

/** Continue Day 3 from Thomas to Nora, preserving privacy and rumor decisions. */
export function advanceToNora(state: ChapterState): ChapterState {
  if (state.stage !== 'thomas') throw new Error('Finish Thomas first');
  if (availableOptions(thomasVisit, state.dialogue).length) throw new Error('Finish Thomas first');
  const flags = [...new Set([...state.flags, ...state.dialogue.flags])];
  return { ...state, stage: 'nora', flags, dialogue: { ...startDialogue(noraVisit), flags } };
}

/** Gather the community after Nora's visit, without losing previous choices. */
export function startBookClub(state: ChapterState): ChapterState {
  if (state.stage !== 'nora') throw new Error('Finish Nora first');
  if (availableOptions(noraVisit, state.dialogue).length) throw new Error('Finish Nora first');
  return {
    ...state,
    stage: 'book-club',
    flags: [...new Set([...state.flags, ...state.dialogue.flags, 'book_club_started'])],
    dialogue: {
      ...startDialogue(bookClub),
      flags: [...new Set([...state.flags, ...state.dialogue.flags, 'book_club_started'])],
    },
  };
}

/** After the book club, players can still inspect the closed shop for manuscript clues. */
export function exploreAfterBookClub(state: ChapterState): ChapterState {
  if (state.stage !== 'book-club') throw new Error('Finish the book club first');
  if (availableOptions(bookClub, state.dialogue).length)
    throw new Error('Finish the book club first');
  const flags = [...new Set([...state.flags, ...state.dialogue.flags, 'book_club_started'])];
  return {
    ...state,
    stage: 'quiet-evening',
    flags,
    dialogue: { ...startDialogue(quietEvening), flags },
  };
}

/** Leave the evening gathering optional after Nora's conversation. */
export function skipBookClub(state: ChapterState): ChapterState {
  if (state.stage !== 'nora') throw new Error('Finish Nora before deciding about the club');
  if (availableOptions(noraVisit, state.dialogue).length)
    throw new Error('Finish Nora before deciding about the club');
  const flags = [
    ...new Set([
      ...state.flags,
      ...state.dialogue.flags,
      'book_club_skipped',
      'evening_shop_kept_open',
    ]),
  ];
  return {
    ...state,
    stage: 'quiet-evening',
    flags,
    dialogue: { ...startDialogue(quietEvening), flags },
  };
}

/** Begin Day 4 without revealing private correspondence or discarding previous choices. */
export function startFourthDay(state: ChapterState): ChapterState {
  if (state.stage !== 'day3-complete') throw new Error('Finish Day 3 first');
  return {
    ...state,
    stage: 'day4-iris',
    dialogue: { ...startDialogue(irisDecision), flags: state.flags },
  };
}

/** Close the first Day 4 encounter only after the conversation is complete. */
export function finishFourthDay(state: ChapterState): ChapterState {
  if (state.stage !== 'day4-leo') throw new Error('Finish Leo first');
  if (availableOptions(leoDecision, state.dialogue).length)
    throw new Error('Finish the conversation');
  return {
    ...state,
    stage: 'day4-complete',
    flags: [...new Set([...state.flags, ...state.dialogue.flags])],
  };
}

/** After Leo's visit the neighbours help prepare the shop for the reading. */
export function startPreparationEvening(state: ChapterState): ChapterState {
  if (state.stage !== 'day4-leo') throw new Error('Finish Leo first');
  if (availableOptions(leoDecision, state.dialogue).length)
    throw new Error('Finish the conversation');
  const flags = [...new Set([...state.flags, ...state.dialogue.flags])];
  return {
    ...state,
    stage: 'day4-evening',
    flags,
    dialogue: { ...startDialogue(preparationEvening), flags },
  };
}

/** Reach the ordinary Day 4 checkpoint, whose saved node belongs to Leo's story. */
export function finishPreparationEvening(state: ChapterState): ChapterState {
  if (state.stage !== 'day4-evening') throw new Error('Prepare the shop first');
  if (availableOptions(preparationEvening, state.dialogue).length)
    throw new Error('Finish preparing the shop');
  const flags = [...new Set([...state.flags, ...state.dialogue.flags, 'evening_preparation_done'])];
  return {
    ...state,
    stage: 'day4-complete',
    flags,
    dialogue: { node: 'end', flags, history: [], completed: [], pending: [] },
  };
}

/** Meet Mara after Iris has finished, carrying forward every previous decision. */
export function advanceToDayFourMara(state: ChapterState): ChapterState {
  if (state.stage !== 'day4-iris') throw new Error('Finish Iris first');
  if (availableOptions(irisDecision, state.dialogue).length) throw new Error('Finish Iris first');
  const flags = [...new Set([...state.flags, ...state.dialogue.flags])];
  return {
    ...state,
    stage: 'day4-mara',
    flags,
    dialogue: { ...startDialogue(maraDecision), flags },
  };
}

/** Continue Day 4 with Leo after Mara leaves the shop. */
export function advanceToDayFourLeo(state: ChapterState): ChapterState {
  if (state.stage !== 'day4-mara') throw new Error('Finish Mara first');
  if (availableOptions(maraDecision, state.dialogue).length) throw new Error('Finish Mara first');
  const flags = [...new Set([...state.flags, ...state.dialogue.flags])];
  return {
    ...state,
    stage: 'day4-leo',
    flags,
    dialogue: { ...startDialogue(leoDecision), flags },
  };
}

/** Start the community reading on Day 5. */
export function startFifthDay(state: ChapterState): ChapterState {
  if (state.stage !== 'day4-complete') throw new Error('Finish Day 4 first');
  return {
    ...state,
    stage: 'day5-reading',
    dialogue: { ...startDialogue(finalReading), flags: state.flags },
  };
}

/** End the first season only after the final gathering concludes. */
export function finishSeason(state: ChapterState): ChapterState {
  if (state.stage !== 'day5-reading') throw new Error('Finish Day 5 first');
  if (availableOptions(finalReading, state.dialogue).length)
    throw new Error('Finish the final gathering');
  return {
    ...state,
    stage: 'season-complete',
    flags: [...new Set([...state.flags, ...state.dialogue.flags])],
  };
}
