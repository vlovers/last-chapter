import type { DialogueNode, DialogueOption } from '../game/dialogue';

/**
 * Iris and Leo finally talk, in the room, because Iris asks for a witness.
 * She alone decides what the letter still means. The player can stay, step out,
 * or spoil the moment by pushing for a happy ending. Leaving keeps it private.
 */
export const windowTalkOptions: readonly DialogueOption[] = [
  {
    id: 'mutual-stay',
    label: 'Залишитися поруч і не втручатися',
    next: 'mutual-iris',
  },
  {
    id: 'mutual-offer',
    label: '«Може, вам краще без мене?»',
    next: 'mutual-offer',
  },
];

export const windowTalkNodes: readonly DialogueNode[] = [
  {
    id: 'mutual-offer',
    speaker: 'Айріс',
    text: '«Краще зі свідком. Тільки не з суддею». Айріс майже всміхається. «Якщо почну виправдовуватися — кашляни».',
    textWhen: [
      {
        requires: ['iris_felt_pressured'],
        text: '«Минулого разу було “негайно”. А сьогодні ти питаєш, — помічає Айріс. — Залишся. І якщо я замовкну — просто дай мені помовчати».',
      },
    ],
    options: [
      { id: 'mutual-offer-stay', label: 'Кивнути й стати трохи осторонь', next: 'mutual-iris' },
    ],
  },
  {
    id: 'mutual-iris',
    speaker: 'Айріс',
    mood: 'quiet',
    text: 'Айріс кладе конверт на підвіконня. «Я просила прийти на вокзал. У п’ятницю, до мого потяга». Вона вирівнює конверт із краєм дошки. «Ти не прийшов. І я сім років думала, що це і є відповідь».',
    options: [
      { id: 'mutual-wait', label: 'Дати Лео відповісти самому', next: 'mutual-platform' },
      {
        id: 'mutual-fact',
        label: '«Книгарню тоді затопило. Конверт не вийшов за ці двері»',
        next: 'mutual-platform',
        requires: ['eleanor_confirmed_closure'],
        grants: ['final_mutual_fact_offered'],
      },
    ],
  },
  {
    id: 'mutual-platform',
    speaker: 'Лео',
    mood: 'sad',
    text: 'Лео довго не відповідає. «Я був на станції, — каже він нарешті. — Тієї п’ятниці. Мене щойно взяли, я фарбував огорожу на другій платформі». Він повертається, показує: отак, спиною. «А твій ішов із першої». Айріс заплющує очі. «Я тебе бачила. Я вирішила, що ти відвернувся».',
    textWhen: [
      {
        requires: ['final_mutual_fact_offered'],
        text: 'Лео киває тобі, але дивиться на неї. «Отже, не дійшов. А я однаково був на станції. Тієї п’ятниці. Мене щойно взяли, я фарбував огорожу на другій платформі». Він повертається, показує: отак, спиною. «А твій ішов із першої». Айріс заплющує очі. «Я тебе бачила. Я вирішила, що ти відвернувся».',
      },
    ],
    options: [
      {
        id: 'mutual-silence',
        label: 'Не заповнювати тишу',
        next: 'mutual-paint',
        grants: ['final_mutual_silence_kept'],
      },
      {
        id: 'mutual-joke',
        label: '«Огорожа хоч вийшла гарна?»',
        next: 'mutual-paint',
        grants: ['final_mutual_fence_joked'],
      },
      {
        id: 'mutual-push',
        label: '«То, може, ще не пізно все повернути?»',
        next: 'mutual-cut',
      },
    ],
  },
  {
    id: 'mutual-paint',
    speaker: 'Айріс',
    mood: 'warm',
    text: 'Першим не витримує Лео. «Зелена. Вона досі облазить». Айріс сміється так, що Нора озирається від лампи. Потім витирає очі рукавом, і на щоці лишається синя фарба. «Сім років. Через зелену огорожу».',
    textWhen: [
      {
        requires: ['final_mutual_fence_joked'],
        text: '«Жахлива, — одразу каже Лео. — Зелена. Досі облазить». Айріс сміється так, що Нора озирається від лампи. Потім витирає очі рукавом, і на щоці лишається синя фарба. «Сім років. Через зелену огорожу».',
      },
    ],
    options: [
      { id: 'mutual-letter-ask', label: '«А лист?»', next: 'mutual-envelope' },
      {
        id: 'mutual-letter-wait',
        label: 'Відступити на крок, щоб їм було просторіше',
        next: 'mutual-envelope',
      },
    ],
  },
  {
    id: 'mutual-envelope',
    speaker: 'Лео',
    mood: 'thoughtful',
    text: 'Лео не бере конверта. «Ти хочеш, щоб я прочитав?» — «Хотіла. Сім років тому». Айріс сама ламає печатку й читає вголос тільки останній рядок: «“Якщо не прийдеш, я однаково рада, що ти є”». Вона складає аркуш. «Оце ще правда. Решта вже ні».',
    textWhen: [
      {
        requires: ['leo_will_offer_choice'],
        text: 'Лео ховає руки в кишені. «Рішення твоє. Я не вдаю, що мені байдуже. Просто воно твоє». Айріс сама ламає печатку й читає вголос тільки останній рядок: «“Якщо не прийдеш, я однаково рада, що ти є”». Вона складає аркуш. «Оце ще правда. Решта вже ні».',
      },
      {
        requires: ['leo_will_take_time'],
        text: '«Не сьогодні, — каже Лео. — Я ще з огорожею не розібрався». Айріс киває, ніби саме цього й чекала. Сама ламає печатку й читає вголос тільки останній рядок: «“Якщо не прийдеш, я однаково рада, що ти є”». Вона складає аркуш. «Оце ще правда. Решта вже ні».',
      },
    ],
    options: [{ id: 'mutual-mara-comes', label: 'Помітити Мару', next: 'mutual-mara' }],
  },
  {
    id: 'mutual-mara',
    speaker: 'Мара',
    mood: 'warm',
    text: 'Мара підходить, коли Лео вдруге застібає не той ґудзик. «То ти стояв до неї спиною?» — «Фарбував». — «А мені три дні розповідав про розклад». Вона перестібає ґудзик сама. «Наступного разу починай з огорожі». Айріс простягає їй руку, синю від фарби. Мара дивиться на неї, потім на свій рукав у борошні. «Ну, ми обидві з роботи».',
    options: [
      {
        id: 'mutual-witness-back',
        label: 'Повернутися до гостей',
        next: 'gathering',
        grants: ['final_mutual_conversation', 'final_mutual_witnessed'],
      },
    ],
  },
  {
    id: 'mutual-cut',
    speaker: 'Айріс',
    mood: 'firm',
    text: 'Айріс забирає конверт раніше, ніж ти договорюєш. «Оцього я й боялася. Що хтось зрадіє за нас швидше, ніж ми самі щось зрозуміємо». Лео відступає на крок — не від неї, від тебе. «Дякую за місце біля вікна. Далі ми якось без підказок». Вони домовляються на вівторок. Про що саме, тобі не кажуть.',
    options: [
      {
        id: 'mutual-cut-back',
        label: 'Відійти до гостей',
        next: 'gathering',
        grants: ['final_mutual_conversation', 'final_mutual_interrupted'],
      },
    ],
  },
];
