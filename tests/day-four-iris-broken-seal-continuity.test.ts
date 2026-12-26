import { describe, expect, it } from 'vitest';
import { irisDecision } from '../src/content/day-four-iris';
import {
  availableOptions,
  currentNode,
  selectOption,
  startDialogue,
  validateDialogue,
} from '../src/game/dialogue';
import { decodeSave, encodeSave } from '../src/game/save';

const envelope = ['saw_envelope'];
const opened = [...envelope, 'opened_private_letter'];
const admitted = [...opened, 'iris_letter_breach_admitted'];
const pressured = [...opened, 'iris_letter_pressured_day4'];

function reachWelcome(flags: readonly string[]) {
  return selectOption(
    irisDecision,
    { ...startDialogue(irisDecision), flags: [...flags] },
    'welcome',
  );
}

function reachLetter(flags: readonly string[]) {
  return selectOption(irisDecision, reachWelcome(flags), 'letter');
}

function ending(flags: readonly string[]) {
  return currentNode(irisDecision, { ...reachWelcome(flags), node: 'end' }).text;
}

describe('Day-four Iris remembers the broken seal without inventing consent', () => {
  it('keeps the intact-envelope introduction intact', () => {
    const text = currentNode(irisDecision, reachWelcome(envelope)).text;
    expect(text).toContain('Ти кладеш перед Айріс знайдений конверт');
    expect(text).not.toContain('порушену печатку');
  });

  it('notices the broken seal without knowing who opened the letter', () => {
    const text = currentNode(irisDecision, reachWelcome(opened)).text;
    expect(text).toContain('порушену печатку');
    expect(text).toContain('ще не знає, хто це зробив');
    expect(text).not.toContain('Спершу я чую');
  });

  it('remembers an admitted breach rather than asking who opened the letter', () => {
    const text = currentNode(irisDecision, reachWelcome(admitted)).text;
    expect(text).toContain('Про відкритий лист я почула');
    expect(text).not.toContain('Хтось його відкривав?');
  });

  it('prioritizes a broken seal and Iris refusal over a previously respected choice', () => {
    const flags = [...pressured, 'iris_letter_choice_respected'];
    const text = currentNode(irisDecision, reachWelcome(flags)).text;
    expect(text).toContain('чому конверт відкритий');
    expect(text).toContain('не про передачу листа');
    expect(text).not.toContain('Спершу ти кажеш, що це мій вибір');
    expect(
      availableOptions(irisDecision, reachWelcome(flags)).map((option) => option.id),
    ).not.toContain('letter');
  });

  it('remembers both admitted opening and pressure, even with an old respect flag', () => {
    const flags = [...admitted, 'iris_letter_pressured_day4', 'iris_letter_choice_respected'];
    const text = currentNode(irisDecision, reachWelcome(flags)).text;
    expect(text).toContain('Спершу я чую, що конверт відкрито без дозволу');
    expect(text).toContain('його треба віддати Лео');
    expect(
      availableOptions(irisDecision, reachWelcome(flags)).map((option) => option.id),
    ).not.toContain('letter');
  });

  it('thanks the player after respecting a broken-seal choice without forgetting the breach', () => {
    const state = reachWelcome([...opened, 'iris_letter_choice_respected']);
    const text = currentNode(irisDecision, state).text;
    expect(text).toContain('Дякую, що не вирішуєш за мене');
    expect(text).toContain('чому його відкрили');
    expect(text).not.toContain('Хтось його відкривав?');
  });

  it('remembers both confession and respect without implying instant forgiveness', () => {
    const flags = [...admitted, 'iris_letter_choice_respected'];
    const text = currentNode(irisDecision, reachWelcome(flags)).text;
    expect(text).toContain('Я почула твоє зізнання');
    expect(text).toContain('довіра не повертається за одну розмову');
    expect(text).not.toContain('ще хочу зрозуміти, чому його відкрили');
  });

  it.each([
    ['iris_exhibition_plan_heard', 'Я все ще думаю'],
    ['iris_day_four_letter_fear_heard', 'Я поки не перечитувала'],
    ['iris_day_four_letter_feeling_heard', 'Конверт досі тут'],
  ])('keeps the %s callback after an unadmitted broken seal', (flag, expected) => {
    const state = reachWelcome([...opened, flag]);
    const text = currentNode(irisDecision, state).text;
    expect(text).toContain(expected);
    expect(text).not.toContain('Хтось його відкривав?');
  });

  it('keeps the sealed-letter scene neutral', () => {
    const text = currentNode(irisDecision, reachLetter(envelope)).text;
    expect(text).toContain('Я це писала Лео');
    expect(text).not.toContain('зім’ятої печатки');
  });

  it('asks about an unadmitted opening without claiming Iris knows the culprit', () => {
    const letter = reachLetter(opened);
    const text = currentNode(irisDecision, letter).text;
    expect(text).toContain('Хтось відкрив мій лист');
    expect(text).toContain('Я ще не знаю, хто');
    expect(availableOptions(irisDecision, letter).map((option) => option.id)).toEqual([
      'respect-opened',
      'admit-opened',
      'pressure',
      'letter-back',
    ]);
  });

  it('keeps a legacy save already inside the letter scene navigable after admission', () => {
    const legacy = { ...reachWelcome(admitted), node: 'letter' };
    const restored = decodeSave(
      encodeSave({ stage: 'day4-iris', dialogue: legacy, flags: [...legacy.flags] }),
    );
    expect(restored).not.toBeNull();
    expect(currentNode(irisDecision, restored!.dialogue).text).toContain(
      'Що конверт відкрито, я вже знаю',
    );
    expect(selectOption(irisDecision, restored!.dialogue, 'letter-back').node).toBe('welcome');
  });

  it('keeps the sealed ending unchanged', () => {
    expect(ending(envelope)).toContain('Конверт залишається за касою');
    expect(ending(envelope)).not.toContain('порушену печатку');
  });

  it('ends an unadmitted opening without assigning guilt to a character', () => {
    const text = ending(opened);
    expect(text).toContain('Я не знаю, хто відкрив конверт');
    expect(text).toContain('за касу');
    expect(text).not.toContain('твоє зізнання');
  });

  it('ends an admitted opening without claiming forgiveness', () => {
    const text = ending(admitted);
    expect(text).toContain('Я почула твоє зізнання');
    expect(text).toContain('зараз не хочу це обговорювати');
  });

  it('preserves opened-letter narration after save and restore', () => {
    const welcome = reachWelcome(opened);
    const restored = decodeSave(
      encodeSave({ stage: 'day4-iris', dialogue: welcome, flags: [...welcome.flags] }),
    );
    expect(restored).not.toBeNull();
    expect(currentNode(irisDecision, restored!.dialogue).text).toContain('порушену печатку');
    const letter = selectOption(irisDecision, restored!.dialogue, 'letter');
    expect(currentNode(irisDecision, letter).text).toContain('Я ще не знаю, хто');
  });

  it('does not offer a second confession in an admitted legacy letter scene', () => {
    const legacy = { ...reachWelcome(admitted), node: 'letter' };
    const choices = availableOptions(irisDecision, legacy).map((option) => option.id);
    expect(choices).not.toContain('admit-opened');
    expect(choices).toContain('letter-back');
    expect(() => selectOption(irisDecision, legacy, 'admit-opened')).toThrow('Option unavailable');
  });

  it('honors a previous refusal in a sealed legacy letter scene', () => {
    const legacy = {
      ...reachWelcome([...envelope, 'iris_letter_pressured_day4']),
      node: 'letter',
    };
    expect(currentNode(irisDecision, legacy).text).toContain('не повертатися до листа');
    expect(availableOptions(irisDecision, legacy).map((option) => option.id)).toEqual([
      'letter-back',
    ]);
  });

  it('honors a previous refusal after an unadmitted broken seal', () => {
    const legacy = { ...reachWelcome(pressured), node: 'letter' };
    expect(currentNode(irisDecision, legacy).text).toContain('не знаю, хто відкрив лист');
    expect(availableOptions(irisDecision, legacy).map((option) => option.id)).toEqual([
      'letter-back',
    ]);
  });

  it('prioritizes confession and refusal when both happened in a legacy scene', () => {
    const legacy = {
      ...reachWelcome([...admitted, 'iris_letter_pressured_day4']),
      node: 'letter',
    };
    const text = currentNode(irisDecision, legacy).text;
    expect(text).toContain('Спершу зізнання, а потім — умовляння віддати лист');
    expect(text).toContain('Не починаймо її знову');
    expect(availableOptions(irisDecision, legacy).map((option) => option.id)).toEqual([
      'letter-back',
    ]);
  });

  it('restores an old pressured letter save without reopening consent choices', () => {
    const legacy = { ...reachWelcome(pressured), node: 'letter' };
    const restored = decodeSave(
      encodeSave({ stage: 'day4-iris', dialogue: legacy, flags: [...legacy.flags] }),
    );
    expect(restored).not.toBeNull();
    expect(availableOptions(irisDecision, restored!.dialogue).map((option) => option.id)).toEqual([
      'letter-back',
    ]);
    const returned = selectOption(irisDecision, restored!.dialogue, 'letter-back');
    expect(returned.node).toBe('welcome');
    expect(availableOptions(irisDecision, returned).map((option) => option.id)).not.toContain(
      'letter',
    );
  });

  it('closes the letter topic after a first-time admission', () => {
    const letter = reachLetter(opened);
    const breach = selectOption(irisDecision, letter, 'admit-opened');
    const returned = selectOption(irisDecision, breach, 'breach-back');
    expect(returned.flags).toContain('iris_letter_breach_admitted');
    expect(currentNode(irisDecision, returned).text).toContain('Про відкритий лист я почула');
    expect(availableOptions(irisDecision, returned).map((option) => option.id)).not.toContain(
      'letter',
    );
  });

  it('closes the letter topic after first-time pressure', () => {
    const letter = reachLetter(envelope);
    const pressure = selectOption(irisDecision, letter, 'pressure');
    const returned = selectOption(irisDecision, pressure, 'pressure-back');
    expect(returned.flags).toContain('iris_letter_pressured_day4');
    expect(currentNode(irisDecision, returned).text).toContain('Я чула твої аргументи');
    expect(availableOptions(irisDecision, returned).map((option) => option.id)).not.toContain(
      'letter',
    );
  });

  it('retains graph validity and four-or-fewer authored letter choices', () => {
    expect(validateDialogue(irisDecision)).toEqual([]);
    for (const flags of [envelope, opened]) {
      expect(availableOptions(irisDecision, reachLetter(flags)).length).toBeLessThanOrEqual(4);
    }
  });
});
