import type { FiveDayStory } from '../../src/phaser/five-day-story';

type View = ReturnType<FiveDayStory['open']>;
const has = (view: View, id: string) => view.choices.some((choice) => choice.id === id);

function* pages(story: FiveDayStory): Generator<View> {
  for (let page = 0; page < 100; page++) {
    const view = story.open();
    yield view;
    const more = view.choices.find((choice) => choice.id === '__more_choices');
    // The last page offers a way back to the first one.
    if (!more || more.label.startsWith('↩')) return;
    story.choose('__more_choices');
  }
  throw new Error('Pagination loop exceeded budget');
}

/** Every distinct choice screen a player can reach here without answering. */
export function* choiceScreens(story: FiveDayStory): Generator<View> {
  if (has(story.open(), '__place_back')) story.choose('__place_back');
  const rooms = story.open().choices.filter((choice) => choice.id.startsWith('__place_'));
  if (!rooms.length) {
    yield* pages(story);
    if (has(story.open(), '__more_choices')) story.choose('__more_choices');
    return;
  }
  yield story.open();
  for (const room of rooms) {
    story.choose(room.id);
    yield* pages(story);
    story.choose('__place_back');
  }
}

/** Authored replies in browsing order, without navigation controls. */
export function visibleReplies(story: FiveDayStory): string[] {
  return [...choiceScreens(story)].flatMap((view) =>
    view.choices.map((choice) => choice.id).filter((id) => !isNavigation(id)),
  );
}
export const isNavigation = (id: string) => id === '__more_choices' || id.startsWith('__place_');

/** Browse like a player until the reply is on screen; leaves that screen open. */
export function reveal(story: FiveDayStory, id: string): boolean {
  for (const view of choiceScreens(story)) if (has(view, id)) return true;
  return false;
}
