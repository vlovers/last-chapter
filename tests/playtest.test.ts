import { describe, expect, it } from 'vitest';
import { thomasVisitStart } from '../src/game/playtest-start';
import { decodeSave, encodeSave, SAVE_KEY } from '../src/game/save';
import {
  beginPlaytest,
  isPlaytest,
  PLAYTEST_LOG,
  playtestSummary,
  selectSaveSlot,
} from '../src/phaser/playtest';

function memory(refuse?: (key: string) => boolean): Storage {
  const values = new Map<string, string>();
  return {
    get length() {
      return values.size;
    },
    key: (index) => [...values.keys()][index] ?? null,
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => {
      if (refuse?.(key)) throw new Error('Quota');
      values.set(key, value);
    },
    removeItem: (key) => void values.delete(key),
    clear: () => values.clear(),
  };
}

describe('playtest mode', () => {
  it('is opt-in through the address', () => {
    expect(isPlaytest('')).toBe(false);
    expect(isPlaytest('?playtest')).toBe(true);
  });

  it('starts at Thomas with a save the real game accepts', () => {
    const state = thomasVisitStart();
    expect(state.stage).toBe('thomas');
    expect(state.dialogue.node).toBe('arrival');
    expect(state.flags).toEqual(expect.arrayContaining(['rumor_heard', 'saw_envelope']));
    expect(state.flags.some((flag) => flag.startsWith('thomas_'))).toBe(false);
    expect(decodeSave(encodeSave(state))).toMatchObject({ stage: 'thomas', flags: state.flags });
  });

  it('keeps the personal game apart and brings it back untouched', () => {
    const storage = memory();
    storage.setItem(SAVE_KEY, 'personal save');
    storage.setItem('last-chapter:notes:v1', 'мої нотатки');
    storage.setItem('another-site', 'x');
    expect(selectSaveSlot(storage, true)).toBe(true);
    expect(storage.getItem(SAVE_KEY)).toBeNull();
    beginPlaytest('thomas', storage);
    const playtest = storage.getItem(SAVE_KEY);
    expect(decodeSave(playtest!)?.stage).toBe('thomas');

    expect(selectSaveSlot(storage, false)).toBe(true);
    expect(storage.getItem(SAVE_KEY)).toBe('personal save');
    expect(storage.getItem('last-chapter:notes:v1')).toBe('мої нотатки');
    expect(storage.getItem('another-site')).toBe('x');

    expect(selectSaveSlot(storage, true)).toBe(true);
    expect(storage.getItem(SAVE_KEY)).toBe(playtest);
    beginPlaytest('new', storage);
    expect(storage.getItem(SAVE_KEY)).toBeNull();
    selectSaveSlot(storage, false);
    expect(storage.getItem(SAVE_KEY)).toBe('personal save');
  });

  it('leaves the personal game in place when storage is full', () => {
    const storage = memory((key) => key.includes('playtest:personal'));
    storage.setItem(SAVE_KEY, 'personal save');
    expect(selectSaveSlot(storage, true)).toBe(false);
    expect(storage.getItem(SAVE_KEY)).toBe('personal save');
  });

  it('survives a browser that forbids storage altogether', () => {
    const blocked = () => {
      throw new Error('SecurityError');
    };
    expect(selectSaveSlot(blocked, true)).toBe(false);
  });

  it('does nothing for people who never open a playtest', () => {
    const storage = memory();
    storage.setItem(SAVE_KEY, 'personal save');
    selectSaveSlot(storage, false);
    expect(storage.length).toBe(1);
    expect(storage.getItem(PLAYTEST_LOG)).toBeNull();
  });

  it('summarises the choice for the questionnaire', () => {
    const step = (ms: number, choice: string) => ({ ms, stage: 'thomas', choice });
    const text = playtestSummary(
      {
        start: 'thomas',
        activeMs: 1_380_000,
        steps: [
          step(1000, 'greet'),
          step(20_000, 'thomas-order'),
          step(65_000, 'thomas-give-letters'),
        ],
      },
      [
        'thomas_book_given',
        'thomas_book_letters',
        'thomas_book_reason_told',
        'thomas_envelope_seen',
      ],
      'season-complete',
    );
    expect(text).toContain('23 хв');
    expect(text).toContain('«Листи до незнайомця»');
    expect(text).toContain('сказано Томасові');
    expect(text).toContain('45 с');
    expect(text).toContain('до вибору: 2');
    expect(text).toContain('1 з 6');
  });
});
