import { afterEach, describe, expect, it, vi } from 'vitest';
import { books } from '../src/content/books';
import {
  thomasBookNodes,
  thomasBooks,
  thomasFinaleNodes,
  thomasReturnNodes,
  type ThomasBook,
} from '../src/content/thomas-book';
import { currentNode, startDialogue } from '../src/game/dialogue';
import { stageStory, startChapter, type ChapterStage } from '../src/game/chapter';
import { seasonEnding } from '../src/game/endings';
import { gatheringOptionIds, gatheringPlace, gatheringPlaces } from '../src/game/gathering-places';
import { decodeSave, encodeSave, SAVE_KEY } from '../src/game/save';
import { FiveDayStory } from '../src/phaser/five-day-story';
import journeys from './fixtures/production-v2-journeys.json';
import { reveal, visibleReplies } from './helpers/browse-choices';

afterEach(() => vi.unstubAllGlobals());

function game() {
  const values = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => void values.set(key, value),
    removeItem: (key: string) => void values.delete(key),
  });
  let story = new FiveDayStory();
  return {
    get story() {
      return story;
    },
    flags: () => decodeSave(values.get(SAVE_KEY)!)!.flags,
    /** Every answer is followed by a reload, as if the player closed the tab. */
    play(...ids: string[]) {
      for (const id of ids) {
        expect(reveal(story, id), `${story.stage}: ${id}`).toBe(true);
        story.choose(id);
        story = new FiveDayStory();
      }
      return story.open().text;
    },
    playUntil(stage: ChapterStage) {
      while (story.stage !== stage)
        this.play(...(journeys.common as Record<string, string[]>)[story.stage]!);
    },
  };
}

/** One complete season; returns what the player reads because of the book. */
function season(book: ThomasBook | null, manner: 'explain' | 'wrap', answer: string) {
  const run = game();
  run.playUntil('thomas');
  run.play('greet', 'thomas-envelope', 'thomas-envelope-leave');
  if (book)
    run.play(
      'thomas-order',
      `thomas-give-${book}`,
      `thomas-book-${manner}`,
      manner === 'explain' ? 'thomas-book-explained-back' : 'thomas-book-wrapped-back',
    );
  run.play('finish', '__advance');
  run.playUntil('day4-evening');
  run.play('prep-start');
  const thomas = run.play(book ? 'thomas-return' : 'thomas-no-book');
  run.play(answer);
  if (answer === 'thomas-return-sorry') run.play('thomas-return-sorry-back');
  const anna = book ? run.play('anna-after-book') : '';
  if (book) run.play('anna-after-book-back');
  run.play('prep-close');
  const closing = run.story.open().text;
  run.play('__advance', '__advance', 'open');
  const offered = visibleReplies(run.story);
  const finale = book ? run.play('final-thomas-book') : '';
  if (book) run.play('final-thomas-book-back');
  run.play('close', '__advance');
  expect(run.story.stage).toBe('season-complete');
  return { thomas, anna, closing, finale, offered, epilogue: run.story.open().text, run };
}

