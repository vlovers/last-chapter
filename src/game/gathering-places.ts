import { finalReading } from '../content/day-five';

/**
 * The finale groups its many optional replies by where people are standing.
 * Presentation only: option ids, order, conditions and saves stay unchanged.
 */
export type GatheringPlace = 'window' | 'table' | 'counter';
export const gatheringPlaces: readonly { readonly id: GatheringPlace; readonly label: string }[] = [
  { id: 'window', label: 'Підійти до вікна: Айріс, Лео й Мара' },
  { id: 'table', label: 'Сісти за великий стіл до решти гостей' },
  { id: 'counter', label: 'Зазирнути за прилавок: Елеонора, папери й Френк' },
];

const first = ['letter', 'final-thomas-book', 'rumor-player-accountability'];
const atCounter =
  /eleanor|frank|ledger|chapter|manuscript|margin|workshop|archive|paper|case|evidence|bookseller|tomorrow|copy|cinema|missing/;
const atWindow = /iris|leo|mara|letter|couple-conversation|saturday/;

export function gatheringPlace(optionId: string): GatheringPlace {
  if (optionId === 'final-couple-anna-thomas-option') return 'table';
  // Iris talks about her own drawings and papers by the window, investigations stay at the counter.
  if (atCounter.test(optionId)) return 'counter';
  return atWindow.test(optionId) ? 'window' : 'table';
}

/** Scenes that answer the player's own choices come before incidental small talk. */
export function byImportance<T extends { readonly id: string }>(options: readonly T[]): T[] {
  const rank = (id: string) => {
    const index = first.indexOf(id);
    return index < 0 ? first.length : index;
  };
  return [...options].sort((a, b) => rank(a.id) - rank(b.id));
}

export const gatheringOptionIds = (
  finalReading.nodes.find((node) => node.id === 'gathering')?.options ?? []
)
  .map((option) => option.id)
  .filter((id) => id !== 'close');
