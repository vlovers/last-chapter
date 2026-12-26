import { castMember } from './cast';
import type { ChapterStage } from './chapter';

/** Presentation only: who is physically in the room. Never persisted or read by the simulation. */
export interface EnsembleSeat {
  readonly id: string;
  readonly x: number;
  readonly y: number;
  readonly facing: 'left' | 'right' | 'up' | 'down';
}
export interface EnsembleScene {
  readonly player: { readonly x: number; readonly y: number } | null;
  readonly seats: readonly EnsembleSeat[];
}

type Facing = EnsembleSeat['facing'];
const seat = (id: string, x: number, y: number, facing: Facing): EnsembleSeat => ({
  id,
  x,
  y,
  facing,
});
const NOBODY: EnsembleScene = { player: null, seats: [] };
const HOST = { x: 222, y: 226 };

const club: EnsembleScene = {
  player: HOST,
  seats: [
    seat('iris', 288, 206, 'down'),
    seat('anna', 318, 240, 'right'),
    seat('nora', 356, 234, 'right'),
    seat('mara', 396, 222, 'left'),
    seat('miller', 474, 240, 'left'),
  ],
};

const reading: EnsembleScene = {
  player: HOST,
  seats: [
    seat('eleanor', 252, 210, 'right'),
    seat('thomas', 288, 204, 'right'),
    seat('iris', 322, 196, 'down'),
    seat('anna', 318, 240, 'right'),
    seat('nora', 356, 234, 'right'),
    seat('mara', 396, 222, 'left'),
    seat('leo', 432, 214, 'left'),
    seat('miller', 474, 240, 'left'),
  ],
};

/** Everyone who came to help the evening before. */
const preparing: EnsembleScene = {
  player: HOST,
  seats: [
    seat('eleanor', 252, 210, 'right'),
    seat('thomas', 300, 206, 'right'),
    seat('anna', 346, 236, 'left'),
    seat('mara', 396, 222, 'left'),
    seat('nora', 474, 240, 'left'),
  ],
};

const placed = (scene: EnsembleScene, ...moved: EnsembleSeat[]): EnsembleScene => {
  const ids = new Set(moved.map((item) => item.id));
  return { ...scene, seats: [...scene.seats.filter((item) => !ids.has(item.id)), ...moved] };
};

/** The three customers who come to the counter while the shop is being prepared. */
const counterGuests = [
  seat('ruth', 262, 236, 'left'),
  seat('sam', 296, 232, 'left'),
  seat('reed', 330, 238, 'left'),
];

/** First matching rule wins. Rules use authored node ids, so an unknown node keeps its scene. */
const rules: readonly {
  readonly stage: ChapterStage;
  readonly node: RegExp;
  readonly scene: EnsembleScene;
}[] = [
  {
    stage: 'quiet-evening',
    node: /^closing-late-visitors/,
    scene: {
      player: null,
      seats: [seat('leo', 300, 226, 'left'), seat('mara', 336, 232, 'left')],
    },
  },
  {
    stage: 'book-club',
    node: /^club-(leo|traveler-map$)/,
    scene: placed(club, seat('leo', 432, 214, 'left')),
  },
  {
    stage: 'book-club',
    node: /^club-nora-umbrella$/,
    scene: placed(club, seat('thomas', 432, 214, 'left')),
  },
  {
    stage: 'day5-reading',
    node: /^morning$/,
    scene: {
      player: HOST,
      seats: [seat('eleanor', 252, 210, 'right'), seat('anna', 318, 240, 'left')],
    },
  },
  {
    // Iris and Leo speak by the window; the others give them that end of the room.
    stage: 'day5-reading',
    node: /^mutual/,
    scene: {
      player: { x: 262, y: 226 },
      seats: [
        seat('iris', 300, 206, 'right'),
        seat('leo', 338, 208, 'left'),
        seat('mara', 440, 224, 'right'),
        seat('eleanor', 476, 214, 'left'),
        seat('anna', 474, 246, 'right'),
        seat('nora', 508, 240, 'left'),
        seat('thomas', 512, 214, 'down'),
        seat('miller', 540, 236, 'left'),
      ],
    },
  },
  {
    stage: 'day5-reading',
    node: /^final-reader-audio/,
    scene: placed(reading, seat('ruth', 508, 222, 'left')),
  },
  {
    stage: 'day4-evening',
    node: /^final-counter-/,
    scene: placed(preparing, ...counterGuests, seat('anna', 432, 246, 'left')),
  },
  {
    stage: 'day4-evening',
    node: /^(prep-end)$/,
    scene: NOBODY,
  },
  {
    stage: 'day5-reading',
    node: /^final-counter-/,
    scene: placed(
      reading,
      ...counterGuests,
      seat('anna', 432, 246, 'left'),
      seat('nora', 508, 222, 'left'),
      seat('iris', 366, 200, 'down'),
    ),
  },
];

export function ensembleFor(stage: ChapterStage, node: string): EnsembleScene {
  const rule = rules.find((item) => item.stage === stage && item.node.test(node));
  if (rule) return rule.scene;
  if (stage === 'book-club') return club;
  if (stage === 'day4-evening') return preparing;
  if (stage === 'day5-reading') return reading;
  return NOBODY;
}

const guestNames: Readonly<Record<string, string>> = {
  Рут: 'ruth',
  Сем: 'sam',
  'Пан Рід': 'reed',
};
export function actorForSpeaker(speaker: string): string | null {
  return castMember(speaker)?.id ?? guestNames[speaker] ?? null;
}

const stems: readonly (readonly [string, RegExp])[] = [
  ['mara', /Мар(а|и|і|у|ою|о)(?![а-яіїєґ])/u],
  ['iris', /Айріс/u],
  ['leo', /Лео(?![а-яіїєґ])/u],
  ['anna', /Анн(а|и|і|у|ою|о)(?![а-яіїєґ])/u],
  ['nora', /Нор(а|и|і|у|ою|о)(?![а-яіїєґ])/u],
  ['thomas', /Томас/u],
  ['eleanor', /Елеонор/u],
  ['miller', /Міллер/u],
  ['ruth', /Рут(?![а-яіїєґ])/u],
  ['sam', /Сем(?![а-яіїєґ])/u],
  ['reed', /Рід(?![а-яіїєґ])/u],
];

/** Whom the camera should keep in view: the speaker, or the first person the narration names. */
export function ensembleFocus(scene: EnsembleScene, speaker: string, text: string): string | null {
  const present = new Set(scene.seats.map((item) => item.id));
  const speaking = actorForSpeaker(speaker);
  if (speaking && present.has(speaking)) return speaking;
  let first: { id: string; at: number } | null = null;
  for (const [id, pattern] of stems) {
    if (!present.has(id)) continue;
    const at = text.search(pattern);
    if (at >= 0 && (!first || at < first.at)) first = { id, at };
  }
  return first?.id ?? null;
}