describe('Book recommendation pilot', () => {
  it('plays three seasons whose later scenes come from the chosen book', () => {
    const kitchen = season('kitchen', 'wrap', 'thomas-return-sorry');
    const lighthouse = season('lighthouse', 'explain', 'thomas-return-lighthouse');
    const roads = season('roads', 'explain', 'thomas-return-listen');

    expect(kitchen.thomas).toContain('Можна було сказати');
    expect(kitchen.anna).toContain('почерків там два');
    expect(kitchen.finale).toContain('Попередьте людину');
    expect(kitchen.epilogue).toContain('Коробку з цвяхами');

    expect(lighthouse.thomas).toContain('Не гаразд');
    expect(lighthouse.closing).toContain('навколо площі');
    expect(lighthouse.finale).toContain('Одинадцять кіл');

    // A happy evening can still leave the hard conversation untouched.
    expect(roads.anna).toContain('знову сховав');
    expect(roads.epilogue).toContain('Конверт досі чекає');

    for (const key of ['thomas', 'anna', 'finale', 'epilogue'] as const)
      expect(new Set([kitchen[key], lighthouse[key], roads[key]]).size).toBe(3);
  });

  it('lets the player recommend nothing without blocking or punishing the story', () => {
    const quiet = season(null, 'wrap', 'thomas-no-book-back');
    expect(quiet.thomas).toContain('Стільці');
    expect(quiet.offered).not.toContain('final-thomas-book');
    expect(quiet.run.flags().some((flag) => flag.startsWith('thomas_book_'))).toBe(false);
  });

  it('gives every book and manner its own return', () => {
    const story = stageStory('day4-evening');
    const texts = thomasBooks.flatMap((book) =>
      ['thomas_book_reason_told', 'thomas_book_reason_kept'].map(
        (manner) =>
          currentNode(story, {
            ...startDialogue(story),
            node: 'thomas-return',
            flags: ['thomas_book_given', `thomas_book_${book}`, manner],
          }).text,
      ),
    );
    expect(new Set(texts).size).toBe(10);
  });

  it('never ranks books or states the answer', () => {
    const order = thomasBookNodes.find((node) => node.id === 'thomas-order')!;
    for (const book of thomasBooks) {
      const title = books.find((item) => item.id === book)!.title;
      const option = order.options.find((item) => item.id === `thomas-give-${book}`)!;
      expect(option.label).toBe(`«${title}»`);
    }
    for (const book of books)
      expect(`${book.readerFit} ${book.blurb}`).not.toMatch(/Томас|Лео|Мар[аиі](?![а-яіїєґ])/u);
  });

  it('shows only what has been noticed, and treats a refusal as information', () => {
    const run = game();
    run.playUntil('thomas');
    run.play('greet', 'thomas-order');
    const before = run.story.request!.observations!;
    expect(before.join()).not.toContain('конверті');
    const refusal = run.story.recommend('witnesses')!;
    expect(refusal.accepted).toBe(false);
    expect(refusal.text).toContain('вистачає');
    run.play('thomas-order-later', 'thomas-envelope', 'thomas-envelope-leave', 'thomas-order');
    expect(run.story.request!.observations!.join()).toContain('конверті');
    expect(run.story.recommend('letters')!.accepted).toBe(true);
    expect(run.flags()).toContain('thomas_book_letters');
    expect(run.story.orders.at(-1)).toMatchObject({ customer: 'Томас' });
  });

  it('keeps the community centre visits private on every route', () => {
    const nodes = [...thomasBookNodes, ...thomasReturnNodes, ...thomasFinaleNodes];
    const text = JSON.stringify(nodes);
    expect(text).not.toMatch(/консульт|громадськ|центр/iu);
  });
});

describe('Day 4 preparation evening', () => {
  it('moves shop scenes out of the finale, but keeps them for older saves', () => {
    const at = (flags: string[]) => {
      const run = game();
      localStorage.setItem(
        SAVE_KEY,
        encodeSave({
          stage: 'day5-reading',
          flags,
          dialogue: { node: 'gathering', flags, history: [] },
        }),
      );
      void run;
      return visibleReplies(new FiveDayStory());
    };
    expect(at([])).toEqual(expect.arrayContaining(['final-counter-encounters']));
    const fresh = at(['evening_preparation_done']);
    expect(fresh).not.toContain('final-counter-encounters');
    expect(fresh).not.toContain('frank-shop-evening');
  });

  it('loads a Day 4 checkpoint saved before the evening existed', () => {
    const flags = ['saw_envelope'];
    const old = {
      ...startChapter(),
      stage: 'day4-complete' as const,
      flags,
      dialogue: { node: 'end', flags, history: ['welcome', 'finish'] },
    };
    expect(decodeSave(encodeSave(old))?.stage).toBe('day4-complete');
  });

  it('puts every finale topic in one named part of the room', () => {
    const known = new Set(gatheringPlaces.map((place) => place.id));
    for (const id of gatheringOptionIds) expect(known.has(gatheringPlace(id)), id).toBe(true);
    expect(gatheringPlace('letter')).toBe('window');
    expect(gatheringPlace('final-thomas-book')).toBe('table');
    expect(gatheringPlace('ledger-resolution')).toBe('counter');
  });
});

describe('Iris and Leo talk in front of the player', () => {
  const at = (node: string, flags: string[] = []) => {
    const story = stageStory('day5-reading');
    return currentNode(story, { ...startDialogue(story), node, flags });
  };
  it('offers staying, asking and leaving, with different endings', () => {
    expect(at('mutual').options.map((option) => option.id)).toEqual([
      'mutual-stay',
      'mutual-offer',
      'mutual-back',
    ]);
    const letters = [
      ['final_mutual_conversation', 'final_mutual_witnessed'],
      ['final_mutual_conversation', 'final_mutual_interrupted'],
      ['final_mutual_conversation'],
    ].map((flags) => seasonEnding({ flags }).letter);
    expect(new Set(letters).size).toBe(3);
  });
  it('remembers pressure from Day 2 and Leo’s own promise', () => {
    expect(at('mutual-offer', ['iris_felt_pressured']).text).toContain(
      'Минулого разу було “негайно”',
    );
    expect(at('mutual-envelope', ['leo_will_offer_choice']).text).toContain('Рішення твоє');
    const dayFour = stageStory('day4-iris');
    expect(
      currentNode(dayFour, { ...startDialogue(dayFour), flags: ['iris_felt_pressured'] }).text,
    ).toContain('штовхали в спину');
  });
});
