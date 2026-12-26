import { afterEach, describe, expect, it } from 'vitest';
import { reveal } from './helpers/browse-choices';
import { FiveDayStory } from '../src/phaser/five-day-story';
import { seasonEnding } from '../src/game/endings';
import { SAVE_KEY, decodeSave, encodeSave } from '../src/game/save';

const values = new Map<string, string>();
Object.defineProperty(globalThis, 'localStorage', {
  configurable: true,
  value: {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => {
      values.set(key, value);
    },
  },
});

afterEach(() => values.clear());

function openFinale(flags: string[]) {
  values.set(
    SAVE_KEY,
    encodeSave({
      stage: 'day5-reading',
      dialogue: { node: 'gathering', flags, history: [] },
      flags,
    }),
  );
  const story = new FiveDayStory();
  expect(story.stage).toBe('day5-reading');
  return story;
}

function choosePaged(story: FiveDayStory, id: string) {
  expect(reveal(story, id), `Missing paginated option: ${id}`).toBe(true);
  expect(story.open().choices.length).toBeLessThanOrEqual(4);
  return story.choose(id);
}

describe('Phaser: under-the-lamp manuscript study', () => {
  it('reconstructs the pages without assigning authorship and persists the private record', () => {
    const story = openFinale(['final_chapter_evidence_reviewed', 'final_ledger_scene_complete']);
    choosePaged(story, 'paper-study');
    story.choose('paper-study-edges');
    story.choose('paper-edges-back');
    story.choose('paper-study-ink');
    story.choose('paper-ink-back');
    story.choose('paper-study-voices');
    story.choose('paper-voices-back');
    story.choose('paper-study-conclude');
    story.choose('paper-decision-private');
    story.choose('paper-study-return');

    const saved = decodeSave(values.get(SAVE_KEY) ?? '');
    expect(saved?.flags).toContain('final_paper_study_done');
    expect(saved?.flags).toContain('final_paper_private_notes');
    expect(saved?.flags).not.toContain('final_paper_neutral_report');
    expect(saved?.flags).not.toContain('final_paper_iris_questions');
    expect(seasonEnding({ flags: saved!.flags }).epilogue).toContain('приватному конверті');

    const restored = new FiveDayStory();
    expect(restored.stage).toBe('day5-reading');
    expect(reveal(restored, 'paper-study')).toBe(false);
  });

  it('does not show the scene before both manuscript and ledger evidence exist', () => {
    const story = openFinale(['final_chapter_evidence_reviewed']);
    expect(reveal(story, 'paper-study')).toBe(false);
  });

  it.each([
    'final_case_iris_declined',
    'final_letter_breach_disclosed',
    'iris_letter_breach_admitted',
    'iris_letter_pressured_day4',
  ])('hides revoked manuscript permission on every paginated choice page after %s', (boundary) => {
    const story = openFinale([
      'final_chapter_evidence_reviewed',
      'final_ledger_scene_complete',
      'final_manuscript_provenance_decided',
      'final_provenance_iris_custody',
      boundary,
    ]);
    expect(reveal(story, 'paper-study')).toBe(false);
    expect(reveal(story, 'paper-study-permission')).toBe(false);
  });

  it('still presents the consent request through the paginated finale when trust is intact', () => {
    const story = openFinale([
      'final_chapter_evidence_reviewed',
      'final_ledger_scene_complete',
      'final_manuscript_provenance_decided',
      'final_provenance_iris_custody',
    ]);
    choosePaged(story, 'paper-study-permission');
    expect(story.open().choices.map((choice) => choice.id)).toContain('paper-permission-lend');
    story.choose('paper-permission-lend');
    expect(story.open().text).toContain('П’ять хвилин');
  });
});
