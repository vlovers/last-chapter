import { describe, expect, it } from 'vitest';
import { stageStory, type ChapterStage } from '../src/game/chapter';
import { seasonEnding } from '../src/game/endings';
import type { DialogueNode } from '../src/game/dialogue';

/**
 * The bookseller has no stated gender. Ukrainian past tense would give one away,
 * so narration and the player's own replies use present, impersonal or noun forms.
 */
const stages: readonly ChapterStage[] = [
  'miller',
  'mara',
  'evening',
  'iris',
  'anna',
  'leo',
  'eleanor',
  'thomas',
  'nora',
  'book-club',
  'quiet-evening',
  'day4-iris',
  'day4-mara',
  'day4-leo',
  'day4-evening',
  'day5-reading',
];
const letter = 'а-яіїєґА-ЯІЇЄҐ’';
const past = `(?!мовляв)[${letter}]{2,}(?:ав|яв|ив|ув|їв|ався|явся|ився|увся|ала|яла|ила|ула|алася|илася)`;
const other = 'радий|рада|готовий|готова|певен|певна|сам|сама|міг|могла|знайшов|прийшов|приїхав';
const gendered = `(?<![${letter}])(?:${past}|${other})(?![${letter}])`;
const narratorToPlayer = new RegExp(
  `(?<![${letter}])[Тт]и(?![${letter}]) (?:[^.!?«»,—]{0,30} )?${gendered}`,
  'u',
);
const playerAboutSelf = new RegExp(
  `(?<![${letter}])[Яя](?![${letter}]) (?:[^.!?«»,—]{0,30} )?${gendered}`,
  'u',
);

const texts = (node: DialogueNode) => [
  node.text,
  ...(node.returnText ?? []),
  ...(node.textWhen ?? []).map((entry) => entry.text),
  ...(node.afterwordWhen ?? []).map((entry) => entry.text),
];
/** Narration only: quoted speech may address any other character. */
const narration = (text: string) => text.replace(/«[^«»]*(?:«[^»]*»[^«»]*)*»/gu, '«»');

describe('gender-neutral bookseller', () => {
  it.each(stages)('%s: narration never assigns the player a gender', (stage) => {
    const found = stageStory(stage).nodes.flatMap((node) =>
      texts(node)
        .map(narration)
        .filter((text) => narratorToPlayer.test(text))
        .map((text) => `${node.id}: ${text}`),
    );
    expect(found).toEqual([]);
  });

  it.each(stages)('%s: the player never speaks about themself in a gendered form', (stage) => {
    const found = stageStory(stage).nodes.flatMap((node) =>
      node.options
        .filter((option) => playerAboutSelf.test(option.label))
        .map((option) => `${node.id}/${option.id}: ${option.label}`),
    );
    expect(found).toEqual([]);
  });

  it('keeps every epilogue neutral', () => {
    const flags = stageStory('day5-reading').nodes.flatMap((node) =>
      node.options.flatMap((option) => option.grants ?? []),
    );
    for (const flag of [...flags, 'opened_private_letter', 'iris_letter_breach_admitted']) {
      const ending = seasonEnding({ flags: [flag, 'rumor_amplified'] });
      const text = narration([ending.letter, ending.community, ending.epilogue].join(' '));
      expect(narratorToPlayer.test(text), `${flag}: ${text}`).toBe(false);
    }
  });

  it('recognises the forms it is meant to prevent', () => {
    expect(narratorToPlayer.test('Ти відкрив лист.')).toBe(true);
    expect(narratorToPlayer.test('Ти відкриваєш лист.')).toBe(false);
    expect(playerAboutSelf.test('«Я знайшов лист»')).toBe(true);
    expect(playerAboutSelf.test('«Я почекаю»')).toBe(false);
  });
});
