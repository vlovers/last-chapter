import type { DialogueStory } from '../game/dialogue';
import { maraWindowTableNodes } from './mara-window-table';

/** День 1, друга відвідувачка. Український сценарний фрагмент. */
export const maraVisit: DialogueStory = {
  start: 'arrival',
  nodes: [
    {
      id: 'arrival',
      staging: [
        { kind: 'move', actor: 'visitor', x: 240, y: 235 },
        { kind: 'face', actor: 'visitor', direction: 'left' },
      ],
      speaker: 'Оповідач',
      text: 'Надворі дощ стає густішим. До книгарні заходить дівчина в борошні на рукаві й ставить на прилавок паперовий пакунок. Пахне корицею.',
      options: [{ id: 'hello', label: 'Привітатися', next: 'hello' }],
    },
    {
      id: 'hello',
      speaker: 'Мара',
      text: '«Я з пекарні навпроти. Бачила, як ви зранку воювали з дверима. Рахунок поки два-нуль на користь дверей?» Мара ставить пакет на прилавок, потім забирає його з мокрої плями. «Булочки принесла. Тільки з маком не беріть — я її надкусила на переході. Хотіла перевірити, чи не отруїмо сьогодні пів міста».',
      options: [
        {
          grants: ['mara_door_joke_shared'],
          id: 'joke',
          label: '«Двері перемагають. Може, їм зарплату платити?»',
          next: 'gift',
        },
        {
          grants: ['mara_buns_thanked'],
          id: 'thank',
          label: '«Дякую. Я ще з касою не домовляюся, а мене вже годують»',
          next: 'gift',
        },
      ],
    },
    {
      textWhen: [
        {
          requires: ['mara_door_joke_shared'],
          text: '«Завтра принесу клинець. Сем ним підпирає дверцята печі й називає це технічним рішенням». Мара підсуває пакет. «Слухай, давай на “ти”: тут так заведено, хіба що з пані Міллер не вийде. І ще одне прохання. Потрібна книжка для Лео. Він завжди перечитує останню сторінку. Каже, перевіряє, чи автор не схитрував».',
        },
        {
          requires: ['mara_buns_thanked'],
          text: '«Не дякуй завчасно — Сем сьогодні переплутав цукор із сіллю. Ці я перевірила особисто: вони із корицею, а не із сюрпризом». Мара знімає з рукава борошно. «А ще — нічого, що я вже на “ти”? — шукаю книжку для Лео. Він перечитує останню сторінку навіть удруге. Упертий, як тісто без дріжджів».',
        },
      ],
      id: 'gift',
      speaker: 'Мара',
      text: '«Тільки начальниці не кажи про безкоштовні булочки. Вона вже рахує корицю по грамах». Мара поправляє рукав. «У нас тут усі на “ти”, крім пані Міллер, то звикай. А ще мені потрібна книжка для хлопця. Він перечитує останню сторінку, навіть коли знає, чим усе закінчиться».',
      options: [
        { id: 'trains', label: '«Що він любить, окрім книжок?»', next: 'trains' },
        { id: 'meaning', label: '«Це подарунок чи натяк?»', next: 'meaning' },
        { id: 'professional', label: '«Зараз подивимося, що є на полицях»', next: 'order' },
        { id: 'talk', label: '«Маєш хвилинку просто поговорити?»', next: 'topics' },
      ],
    },
    {
      id: 'trains',
      speaker: 'Мара',
      text: '«Потяги. Старі вокзали. Одного разу Лео запізнився на вечерю, бо фотографував табло на станції». Мара закочує очі. «А потім пів години пояснював мені, чому там неправильно вказано час».',
      options: [
        {
          id: 'to-order-trains',
          label: 'Запропонувати книжку',
          next: 'order',
          grants: ['leo_likes_trains'],
        },
      ],
    },
    {
      id: 'meaning',
      speaker: 'Мара',
      text: '«Подарунок. Принаймні я так задумала». Мара мнеться біля полиці. «Лео Марш. Ми вчора посварилися через дурницю: він спізнився, я сказала, що мені байдуже, а потім образилася, що повірив. Не хочу вкладати вибачення в книжку. Хочу просто вибрати те, що йому сподобається».',
      options: [
        {
          id: 'to-order-meaning',
          label: 'Запропонувати книжку',
          next: 'order',
          grants: ['mara_talked_about_leo'],
        },
      ],
    },
    {
      id: 'order',
      speaker: 'Оповідач',
      text: 'На полиці чекають три книжки. Одна — про старі залізничні станції. Друга — про дороги, які ми обираємо. Третя — про листи, які важко надіслати.',
      options: [
        {
          id: 'station',
          label: '«Скляна станція» — історичний роман про потяги',
          next: 'station',
          grants: ['sold_station'],
        },
        {
          id: 'roads',
          label: '«Мапи незавершених доріг» — про нові початки',
          next: 'roads',
          grants: ['sold_roads'],
        },
        {
          id: 'letters',
          label: '«Листи до незнайомця» — про щирі розмови',
          next: 'letters',
          grants: ['sold_letters'],
        },
      ],
    },
    {
      id: 'station',
      speaker: 'Мара',
      text: '«О, тут старий вокзал на обкладинці! Лео точно зависне над ним на пів години». Мара перевертає книжку. «Беру. Тільки загорни так, щоб не підглянув назву».',
      options: [{ id: 'finish-station', label: 'Загорнути подарунок', next: 'end' }],
    },
    {
      id: 'roads',
      speaker: 'Мара',
      text: '«Можемо читати разом. Хоча Лео знову забіжить наперед і випадково розкаже фінал». Мара закочує очі. «Беру. Може, цього разу витримає».',
      options: [{ id: 'finish-roads', label: 'Загорнути подарунок', next: 'end' }],
    },
    {
      id: 'letters',
      speaker: 'Мара',
      text: '«Листи? Він вирішить, що я натякаю йому щось написати». Мара ховає усмішку. «Ну й нехай. Беру».',
      options: [{ id: 'finish-letters', label: 'Загорнути подарунок', next: 'end' }],
    },
    {
      id: 'topics',
      hub: true,
      speaker: 'Мара',
      text: '«Маю кілька хвилин, поки Сем не почав шукати пакет із булочками». Мара спирається ліктями на прилавок. «Про що поговоримо?»',
      textWhen: [
        {
          requires: ['mara_fantasy_captain_supported'],
          text: '«Ось переказуватиму Анні нашу розмову про капітана — і знову почнеться». Мара усміхається. «Вона має сім причин, чому мандрівник кращий. Сьомий пункт — у нього немає корабельних боргів. Це вже не романтика, а бухгалтерія»',
        },
      ],
      options: [
        { id: 'fiction', label: 'Про книжкових героїв, яких важко любити', next: 'fiction' },
        { id: 'bakery', label: 'Про пекарню й маленькі катастрофи', next: 'bakery' },
        { id: 'town-life', label: 'Про життя, де всі всіх знають', next: 'town-life' },
        { id: 'trust', label: 'Розпитати про те, що сталося після сварки', next: 'trust-question' },
        {
          id: 'mara-own-morning',
          label: '«А ти взагалі встигаєш кудись вибратися після зміни?»',
          next: 'mara-own-morning',
          unless: ['mara_own_morning_heard'],
        },
        {
          id: 'mara-bakery-competition',
          label: '«А хто в Беллвіку пече найкращі булочки?»',
          next: 'mara-bakery-competition',
        },
        {
          id: 'mara-fantasy-couples',
          label: '«Ти коли-небудь сварилася з кимось через книжкову пару?»',
          next: 'mara-fantasy-couples',
        },
        {
          repeatability: 'repeatable',
          id: 'gift-now',
          label: '«Дякую за розмову. Повернімося до подарунка»',
          next: 'order',
        },
      ],
    },
    {
      id: 'fiction',
      speaker: 'Мара',
      text: '«Тут герой три розділи стежить за дівчиною, а авторка називає це романтикою». Мара стукає по обкладинці. «Я розумію, що він красивий, але дверний замок теж існує не просто так».',
      options: [
        {
          id: 'fiction-boundary',
          label: '«Такого хлопця — до себе? Нізащо»',
          next: 'fiction-boundary',
        },
        {
          id: 'fiction-disagree',
          label: '«А мені подобаються такі поганці в книжках»',
          next: 'fiction-disagree',
        },
        { id: 'fiction-ask', label: '«А який вчинок ти б не пробачила?»', next: 'fiction-ask' },
        { id: 'fiction-back', label: '«А про що ще поговоримо?»', next: 'topics' },
      ],
    },
    {
      id: 'fiction-boundary',
      speaker: 'Мара',
      text: '«От! На сторінці 86 він вліз до неї через вікно. У книжці це романтично, а в мене вдома після такого був би виклик поліції». Мара регоче.',
      options: [
        {
          id: 'boundary-deeper',
          label: '«А Лео знає, що ти так думаєш?»',
          next: 'boundary-deeper',
        },
        { id: 'boundary-return', label: '«Повернімося до книжок»', next: 'fiction' },
      ],
    },
    {
      id: 'fiction-disagree',
      speaker: 'Мара',
      text: '«Гаразд, він цікавий. Але після тієї пожежі міг би хоча б запитати, чи вона ціла». Мара стукає по обкладинці. «Натомість три сторінки описують його волосся!»',
      options: [
        {
          id: 'disagree-deeper',
          label: '«Може, цікаво саме спостерігати за катастрофою?»',
          next: 'fiction-ask',
        },
        { id: 'disagree-back', label: '«Ти мене переконала. Що ще?»', next: 'topics' },
      ],
    },
    {
      id: 'fiction-ask',
      speaker: 'Мара',
      text: '«Він украв її листи й назвав це турботою». Мара зводить брови. «Якби Лео поліз у мою пошту, я б спершу змінила пароль, а вже потім з ним говорила».',
      options: [
        { id: 'ask-personal', label: '«Ти зараз точно про книжки?»', next: 'personal' },
        {
          id: 'ask-respect',
          label: '«Не питатиму, якщо це особисте»',
          next: 'respect',
          grants: ['mara_boundaries_respected'],
        },
        { id: 'ask-return', label: '«А про інші теми?»', next: 'topics' },
      ],
    },
    {
      id: 'personal',
      speaker: 'Мара',
      text: '«Ні, сьогодні тільки про книжки». Мара крутить стрічку на пакеті. «Ми ж щойно познайомилися. Я навіть не знаю, як у тебе тут працює каса».',
      options: [
        { id: 'personal-respect', label: '«Звісно. Не поспішай»', next: 'respect' },
        { id: 'personal-joke', label: '«Тоді хоча б скажи, що за булочки»', next: 'bakery' },
      ],
    },
    {
      id: 'respect',
      speaker: 'Мара',
      text: '«Дякую». Мара посуває пакет ближче. «То що там у тебе з книжками? Бо я так і піду з булочками замість подарунка».',
      options: [
        { id: 'respect-more', label: '«Ще поговоримо?»', next: 'topics' },
        { id: 'respect-order', label: '«Виберімо книжку Лео»', next: 'order' },
      ],
    },
    {
      id: 'boundary-deeper',
      speaker: 'Мара',
      text: '«Лео вже чув усю мою лекцію про цього героя». Мара сміється. «А от начальниці я досі не сказала, що в неділю не вийду. Вона знову попросила підмінити Сема».',
      options: [
        { id: 'deeper-help', label: '«А якщо Сем сам відкриє пекарню?»', next: 'small-no' },
        {
          id: 'deeper-listen',
          label: '«Звучить виснажливо»',
          next: 'small-no',
          grants: ['mara_listened_about_work'],
        },
        { id: 'deeper-back', label: '«Можемо змінити тему»', next: 'topics' },
      ],
    },
    {
      id: 'small-no',
      speaker: 'Мара',
      text: '«Минулого разу Сем залишив тісто без нагляду, а потім сказав, що воно саме втекло з миски». Мара хитає головою. «Але це не означає, що я маю приходити у свій вихідний».',
      options: [
        { id: 'small-no-back', label: '«А тепер — щось приємніше?»', next: 'topics' },
        { id: 'small-no-order', label: '«Може, підберемо подарунок?»', next: 'order' },
      ],
    },
    {
      id: 'bakery',
      speaker: 'Мара',
      text: '«Сьогодні Сем загубив ціле деко булочок. Шукав у коморі, питав у постачальника, а потім знайшов у вимкненій духовці». Мара сміється. «Я вже встигла звинуватити кота з сусіднього двору»',
      options: [
        {
          id: 'bakery-joke',
          label: '«Тобі варто написати детектив про булочку»',
          next: 'bakery-joke',
        },
        { id: 'bakery-tired', label: '«Ти, мабуть, дуже рано встаєш»', next: 'bakery-tired' },
        { id: 'bakery-back', label: '«Про що ще поговоримо?»', next: 'topics' },
      ],
    },
    {
      id: 'bakery-joke',
      speaker: 'Мара',
      text: '«Назва вже є: “Остання крихта”. Підозрюваних четверо, але всі з маслом на руках». Вона підморгує. «Тільки не кажи пані Міллер. Вона вимагатиме продовження».',
      options: [
        { id: 'joke-return', label: '«Які ще в тебе історії?»', next: 'topics' },
        { id: 'joke-order', label: '«Подарунок для Лео чекає»', next: 'order' },
      ],
    },
    {
      id: 'bakery-tired',
      speaker: 'Мара',
      text: '«О четвертій тридцять. Одного разу я прийшла раніше за постачальника й хвилин десять не могла відчинити двері». Мара сміється. «Потім виявилося, що я крутила не той ключ».',
      options: [
        {
          id: 'tired-ask',
          label: '«Ого, о пів на п’яту! Тоді каву треба міцну»',
          next: 'bakery-silence',
        },
        { id: 'tired-return', label: '«Можемо поговорити про інше»', next: 'topics' },
      ],
    },
    {
      id: 'bakery-silence',
      speaker: 'Мара',
      text: '«Ще й як. Учора я цілу годину сиділа на сходах після зміни. Лео приніс каву й не став розпитувати. Це було дуже доречно».',
      options: [
        { id: 'silence-return', label: '«Дякую, що розповіла»', next: 'topics' },
        { id: 'silence-order', label: '«Давай знайдемо книжку»', next: 'order' },
      ],
    },
    {
      id: 'town-life',
      speaker: 'Мара',
      text: '«У Беллвіку варто лише підстригти чубчик — і до обіду всі знають, що ти пережила розрив і збираєшся до Парижа. А ти просто підстригла чубчик».',
      options: [
        { id: 'town-privacy', label: '«Тебе це дратує?»', next: 'town-privacy' },
        { id: 'town-warmth', label: '«А що тут найкраще?»', next: 'town-warmth' },
        { id: 'town-return', label: '«Змінимо тему?»', next: 'topics' },
      ],
    },
    {
      id: 'town-privacy',
      speaker: 'Мара',
      text: '«Іноді. Але коли я захворіла, хтось залишив суп під дверима. Я так і не дізналася хто. Це той самий Беллвік. Тут люди можуть бути нестерпні й неймовірно добрі за один день».',
      options: [
        { id: 'privacy-return', label: '«Розумію. Про що ще?»', next: 'topics' },
        { id: 'privacy-order', label: '«Час вибрати книжку»', next: 'order' },
      ],
    },
    {
      id: 'town-warmth',
      speaker: 'Мара',
      text: '«Коли після дощу запалюють ліхтарі. І коли Елеонора робить вигляд, що не рада гостям, але ставить третю чашку ще до дзвінка». Вона дивиться на полиці. «Добре, що тут знову світиться вікно».',
      options: [
        { id: 'warmth-return', label: '«Розкажи ще щось»', next: 'topics' },
        { id: 'warmth-order', label: '«Підберемо подарунок?»', next: 'order' },
      ],
    },
    {
      id: 'trust-question',
      speaker: 'Мара',
      text: '«Учора дочитала роман, де хлопець брехав дівчині двісті сторінок, а в кінці приніс квіти — і все, весілля». Мара фиркає. «Я б ті квіти йому повернула разом із чеком».',
      options: [
        {
          id: 'trust-forgive',
          label: '«І після цього вона його пробачила?»',
          next: 'trust-forgive',
          grants: ['mara_discussed_forgiveness'],
        },
        {
          id: 'trust-change',
          label: '«Може, він справді змінився за ці двісті сторінок?»',
          next: 'trust-change',
          grants: ['mara_discussed_change'],
        },
        {
          id: 'trust-quiet',
          label: '«Годі про цього хлопця. Як справи в пекарні?»',
          next: 'trust-respect',
          grants: ['mara_boundaries_respected'],
        },
      ],
    },
    {
      id: 'trust-forgive',
      speaker: 'Мара',
      text: '«Так! Він навіть не вибачився. Сказав: “Ти ж знаєш, який я”». Мара закриває очі. «Якби Лео таке сказав, я б змусила його перечитати весь розділ уголос»',
      options: [
        {
          id: 'trust-forgive-deeper',
          label: '«А ти б переписала останній розділ?»',
          next: 'trust-ending',
        },
        { id: 'trust-forgive-back', label: '«Повернімося до книжок»', next: 'topics' },
      ],
    },
    {
      id: 'trust-change',
      speaker: 'Мара',
      text: '«Може, він і справді змінився. Але автор міг хоча б дати їй дві сторінки подумати! Вона погодилася ще до того, як він зняв пальто». Мара відсуває книжку. «Я б так швидко не вирішила».',
      options: [
        {
          id: 'trust-change-deeper',
          label: '«Автор хоча б пояснив, чому вона погодилася?»',
          next: 'trust-ending',
        },
        { id: 'trust-change-back', label: '«Змінимо тему»', next: 'topics' },
      ],
    },
    {
      id: 'trust-respect',
      speaker: 'Мара',
      text: '«О, про пекарню я можу годинами». Мара зітхає. «Сем знову переплутав корицю з мускатним горіхом. Три дека довелося переробляти».',
      options: [
        { id: 'trust-respect-bakery', label: '«Домовилися. Що нового в пекарні?»', next: 'bakery' },
        { id: 'trust-respect-order', label: '«Тоді оберімо подарунок»', next: 'order' },
      ],
    },
    {
      id: 'trust-ending',
      speaker: 'Мара',
      text: '«Тепер мені хочеться знайти автора й спитати, чи він узагалі колись сварився з живою людиною. Смішно: я прийшла по подарунок, а ми вже пів години сперечаємося про вигаданого хлопця».',
      options: [
        {
          id: 'trust-ending-more',
          label: '«Хочеш поговорити ще?»',
          next: 'topics',
          grants: ['mara_autonomy_discussed'],
        },
        {
          id: 'trust-ending-order',
          label: '«Давай виберемо книжку Лео»',
          next: 'order',
          grants: ['mara_autonomy_discussed'],
        },
      ],
    },
    {
      id: 'mara-own-morning',
      speaker: 'Мара',
      text: '«Сьогодні я сховала останню булочку за кавоваркою. Хотіла з’їсти після зміни, а Сем уже встиг написати на ній цінник». Мара сміється. «Довелося викупити власну випічку».',
      options: [
        {
          id: 'mara-morning-question',
          label: '«І що б ти робила у вільний ранок?»',
          next: 'mara-own-dream',
        },
        {
          id: 'mara-morning-exit',
          label: '«Можемо повернутися до книжок»',
          next: 'mara-own-finish',
        },
      ],
    },
    {
      id: 'mara-own-dream',
      speaker: 'Мара',
      text: '«Хочу поставити біля вікна пекарні маленький столик. Дві чашки, кілька книжок, вазочка з квітами». Мара усміхається. «Тільки Сем каже, що туди треба ставити коробки з серветками».',
      options: [
        {
          id: 'mara-dream-ask',
          label: '«Що тобі заважає спробувати вже цими вихідними?»',
          next: 'mara-own-obstacle',
        },
        {
          id: 'mara-dream-doubt',
          label: '«А якщо Сем займе стіл своїми коробками?»',
          next: 'mara-own-doubt',
        },
        {
          id: 'mara-dream-window-menu',
          label: '«А що б ти подавала за тим столиком?»',
          next: 'mara-window-table',
          unless: ['mara_window_plan_discussed'],
        },
      ],
    },
    {
      id: 'mara-own-obstacle',
      speaker: 'Мара',
      text: '«Якщо я не вийду, доведеться дзвонити Сему. Він минулого разу спалив два дека булочок». Мара зітхає. «Але я вже три неділі поспіль працюю за нього. Мене це дістало».',
      options: [
        {
          id: 'mara-obstacle-support',
          label: '«Ти ж не можеш працювати замість Сема вічно»',
          next: 'mara-own-counter',
        },
        {
          id: 'mara-obstacle-push',
          label: '«Хай Сем хоч раз сам розбереться»',
          next: 'mara-own-counter',
        },
      ],
    },
    {
      id: 'mara-own-doubt',
      speaker: 'Мара',
      text: '«Він уже зайняв підвіконня цукром. Якщо дам йому ще й стіл, завтра там стоятимуть мішки з борошном». Мара зітхає. «Може, доведеться купити стіл додому».',
      options: [
        {
          id: 'mara-doubt-continue',
          label: '«А ти можеш поставити столик після закриття?»',
          next: 'mara-own-counter',
        },
        {
          id: 'mara-doubt-leave',
          label: '«Тоді поки не кажи Сему про столик»',
          next: 'mara-own-finish',
        },
      ],
    },
    {
      id: 'mara-own-counter',
      speaker: 'Мара',
      text: '«Ще Сем просив підмінити його в четвер. Каже, більше нікого немає». Мара розправляє паперовий пакет. «А я вже купила книжку й хочу хоч раз дочитати її до обіду. Без запаху печі у волоссі»',
      options: [
        {
          id: 'mara-counter-care',
          label: '«Скажи Сему, що в четвер тебе не буде»',
          next: 'mara-own-choice',
        },
        {
          id: 'mara-counter-boundary',
          label: '«Може, він нарешті навчиться пекти без тебе?»',
          next: 'mara-own-choice',
        },
      ],
    },
    {
      id: 'mara-own-choice',
      speaker: 'Мара',
      text: '«У четвер я скажу Сему, що не підміню його». Мара зітхає. «Він, мабуть, попросить ще раз. Тоді покажу йому графік: я там і так п’ять днів поспіль».',
      options: [
        { id: 'mara-choice-try', label: '«Сем переживе один ранок»', next: 'mara-own-finish' },
        {
          id: 'mara-choice-wait',
          label: '«Тоді залиш книжку на четвер»',
          next: 'mara-own-finish',
        },
      ],
    },
    {
      id: 'mara-own-finish',
      speaker: 'Мара',
      text: '«Якщо побачиш мене в четвер за прилавком о шостій — значить, Сем знову вмовив». Мара сміється. «Тоді заходь по булочки й нагадай, що я збиралася дочитати книжку».',
      options: [
        {
          id: 'mara-own-return',
          label: '«Тепер виберімо книжку Лео»',
          next: 'order',
          grants: ['mara_own_morning_heard'],
        },
      ],
    },
    {
      id: 'mara-bakery-competition',
      speaker: 'Мара',
      text: '«Я, звісно», — відповідає Мара так швидко, що ти навіть не встигаєш поставити чашку. «Але пані Міллер переконана, що її племінниця робить кращі». Мара знижує голос: «Її племінниця купує тісто замороженим. Я бачила коробки».',
      options: [
        {
          id: 'mara-competition-gossip',
          label: '«Розкажеш Міллер про коробки?»',
          next: 'mara-competition-gossip',
        },
        {
          id: 'mara-competition-kind',
          label: '«Може, їй просто подобаються булочки племінниці»',
          next: 'mara-competition-kind',
        },
        {
          id: 'mara-competition-test',
          label: '«А якби зробити сліпу дегустацію?»',
          next: 'mara-competition-test',
        },
      ],
    },
    {
      id: 'mara-competition-gossip',
      speaker: 'Мара',
      text: '«І зруйнувати сімейне свято через круасан? Спокуса велика», — зізнається Мара. «Але тоді Міллер прийде сюди й розповість, що я одного разу переплутала сіль із цукром. І це, на жаль, правда».',
      options: [
        {
          id: 'mara-competition-gossip-back',
          label: '«Домовилися: мовчимо про круасани»',
          next: 'topics',
          grants: ['mara_bakery_rivalry_secret_kept'],
        },
      ],
    },
    {
      id: 'mara-competition-kind',
      speaker: 'Мара',
      text: '«Мабуть. Міллер завжди бере в мене дві булочки, але хвалить племінницю». Мара усміхається. «Може, я просто ревную до замороженого тіста. Це найгірший любовний трикутник у місті».',
      options: [
        {
          id: 'mara-competition-kind-back',
          label: '«Це вже сюжет для роману»',
          next: 'topics',
          grants: ['mara_bakery_rivalry_softened'],
        },
      ],
    },
    {
      id: 'mara-competition-test',
      speaker: 'Мара',
      text: '«Ні. Минулого разу я програла сліпу дегустацію власному вчорашньому пирогу», — каже Мара. «Начальниця досі нагадує. Якщо хочеш зберегти нашу дружбу, забудь цю ідею».',
      options: [
        {
          id: 'mara-competition-test-back',
          label: '«Гаразд, жодних дегустацій»',
          next: 'topics',
          grants: ['mara_bakery_rivalry_joked'],
        },
      ],
    },
    {
      id: 'mara-fantasy-couples',
      speaker: 'Мара',
      text: '«З Анною. Ми два тижні не могли погодитися, з ким має залишитися героїня. Анна хотіла мандрівника, а я — капітана повітряного корабля». Мара відсуває пакет із булочками. «Капітан хоча б умів готувати. Це важливо».',
      options: [
        {
          id: 'mara-couples-captain',
          label: '«Команда капітана. Їжа — серйозний аргумент»',
          next: 'mara-couples-captain',
        },
        {
          id: 'mara-couples-traveler',
          label: '«Мандрівник хоча б не прив’язаний до корабля»',
          next: 'mara-couples-traveler',
        },
        {
          id: 'mara-couples-heroine',
          label: '«А може, їй не потрібен жоден із них?»',
          next: 'mara-couples-heroine',
        },
      ],
    },
    {
      id: 'mara-couples-captain',
      speaker: 'Мара',
      text: '«Ось! Нарешті хтось мене розуміє». Мара переможно стукає по прилавку. «Тільки Анні не кажи. Вона принесе цілу таблицю з причинами, чому мандрівник кращий».',
      options: [
        {
          id: 'mara-couples-captain-back',
          label: '«Чекатиму на таблицю Анни»',
          next: 'topics',
          grants: ['mara_fantasy_captain_supported'],
        },
      ],
    },
    {
      id: 'mara-couples-traveler',
      speaker: 'Мара',
      text: '«Так сказала й Анна. А потім з’ясувалося, що він загубив героїню в лісі». Мара розводить руками. «Якщо це романтика, то мені потрібна карта й компас».',
      options: [
        {
          id: 'mara-couples-traveler-back',
          label: '«Добре, компас купимо окремо»',
          next: 'topics',
          grants: ['mara_fantasy_traveler_supported'],
        },
      ],
    },
    {
      id: 'mara-couples-heroine',
      speaker: 'Мара',
      text: '«Вона ж наприкінці відкрила власну таверну!» — Мара раптом усміхається. «Слухай, я стільки сперечалася про чоловіків, що забула про таверну. Там навіть є дракон, який миє посуд».',
      options: [
        {
          id: 'mara-couples-heroine-back',
          label: '«Оце вже гарний фінал»',
          next: 'topics',
          grants: ['mara_fantasy_independence_discussed'],
        },
      ],
    },
    ...maraWindowTableNodes,
    {
      id: 'end',
      speaker: 'Оповідач',
      text: 'На порозі Мара згадує про пакет: «Булочки не забудьте! Сем і так порахував на одну більше». Вона вибігає під дощ, притримуючи капюшон. На прилавку лишається запах кориці.',
      options: [],
    },
  ],
};
