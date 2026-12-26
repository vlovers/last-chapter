import type { DialogueNode, DialogueOption, DialogueStory } from '../game/dialogue';
import { counterEncountersNodes, counterEncountersOption } from './counter-encounters';
import { frankShopNodes, frankShopOption } from './frank-shop-evening';
import {
  annaAfterBookOption,
  thomasNoBookOption,
  thomasReturnNodes,
  thomasReturnOption,
} from './thomas-book';

/**
 * Day 4 evening: neighbours help set up the reading. Ordinary shop scenes that
 * used to crowd the finale happen here, with the same ids, flags and epilogues.
 */
const here = (option: DialogueOption): DialogueOption =>
  option.next === 'gathering'
    ? { ...option, next: 'prep-hub', label: 'Повернутися до приготувань' }
    : option;
const moved = (
  nodes: readonly DialogueNode[],
  text: Readonly<Record<string, string>> = {},
): readonly DialogueNode[] =>
  nodes.map((node) => ({
    ...node,
    ...(text[node.id] ? { text: text[node.id]! } : {}),
    options: node.options.map(here),
  }));

export const preparationEvening: DialogueStory = {
  start: 'prep-arrival',
  nodes: [
    {
      id: 'prep-arrival',
      speaker: 'Оповідач',
      text: 'Завтра вечір читань, а стільців на шість менше, ніж треба. Елеонора міряє прохід рулеткою. Мара шукає, куди поставити дека, щоб їх не знайшов Френк. Анна принесла закладки, Нора — газету під чашки. Останнім, спиною вперед, заходить Томас із двома стільцями.',
      options: [{ id: 'prep-start', label: 'Засукати рукави', next: 'prep-hub' }],
    },
    {
      id: 'prep-hub',
      hub: true,
      returnText: [
        'Елеонора рахує стільці. «Одинадцять. На дванадцятому кіт».',
        'Мара притримує двері ліктем. «Ще одне деко, і я офіційно звільняюся».',
        'Нора розстеляє газету, зачитується й забуває, навіщо стелила.',
      ],
      speaker: 'Елеонора',
      text: '«Стіл до вікна, — командує Елеонора і тут-таки затуляє рота долонею. — Тобто куди скажеш». Мара сміється в комірець. До зачинення ще є трохи часу.',
      options: [
        thomasReturnOption,
        thomasNoBookOption,
        annaAfterBookOption,
        { ...counterEncountersOption, label: 'Обслужити останніх покупців' },
        { ...frankShopOption, label: 'Глянути, що там робить Френк' },
        { id: 'prep-close', label: 'Погасити світло до завтра', next: 'prep-end' },
      ],
    },
    ...thomasReturnNodes,
    ...moved(counterEncountersNodes, {
      'final-counter-hub':
        'Поки ви рухаєте столи, біля каси збирається черга. Жінка в мокрому плащі тримає записку, Сем із пекарні розглядає кулінарну полицю, а пан Рід обережно притискає до грудей старий томик. Елеонора підсуває тобі чистий блокнот. «Меблі зачекають. Люди — ні».',
    }),
    ...moved(frankShopNodes, {
      'frank-shop-hub':
        'Елеонора прибирає з прилавка пакувальний папір. «У Френка сьогодні більше помічників, ніж у нас», — каже вона. Десь поруч тихо шарудить картон: кіт знову знайшов собі справу.',
    }),
    {
      id: 'prep-end',
      speaker: 'Оповідач',
      text: 'Дванадцять стільців стоять півколом. Один трохи хитається, і всі домовилися його не помічати. Ти гасиш лампу над прилавком. Вона не блимає.',
      textWhen: [
        {
          requires: ['thomas_left_with_anna'],
          text: 'Останні стільці ти доносиш разом із Марою. За вікном двоє людей ідуть навколо площі, дуже повільно. Коли ти гасиш лампу над прилавком, вони заходять на нове коло.',
        },
      ],
      options: [],
    },
  ],
};
