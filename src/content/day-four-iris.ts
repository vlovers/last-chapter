import type { DialogueStory } from '../game/dialogue';
import { irisCoverDayFourNodes, irisCoverDayFourOption } from './iris-cover-commission';

/** День четвертий: право Айріс вирішувати, що станеться з її листом. */
export const irisDecision: DialogueStory = {
  start: 'arrival',
  nodes: [
    {
      id: 'arrival',
      staging: [
        { kind: 'move', actor: 'visitor', x: 240, y: 235 },
        { kind: 'face', actor: 'visitor', direction: 'left' },
      ],
      speaker: 'Оповідач',
      text: 'На четвертий ранок дощ стихає. Айріс ставить на прилавок альбом і дістає олівець із волосся. «Знову шукала його в усіх кишенях. Добре хоч пензлі туди не ховаю»',
      textWhen: [
        {
          requires: ['iris_felt_pressured'],
          text: 'На четвертий ранок дощ стихає. Айріс зупиняється за крок від прилавка й альбома не кладе. «Минулого разу я пішла, бо мене штовхали в спину. Сьогодні прийшла сама. Тож про лист або починаю я, або ніхто». Вона чекає, поки ти кивнеш, і лише тоді сідає.',
        },
        {
          requires: ['iris_requested_privacy'],
          text: 'На четвертий ранок дощ стихає. Айріс ставить на прилавок альбом і дивиться на шухляду за касою. «Він іще там? — питає вона. — Добре. Дякую, що не чіпав». І аж тоді дістає олівець із волосся, наче дозволила собі залишитися.',
        },
      ],
      options: [{ id: 'welcome', label: 'Запропонувати чай і вислухати Айріс', next: 'welcome' }],
    },
    {
      id: 'welcome',
      speaker: 'Айріс',
      text: 'Ти ставиш перед Айріс чашку чаю. Вона відкриває альбом на сторінці з ескізами вітрини. «Я всю дорогу думала, який малюнок повісити біля вікна. Можна я спершу просто посиджу тут?»',
      textWhen: [
        {
          requires: [
            'iris_letter_pressured_day4',
            'opened_private_letter',
            'iris_letter_breach_admitted',
          ],
          text: 'Айріс відсуває конверт із порушеною печаткою. «Ти зізнався, що відкрив його без дозволу, а потім ще й наполягав на передачі Лео». Вона закриває альбом. «Про лист більше не говоримо. Малюнки можу показати».',
        },
        {
          requires: ['iris_letter_pressured_day4', 'iris_letter_breach_admitted'],
          text: 'Айріс закриває альбом. «Ти зізнався, що відкрив лист без дозволу, а потім ще й наполягав на передачі Лео». Вона відсуває конверт. «Про лист більше не говоримо. Можемо подивитися малюнки».',
        },
        {
          requires: ['iris_letter_pressured_day4', 'opened_private_letter'],
          text: 'Айріс бачить зім’ятий край печатки. «Я просила не тиснути на мене щодо листа. І ще хочу зрозуміти, чому конверт відкритий». Вона відсуває його. «Можемо поговорити про малюнки, але не про передачу листа».',
        },
        {
          requires: ['iris_letter_pressured_day4', 'iris_letter_choice_respected'],
          text: 'Айріс відсуває альбом. «Ти сказав, що це мій вибір, а потім знову почав переконувати». Вона помовчала. «Можемо подивитися малюнки. Але лист сьогодні не обговорюємо».',
        },
        {
          requires: ['iris_letter_pressured_day4'],
          text: 'Айріс кладе долоню на конверт. «Я чула твої аргументи. Від цього він не став легшим». Вона піднімає очі. «Хочеш залишитися — допоможи вибрати малюнок для вітрини».',
        },
        {
          requires: [
            'opened_private_letter',
            'iris_letter_breach_admitted',
            'iris_letter_choice_respected',
          ],
          text: 'Айріс дивиться на порушену печатку. «Я почула твоє зізнання. І дякую, що тепер не вирішуєш за мене, кому віддати лист. Але довіра не повертається за одну розмову». Вона підсуває тобі альбом. «Краще поговорімо про малюнки».',
        },
        {
          requires: ['opened_private_letter', 'iris_letter_choice_respected'],
          text: 'Айріс дивиться на порушену печатку. «Дякую, що не вирішуєш за мене, кому віддати лист. Але я все ще хочу зрозуміти, чому його відкрили». Вона залишає конверт біля альбому. «Краще поговорімо про малюнки».',
        },
        {
          requires: ['iris_letter_breach_admitted'],
          text: 'Айріс закриває альбом. «Я почула, що ти відкрив лист. Зараз не хочу знову це обговорювати». Вона дістає олівець. «Про малюнки поговорити можу. Якщо без розпитувань про конверт»',
        },
        {
          requires: ['iris_exhibition_plan_heard'],
          text: 'Айріс перегортає альбом на сторінку з трьома ескізами. «Я все ще думаю, який повісити біля вікна. Той із дахами чи той, де Френк заснув на книжках? І не кажи “обидва” — рамка одна».',
        },
        {
          requires: ['iris_day_four_letter_fear_heard'],
          text: 'Айріс відсуває конверт до краю столу. «Я поки не перечитувала. Зате двічі заварила чай й обидва рази забула випити. Розкажи краще, що нового в книгарні»',
        },
        {
          requires: ['iris_day_four_letter_feeling_heard'],
          text: '«Конверт досі тут, бачиш?» Айріс торкається обкладинки альбому. «Але я хоча б перестала дивитися на нього щохвилини. Можемо поговорити про щось приємніше?»',
        },
        {
          requires: ['iris_letter_choice_respected'],
          text: 'Айріс залишає конверт поруч з альбомом. «Дякую, що не вирішуєш за мене, кому його віддати. Я ще не готова говорити про це з Лео». Вона підсуває тобі ескіз вітрини. «Краще скажи, як тобі цей малюнок».',
        },
        {
          requires: ['opened_private_letter'],
          text: 'Айріс помічає порушену печатку на конверті. «Хтось його відкривав?» — тихо питає вона. Вона ще не знає, хто це зробив, і кладе конверт біля альбому. «Я хочу сама вирішити, що з ним робити».',
        },
        {
          requires: ['saw_envelope'],
          text: 'Ти кладеш перед Айріс знайдений конверт, ім’ям догори. Вона впізнає його й довго розглядає край. «Я писала це Лео сім років тому. Дивно: папір майже не змінився. Можна він поки полежить тут, біля мене?»',
        },
      ],
      options: [
        {
          id: 'iris-letter-feeling',
          requires: ['saw_envelope'],
          label: '«Хочеш, я поки покладу конверт під альбом?»',
          next: 'iris-letter-feeling',
          unless: [
            'iris_day_four_letter_feeling_heard',
            'iris_letter_pressured_day4',
            'iris_letter_breach_admitted',
          ],
        },
        {
          id: 'iris-letter-ask',
          requires: ['saw_envelope'],
          label: '«Що саме тебе лякає в цьому конверті?»',
          next: 'iris-letter-ask',
          unless: [
            'iris_day_four_letter_fear_heard',
            'iris_letter_pressured_day4',
            'iris_letter_breach_admitted',
          ],
        },
        {
          id: 'letter',
          label: '«Можемо поговорити про лист»',
          next: 'letter',
          requires: ['saw_envelope'],
          unless: ['iris_letter_pressured_day4', 'iris_letter_breach_admitted'],
        },
        {
          id: 'iris-exhibition-plan',
          label: '«Якою ти хочеш зробити виставку на п’ятий день?»',
          next: 'iris-exhibition-plan',
          unless: ['iris_exhibition_plan_heard'],
        },
        irisCoverDayFourOption,
        { id: 'art', label: '«Розкажи про свої малюнки»', next: 'art' },
        {
          id: 'quiet-star',
          label: '«У вікні майстерні висіла паперова зірка»',
          next: 'quiet-star',
          requires: ['quiet_evening_paper_star_seen'],
          unless: ['iris_paper_star_discussed'],
        },
        {
          id: 'margin-note',
          label: '«На звороті аркуша є запис і число сімнадцять»',
          next: 'margin-note',
          requires: ['quiet_evening_margin_warning_seen'],
          unless: ['iris_margin_note_discussed'],
        },
        {
          id: 'quiet-page',
          label: '«Учора в книгарні знайшовся аркуш рукопису»',
          next: 'quiet-page',
          requires: ['quiet_evening_page_found'],
          unless: ['iris_quiet_page_discussed'],
        },
        { id: 'past', label: '«Що для тебе змінилося після повернення?»', next: 'past' },
        {
          id: 'iris-boundaries',
          label: '«Пані Міллер вже питає, коли ти розпакуєш валізу?»',
          next: 'iris-boundaries',
          unless: ['iris_day_four_boundary_heard'],
        },
        { id: 'leave', label: '«Не поспішай із рішенням»', next: 'end' },
      ],
    },
    ...irisCoverDayFourNodes,
    {
      id: 'iris-letter-feeling',
      speaker: 'Айріс',
      text: '«Дякую. Нехай поки буде тут». Вона кладе долоню поруч із конвертом. «Я пам’ятаю, як несла його до книгарні. А що написала перед підписом — уже ні. Дивно боятися власних слів»',
      options: [
        {
          id: 'iris-letter-feeling-return',
          label: '«Гаразд. А що ти малювала всю ніч?»',
          next: 'art',
          grants: ['iris_day_four_letter_feeling_heard'],
        },
      ],
    },
    {
      id: 'iris-letter-ask',
      speaker: 'Айріс',
      text: '«Що перечитаю й знову почну чекати, ніби мені двадцять». Айріс дивиться на мокре скло. «Або прочитаю й нічого не відчую. Я ще не знаю, що з цього гірше»',
      options: [
        {
          id: 'iris-letter-ask-return',
          label: '«Якщо хтось запитає, скажу, що ми пили чай»',
          next: 'iris-boundaries',
          unless: ['iris_day_four_boundary_heard'],
          grants: ['iris_day_four_letter_fear_heard'],
        },
        {
          id: 'iris-letter-ask-back',
          label: '«Якщо хтось запитає, скажу, що ми пили чай»',
          next: 'welcome',
          requires: ['iris_day_four_boundary_heard'],
          grants: ['iris_day_four_letter_fear_heard'],
        },
      ],
    },
    {
      id: 'iris-boundaries',
      speaker: 'Айріс',
      text: '«Пані Міллер уже тричі запитала, коли я нарешті розпакую валізу». Айріс стукає олівцем по столу. «Я ще навіть не вирішила, де купити зубну пасту».',
      options: [
        {
          id: 'iris-boundaries-stay',
          label: '«Може, вона просто скучила?»',
          next: 'iris-boundaries-choice',
          grants: ['iris_day_four_respected_freedom'],
        },
        {
          id: 'iris-boundaries-belong',
          label: '«Тебе більше дратує питання чи сама валіза?»',
          next: 'iris-boundaries-choice',
          grants: ['iris_day_four_supported_belonging'],
        },
      ],
    },
    {
      id: 'iris-boundaries-choice',
      speaker: 'Айріс',
      text: '«І те, й інше». Вона відсуває альбом. «Вибач. Ти тут ні до чого. Просто сьогодні кожен другий знає, що мені робити далі».',
      textWhen: [
        {
          requires: ['iris_day_four_respected_freedom'],
          text: '«Може, й скучила. Але це не означає, що їй можна розкладати мої речі по шафах». Айріс зітхає. «Ти теж вважаєш, що я знову втечу?»',
        },
        {
          requires: ['iris_day_four_supported_belonging'],
          text: '«Валіза хоча б мовчить». Айріс сміється, але швидко стихає. «Якщо я її розпакую, всі вирішать, що я залишаюся. А якщо ні — що збираюся втекти».',
        },
      ],
      options: [
        {
          id: 'iris-boundaries-followup-honest',
          label: '«Не знаю. Ти сама хочеш залишитися?»',
          next: 'iris-boundaries-followup',
          grants: ['iris_day_four_boundary_asked_directly'],
        },
        {
          id: 'iris-boundaries-followup-joke',
          label: '«Можеш для початку купити зубну пасту»',
          next: 'iris-boundaries-followup',
          grants: ['iris_day_four_boundary_joked'],
        },
      ],
    },
    {
      id: 'iris-boundaries-followup',
      speaker: 'Айріс',
      text: '«Оце вже схоже на план». Вона записує щось на полях альбому. «Зубна паста, кава, а потім — світові рішення. Саме в такому порядку».',
      textWhen: [
        {
          requires: ['iris_day_four_boundary_asked_directly'],
          text: '«Сьогодні — так. А за місяць не знаю». Айріс дивиться на тебе. «Тільки не розповідай пані Міллер, що я сказала слово “сьогодні”. Вона вже принесе мені ключі від запасної кімнати».',
        },
        {
          requires: ['iris_day_four_boundary_joked'],
          text: 'Айріс нарешті сміється по-справжньому. «Гаразд. Але якщо в крамниці лише м’ятна, я знову поїду». Вона ховає олівець за вухо.',
        },
      ],
      options: [
        {
          id: 'iris-boundaries-back',
          label: '«Гаразд, не затримуватиму тебе»',
          next: 'welcome',
          grants: ['iris_day_four_boundary_heard'],
        },
      ],
    },
    {
      id: 'iris-exhibition-plan',
      speaker: 'Айріс',
      text: '«Хочу повісити три малюнки до читання. Але без підписів із чужими адресами. І не хочу, щоб пані Міллер влаштувала екскурсію моїм минулим». Вона розкладає аркуші: вікно пекарні, порожній перон і світло книгарні. «Потрібно вирішити, що побачать люди, а що залишиться в альбомі».',
      options: [
        {
          id: 'iris-exhibition-open',
          label: '«Обери роботи й підписи сама; я підготую місце»',
          next: 'iris-exhibition-result',
          grants: ['iris_exhibition_artist_controls'],
        },
        {
          id: 'iris-exhibition-private',
          label: '«Можемо показати лише одну роботу — або жодної»',
          next: 'iris-exhibition-result',
          grants: ['iris_exhibition_private_choice'],
        },
      ],
    },
    {
      id: 'iris-exhibition-result',
      speaker: 'Айріс',
      text: 'Айріс довго розглядає малюнки, тоді прибирає один до папки. «Я хотіла показати все, щоб довести, що не боюся. Але це погана причина для виставки». Вона бере чисті картки для підписів.',
      textWhen: [
        {
          requires: ['iris_exhibition_artist_controls'],
          text: '«Тоді я сама напишу назви. Три малюнки — якщо завтра не передумаю. А ти допоможеш знайти місце, де їх буде добре видно». Вона вже вимірює поглядом стіну біля вікна.',
        },
        {
          requires: ['iris_exhibition_private_choice'],
          text: '«Почну з одного вікна. Інші поки залишаться в альбомі». Айріс усміхається: «Уперше це схоже на мою виставку, а не на пояснювальну записку для міста».',
        },
      ],
      options: [
        {
          id: 'iris-exhibition-result-back',
          label: 'Повернутися до розмови',
          next: 'welcome',
          grants: ['iris_exhibition_plan_heard'],
        },
      ],
    },
    {
      id: 'art',
      speaker: 'Айріс',
      text: '«Оце вікно пекарні. Мара сказала, що булочки на малюнку замалі. Довелося пояснити, що то вазони». Айріс усміхається. «А це ваше — зі світлом над касою. Учора було добре видно крізь дощ»',
      options: [
        {
          unless: ['iris_exhibition_plan_heard'],
          id: 'art-back',
          label: '«Тут завжди знайдеться місце для твоїх малюнків»',
          next: 'iris-exhibition-plan',
          grants: ['iris_offered_exhibition'],
        },
        {
          id: 'art-done-back',
          label: '«Гарне світло. Покажеш, коли захочеш»',
          next: 'welcome',
          requires: ['iris_exhibition_plan_heard'],
        },
      ],
    },
    {
      id: 'quiet-star',
      speaker: 'Айріс',
      text: '«У майстерні? Там колись працював палітурник. Мама носила йому рукописи, коли боялася зіпсувати сторінки степлером». Айріс відсуває чашку. «А зірки ми вирізали разом. Тільки наші були з обгорток від цукерок».',
      options: [
        {
          id: 'quiet-star-ask',
          label: '«Може, хтось досі користується майстернею?»',
          next: 'quiet-star-memory',
          grants: ['iris_paper_star_workshop_questioned'],
        },
        {
          id: 'quiet-star-joke',
          label: '«Френк вважає, що це його нова територія»',
          next: 'quiet-star-memory',
        },
      ],
    },
    {
      id: 'quiet-star-memory',
      speaker: 'Айріс',
      text: '«Палітурник помер давно. Ключі мала його сестра, але я не бачила її років десять». Айріс усміхається, коли Френк намагається залізти в її сумку. «Я не хочу бігти туди з ліхтарем. Можемо просто запитати, чи майстерню хтось орендує».',
      options: [
        {
          id: 'quiet-star-inquire',
          label: '«Запитаю про майстерню, не згадуючи твою маму»',
          next: 'quiet-star-result',
          grants: ['iris_workshop_discreet_inquiry'],
        },
        {
          id: 'quiet-star-wait',
          label: '«Добре, не будемо поспішати»',
          next: 'quiet-star-result',
          grants: ['iris_workshop_left_uninvestigated'],
        },
      ],
    },
    {
      id: 'quiet-star-result',
      speaker: 'Айріс',
      text: '«Дякую. Якщо там справді хтось працює, я б хотіла побачити старі палітурки. Не обов’язково сьогодні». Вона забирає Френка зі своєї сумки й повертається до альбому.',
      options: [
        {
          id: 'quiet-star-back',
          label: 'Повернутися до розмови',
          next: 'welcome',
          grants: ['iris_paper_star_discussed'],
        },
      ],
    },
    {
      id: 'margin-note',
      speaker: 'Айріс',
      text: '«Сімнадцять?» Айріс забирає руку з альбому. «Мама нумерувала коробки з чернетками. Але це може бути будь-що. Де ти знайшов напис?»',
      options: [
        {
          id: 'margin-box',
          label: '«Може, йдеться про коробку з рукописами?»',
          next: 'margin-box',
          grants: ['iris_margin_box_theory'],
        },
        {
          id: 'margin-date',
          label: '«Може, це дата?»',
          next: 'margin-date',
          grants: ['iris_margin_date_theory'],
        },
      ],
    },
    {
      id: 'margin-box',
      speaker: 'Айріс',
      text: '«Колись коробки стояли в майстерні палітурника. Я пам’ятаю одну з синьою стрічкою, але не номер». Вона зітхає. «Не хочу, щоб ти через мій здогад перевернув чужу майстерню».',
      options: [
        {
          id: 'margin-box-back',
          label: '«Спершу запитаємо власника»',
          next: 'margin-note-end',
        },
      ],
    },
    {
      id: 'margin-date',
      speaker: 'Айріс',
      text: '«Сімнадцятого ми святкували день народження бабусі. А ще це може бути номер сторінки». Айріс усміхається. «Бачиш? Я вже вигадала три пояснення й жодного не довела».',
      options: [
        {
          id: 'margin-date-back',
          label: '«Занотуємо всі версії»',
          next: 'margin-note-end',
        },
      ],
    },
    {
      id: 'margin-note-end',
      speaker: 'Айріс',
      text: '«Домовилися. Тільки мій здогад про мамині коробки не переказуй як відповідь. Я ж номера не пам’ятаю». Френк тягнеться до олівця, і Айріс встигає його перехопити.',
      options: [
        {
          id: 'margin-note-return',
          label: 'Повернутися до розмови',
          next: 'welcome',
          grants: ['iris_margin_note_discussed'],
        },
      ],
    },
    {
      id: 'quiet-page',
      speaker: 'Айріс',
      text: 'Айріс упізнає маленькі зірочки на полях. «Мама так позначала місця, до яких хотіла повернутися. Вона завжди ставила три зірки, навіть якщо виправляла одне слово». Айріс проводить поглядом по аркушу. «А тут лише дві».',
      options: [
        {
          id: 'quiet-page-stars',
          label: '«Може, третю зірку хтось стер?»',
          next: 'quiet-page-stars',
        },
        {
          id: 'quiet-page-window',
          label: '«Чому в уривку залишили вікно відчиненим?»',
          next: 'quiet-page-window',
        },
        {
          id: 'quiet-page-privacy',
          label: '«Не будемо поки показувати аркуш іншим»',
          next: 'quiet-page-choice',
        },
      ],
    },
    {
      id: 'quiet-page-stars',
      speaker: 'Айріс',
      text: '«Або це взагалі не її рука». Вона дістає з альбому стару листівку. У кутку — три зірки, намальовані синім чорнилом. «Я зберігала це як закладку. Навіть не думала, що колись доведеться порівнювати почерк».',
      options: [
        {
          id: 'quiet-page-compare',
          label: 'Порівняти листівку й аркуш, не роблячи висновків',
          next: 'quiet-page-choice',
          grants: ['iris_quiet_page_stars_compared'],
        },
        {
          id: 'quiet-page-no-compare',
          label: '«Можеш прибрати листівку. Не обов’язково зараз»',
          next: 'quiet-page-choice',
        },
      ],
    },
    {
      id: 'quiet-page-window',
      speaker: 'Айріс',
      text: '«У дитинстві я думала, що це про втечу. Але в маминому романі вікна відчиняли, коли чекали на когось». Вона замовкає. «Хоча це не доводить, що сторінка з того роману».',
      options: [
        {
          id: 'quiet-page-note-window',
          label: 'Записати здогад про вікно, не називаючи його фактом',
          next: 'quiet-page-choice',
          grants: ['iris_quiet_page_window_theory'],
        },
        {
          id: 'quiet-page-leave-window',
          label: '«Поки залишимо це питання відкритим»',
          next: 'quiet-page-choice',
        },
      ],
    },
    {
      id: 'quiet-page-choice',
      speaker: 'Айріс',
      text: '«Я не знаю, хто приніс сторінку. І не впевнена, що хочу дізнатися сьогодні». Вона повертає аркуш. «Але якщо ти щось робитимеш із ним, скажи мені спершу».',
      options: [
        {
          id: 'quiet-page-respect',
          label: '«Залишу аркуш у себе й спершу поговорю з тобою»',
          next: 'quiet-page-result',
          grants: ['iris_quiet_page_discussed', 'iris_quiet_page_privacy_respected'],
        },
        {
          id: 'quiet-page-ask',
          label: '«Спитаю в когось про почерк, але без імен»',
          next: 'quiet-page-result',
          grants: ['iris_quiet_page_discussed', 'iris_quiet_page_identity_questioned'],
        },
      ],
    },
    {
      id: 'quiet-page-result',
      speaker: 'Айріс',
      text: '«Гаразд. Тільки не перетворюй мою маму на загадку для всього міста». Вона прибирає листівку назад до альбому.',
      textWhen: [
        {
          requires: ['iris_quiet_page_privacy_respected'],
          text: '«Дякую. Я сама ще не знаю, чи готова повертатися до її рукописів». Айріс обережно закриває альбом, але залишає руку на обкладинці.',
        },
        {
          requires: ['iris_quiet_page_identity_questioned'],
          text: '«Тільки без імен і без фотографій сторінки», — каже Айріс. «Я хочу знати, якщо хтось її впізнає. Раніше за плітки».',
        },
      ],
      options: [{ id: 'quiet-page-return', label: 'Повернутися до розмови', next: 'welcome' }],
    },
    {
      id: 'past',
      speaker: 'Айріс',
      text: '«Учора зайшла до старої квартири й пів години шукала вимикач. Його перенесли на іншу стіну». Айріс сміється. «А я вже встигла розсердитися на все місто. Виявилося, достатньо спитати маму»',
      options: [
        {
          id: 'past-back',
          label: '«Зате тепер знаєш, де світло»',
          next: 'welcome',
          grants: ['iris_supported_autonomy'],
        },
      ],
    },
    {
      id: 'letter',
      speaker: 'Айріс',
      text: '«Я це писала Лео. Колись. Не знаю, чи хочу, щоб він читав. І, будь ласка, не вирішуй за мене, що з цим робити. Я сама ще не вирішила».',
      textWhen: [
        {
          requires: [
            'iris_letter_pressured_day4',
            'opened_private_letter',
            'iris_letter_breach_admitted',
          ],
          text: '«Ти вже зізнався, що відкрив лист, а потім наполягав на його передачі», — нагадує Айріс. «Я попросила залишити цю тему. Не починаймо її знову».',
        },
        {
          requires: ['iris_letter_pressured_day4', 'iris_letter_breach_admitted'],
          text: '«Ти вже зізнався, що відкрив лист, а потім наполягав на його передачі», — нагадує Айріс. «Я попросила залишити цю тему. Не починаймо її знову».',
        },
        {
          requires: ['iris_letter_pressured_day4', 'opened_private_letter'],
          text: 'Айріс бачить порушену печатку. «Я не знаю, хто відкрив лист, але вже попросила не тиснути на мене щодо його передачі. Залишмо це».',
        },
        {
          requires: ['iris_letter_pressured_day4'],
          text: '«Я вже попросила не повертатися до листа», — каже Айріс. «Поговорімо про малюнки або просто випиймо чаю».',
        },
        {
          requires: ['opened_private_letter', 'iris_letter_breach_admitted'],
          text: '«Ти вже сказав, що відкрив конверт», — каже Айріс. «Це не означає, що тепер можна вирішувати за мене. Я сама визначу, чи прочитає Лео лист».',
        },
        {
          requires: ['iris_letter_breach_admitted'],
          text: '«Ти вже зізнався, що відкрив мій лист без дозволу», — каже Айріс. «Я не готова вирішувати, чи передавати його Лео. Будь ласка, не квап мене».',
        },
        {
          requires: ['opened_private_letter'],
          text: 'Айріс торкається зім’ятої печатки. «Хтось відкрив мій лист. Я ще не знаю, хто. І точно не готова віддавати його Лео». Вона залишає конверт біля альбому.',
        },
      ],
      options: [
        {
          id: 'respect',
          label: '«Лист залишиться запечатаним, доки ти не вирішиш»',
          next: 'respect',
          unless: [
            'opened_private_letter',
            'iris_letter_pressured_day4',
            'iris_letter_breach_admitted',
          ],
          grants: ['iris_letter_choice_respected'],
        },
        {
          id: 'respect-opened',
          label: '«Ти вирішуєш, що буде з листом. Я не передаватиму його без згоди»',
          next: 'respect',
          requires: ['opened_private_letter'],
          unless: ['iris_letter_pressured_day4'],
          grants: ['iris_letter_choice_respected'],
        },
        {
          id: 'admit-opened',
          label: '«Я порушив печатку без дозволу. Мені шкода»',
          next: 'breach',
          requires: ['opened_private_letter'],
          unless: ['iris_letter_breach_admitted', 'iris_letter_pressured_day4'],
          grants: ['iris_letter_breach_admitted'],
        },
        {
          id: 'offer',
          label: '«Я можу передати його лише з твоєї згоди»',
          next: 'offer',
          unless: [
            'opened_private_letter',
            'iris_letter_pressured_day4',
            'iris_letter_breach_admitted',
          ],
          grants: ['iris_letter_delivery_offered'],
        },
        {
          id: 'pressure',
          label: '«Лео має прочитати його просто зараз»',
          next: 'pressure',
          unless: ['iris_letter_pressured_day4'],
          grants: ['iris_letter_pressured_day4'],
        },
        {
          suspend: true,
          repeatability: 'repeatable',
          id: 'letter-back',
          label: '«Повернімося до інших тем»',
          next: 'welcome',
        },
      ],
    },
    {
      id: 'respect',
      speaker: 'Айріс',
      text: '«Дякую. Мені треба було трохи часу, а не ще одна людина, яка каже, що робити». Вона знову відкриває альбом.',
      textWhen: [
        {
          requires: ['opened_private_letter'],
          text: '«Я сама вирішу, що буде далі», — каже Айріс і знову відкриває альбом. Ти згадуєш порушену печатку: теперішня повага не скасовує того, що вже сталося.',
        },
      ],
      options: [{ id: 'respect-back', label: 'Повернутися до розмови', next: 'welcome' }],
    },
    {
      id: 'offer',
      speaker: 'Айріс',
      text: '«Може, попрошу тебе передати. Але не сьогодні. Спершу сама з ним поговорю — якщо він узагалі захоче говорити».',
      options: [
        {
          id: 'offer-back',
          label: '«Я нічого не передаватиму без дозволу»',
          next: 'welcome',
          grants: ['iris_letter_choice_respected'],
        },
      ],
    },
    {
      id: 'breach',
      speaker: 'Айріс',
      text: 'Айріс дивиться на тебе, потім на конверт. «Треба було спитати. Я зараз не можу просто сказати, що все гаразд. І не проси мене відповісти на твоє вибачення прямо зараз». Вона притискає альбом до себе.',
      options: [{ id: 'breach-back', label: '«Я почув. Не квапитиму тебе»', next: 'welcome' }],
    },
    {
      id: 'pressure',
      speaker: 'Айріс',
      text: 'Вона закриває альбом. «Я ж сказала, що сама вирішу. Чому ти все одно наполягаєш?» Вона прибирає малюнок у сумку.',
      options: [{ id: 'pressure-back', label: '«Вибач. Це твоє рішення»', next: 'welcome' }],
    },
    {
      id: 'end',
      staging: [{ kind: 'exit', actor: 'visitor' }],
      speaker: 'Оповідач',
      text: 'Айріс прибирає альбом у сумку. «Малюнок вікна поки залишу тут», — каже вона й кладе аркуш подалі від мокрих чашок. Ти знаходиш для нього сухе місце біля вітрини.',
      textWhen: [
        {
          requires: ['opened_private_letter', 'iris_letter_breach_admitted'],
          text: 'Айріс залишає малюнок вікна подалі від мокрих чашок. Конверт із порушеною печаткою лежить за касою. «Я почула твоє зізнання, але зараз не хочу це обговорювати», — каже вона. Ти зачиняєш шухляду.',
        },
        {
          requires: ['opened_private_letter'],
          text: 'Айріс залишає малюнок вікна біля вітрини й ще раз дивиться на порушену печатку. «Я не знаю, хто відкрив конверт. Не передавай його нікому». Ти кладеш лист за касу й зачиняєш шухляду.',
        },
        {
          requires: ['iris_letter_breach_admitted'],
          text: 'Айріс залишає малюнок вікна біля вітрини. «Я почула твоє зізнання, але зараз не хочу говорити про лист», — каже вона. Ти залишаєш конверт за касою й зачиняєш шухляду.',
        },
        {
          requires: ['saw_envelope'],
          text: 'Айріс прибирає альбом у сумку. «Малюнок вікна поки залишу тут», — каже вона й кладе аркуш подалі від мокрих чашок. Конверт залишається за касою: передавати його Лео вона не просила. Ти зачиняєш шухляду.',
        },
      ],
      options: [],
    },
  ],
};
