import type { DialogueStory } from '../game/dialogue';

/** День другий: Анна — вчителька, а не лише об'єкт чужих чуток. */
export const annaVisit: DialogueStory = {
  start: 'arrival',
  nodes: [
    {
      id: 'arrival',
      staging: [
        { kind: 'move', actor: 'visitor', x: 240, y: 235 },
        { kind: 'face', actor: 'visitor', direction: 'left' },
      ],
      speaker: 'Оповідач',
      text: 'Біля прилавка Анна перехоплює важку торбу із зошитами. На сонці сохне складена парасолька. Вона дивиться на дитячі книжки: «Мені потрібно шість однакових. Або інший план на завтрашнє читання».',
      options: [{ id: 'hello', label: 'Привітатися', next: 'hello' }],
    },
    {
      id: 'hello',
      returnText: [
        'Анна викреслює щось зі списку й одразу дописує нижче. «Так. Книжки. І ще тисяча речей».',
        'Анна дивиться на годинник. «Ще трохи часу є. У дітей терпіння менше, ніж у мене».',
        'Анна перекладає торбу на інше плече. Зошити з’їжджають, вона ловить їх ліктем.',
      ],
      mood: 'sad',
      speaker: 'Анна',
      text: '«Я Анна Гейл, зі школи. У нас завтра читання, а шість примірників зникли. Емма хоче детектив, Джуліан — дракона, а я вже встигла пообіцяти обом, що книжка їм сподобається». Вона зітхає. «Є щось, за що мені завтра не доведеться вибачатися?»',
      textWhen: [
        {
          requires: ['anna_school_theater_hero_heard'],
          text: 'Анна показує торішній малюнок із крилатим деревом. «Ось наш дракон. Якщо хлопчик напише продовження, доведеться вигадувати, як кріпити до цих гілок ще й крила»',
        },
        {
          requires: ['anna_rumor_pressed', 'anna_rumor_boundary'],
          text: 'Анна поправляє ремінь торби. «Ти вже чув, що я не хочу говорити про Томаса, але все одно повернувся до цього». Вона кладе список на прилавок. «Давай сьогодні хоча б книжки виберемо без допиту».',
        },
        {
          requires: ['anna_rumor_pressed'],
          text: 'Анна зупиняється біля полиці й не дивиться на тебе. «Про Томаса я більше не говоритиму. Мені потрібні книжки для класу. Якщо допоможеш їх знайти — добре».',
        },
        {
          requires: ['anna_heard_rumor_admission'],
          text: 'Анна дістає список із кишені. «Після цієї розмови я б воліла просто вибрати книжки. Діти хоча б сперечаються про вигаданих героїв»',
        },
        {
          requires: ['anna_book_disagreement_discussed'],
          text: 'Анна ще раз переглядає список для класу. «Завтра дам Еммі й Джуліану час посперечатися. Добре б до дзвінка встигнути ще й щось прочитати». Вона усміхається. «Що їм покажемо?»',
        },
        {
          requires: ['anna_listened_to'],
          text: 'Анна поправляє ремінь важкої торби. «Дякую, що вислухав. Але якщо я ще хвилину говоритиму про дорослі проблеми, діти завтра залишаться без книжок». Вона дивиться на полиці.',
        },
      ],
      options: [
        {
          id: 'anna-reading-help',
          label: '«Давай підберемо книжки для завтрашнього читання»',
          next: 'books',
        },
        {
          id: 'anna-reading-children',
          topic: 'anna-class-readers',
          label: '«А що діти самі хочуть читати?»',
          next: 'school',
        },
        {
          id: 'anna-v3-conversation',
          label: '«А що ти кажеш, коли діти питають щось, чого сама не знаєш?»',
          next: 'anna-v3-conversation',
          requires: ['anna_book_disagreement_discussed'],
          unless: ['anna_uncertainty_discussed'],
        },
        {
          id: 'anna-reflection',
          label: '«А якщо дитина взагалі відмовиться читати вголос?»',
          next: 'anna-reflection',
          requires: ['anna_book_disagreement_discussed'],
          unless: ['anna_reflected_on_care'],
        },
        {
          id: 'anna-book-disagreement',
          label: '«Ти згадала дитячу змову. А вони хоч між собою домовляються, що читати?»',
          next: 'anna-book-disagreement',
          unless: ['anna_book_disagreement_discussed'],
        },
        {
          id: 'anna-school-theater',
          label: '«А діти колись ставили виставу за книжкою?»',
          next: 'anna-school-theater',
        },
        {
          id: 'anna-thomas-chairs-followup',
          label: '«Томас згадував про стільці для шкільного читання»',
          next: 'anna-thomas-chairs-followup',
          requires: ['thomas_chairs_discussed'],
          unless: ['anna_thomas_chairs_followup_discussed'],
        },
        {
          id: 'school',
          topic: 'anna-class-readers',
          label: '«Що люблять читати твої учні?»',
          next: 'school',
        },
        {
          id: 'anna-school-funny',
          label: '«А який найдивніший відгук на книжку ти отримувала?»',
          next: 'anna-school-funny',
        },
        { id: 'teacher', label: '«Тобі подобається викладати?»', next: 'teacher' },
        { id: 'town', label: '«Як тобі живеться в Беллвіку?»', next: 'town' },
        {
          id: 'rumor',
          label: '«Дехто розповідає про твого чоловіка…»',
          next: 'rumor',
          requires: ['rumor_heard'],
        },
        { id: 'books', label: '«Пошукаємо книжки для читання»', next: 'books' },
      ],
    },
    {
      id: 'anna-book-disagreement',
      speaker: 'Анна',
      text: '«У мене в класі двоє таких. Емма вважає, що герой мав утекти з острова, а Джуліан — що залишитися. Минулого тижня вони навіть пересунули парти. Я хотіла помирити їх, а потім зрозуміла: вони вперше прочитали одну книжку так уважно».',
      options: [
        {
          id: 'anna-disagreement-debate',
          label: '«Можеш дати їм по три хвилини на захист своїх героїв»',
          next: 'anna-book-disagreement-result',
          grants: ['anna_classroom_debate_encouraged'],
        },
        {
          id: 'anna-disagreement-quiet',
          label: '«А якщо попросити їх переписати фінал кожного по-своєму?»',
          next: 'anna-book-disagreement-result',
          grants: ['anna_classroom_alternate_endings'],
        },
      ],
    },
    {
      id: 'anna-book-disagreement-result',
      speaker: 'Анна',
      text: '«Головне, щоб вони не почали кидатися книжками. Паперові обкладинки цього не заслужили».',
      textWhen: [
        {
          requires: ['anna_classroom_debate_encouraged'],
          text: '«Тоді влаштую дебати. Джуліан отримає три хвилини, Емма — три. І ніхто не муситиме вдавати, що передумав. Мені самій іноді не вистачає такого правила».',
        },
        {
          requires: ['anna_classroom_alternate_endings'],
          text: '«О, це їм сподобається. Емма намалює корабель, Джуліан побудує новий маяк. А я нарешті дізнаюся, що вони люблять у цій історії, замість вирішувати, хто правий».',
        },
      ],
      options: [
        {
          id: 'anna-disagreement-back',
          label: 'Повернутися до розмови з Анною',
          next: 'hello',
          grants: ['anna_book_disagreement_discussed'],
        },
      ],
    },
    {
      id: 'anna-thomas-chairs-followup',
      speaker: 'Анна',
      text: 'Анна піднімає очі від списку. «О, стільці. Я тягла їх на другий поверх, а пан Міллер стояв унизу й давав поради щодо постави. Дякую, пане Міллере». Вона зітхає. «Томас обіцяв допомогти. Мене розсердили не стільці. Він навіть не попередив».',
      textWhen: [
        {
          requires: ['thomas_chairs_owned_mistake'],
          text: '«Він подзвонив мені. Не почав із депо чи з аварії — сказав, що обіцяв і не прийшов». Анна поправляє стопку зошитів. «Я відповіла, що сьогодні стільці вже занесли. А наступного разу нехай попередить до того, як я опинюся на сходах із шістьма стільцями». Вона зітхає. «Ми не помирилися за один дзвінок. Але хоч говорили про одне й те саме».',
        },
        {
          requires: ['thomas_chairs_avoided_conversation'],
          text: '«Він приніс нові стільці. Шість штук. А старі в нас цілком справні». Анна притискає до себе зошит. «Тепер треба вирішити, куди подіти дванадцять стільців. Я просила його не купувати нічого, а попереджати, коли він не встигає».',
        },
      ],
      options: [
        {
          id: 'anna-chairs-defend',
          label: '«Він, мабуть, намагався допомогти по-своєму»',
          next: 'anna-thomas-chairs-response',
          grants: ['anna_chairs_player_defended_thomas'],
        },
        {
          id: 'anna-chairs-listen',
          label: '«Тобі довелося робити все самій. Розумію, чому ти сердишся»',
          next: 'anna-thomas-chairs-response',
          grants: ['anna_chairs_player_heard_anna'],
        },
        {
          id: 'anna-chairs-change-topic',
          label: '«Не хочу вирішувати за вас. Як минуло читання?»',
          next: 'anna-thomas-chairs-response',
          grants: ['anna_chairs_player_changed_topic'],
        },
      ],
    },
    {
      id: 'anna-thomas-chairs-response',
      speaker: 'Анна',
      text: '«Дякую, що не пропонуєш нам помиритися просто зараз». Анна кладе зошити рівною стопкою. «Ми з Томасом ще навіть не домовилися, коли поговоримо. І я не хочу, щоб ця розмова почалася з чужого плану».',
      textWhen: [
        {
          requires: ['anna_chairs_player_defended_thomas'],
          text: '«Ти вже пояснюєш мені, чому Томас не винен». Анна закриває зошит. «Я знаю, що він працює багато. Я теж. Але стільці від цього не стали легшими». Вона не підвищує голосу, проте відсуває торбу ближче до виходу.',
        },
        {
          requires: ['anna_chairs_player_heard_anna'],
          text: '«Дякую, що вислухав, не складаючи за нас план примирення». Анна нарешті усміхається. «Учора я тягла стільці сама, а сьогодні принаймні можу про це сказати вголос». «Зате Емма принесла печиво, і діти влаштували голосування за найкращу книжкову сварку».',
        },
        {
          requires: ['anna_chairs_player_changed_topic'],
          text: '«Гучно. Джуліан заявив, що маяк у фіналі мав вибухнути, а Емма назвала це дешевим трюком». Анна сміється. «Вони посперечалися ще дорогою додому. Я вирішила не втручатися».',
        },
      ],
      options: [
        {
          id: 'anna-chairs-back',
          label: '«Повернімося до книжок»',
          next: 'hello',
          grants: ['anna_thomas_chairs_followup_discussed'],
        },
      ],
    },
    {
      id: 'school',
      speaker: 'Анна',
      text: '«Джуліан читає про кораблі й сердиться, коли всі повертаються додому: навіщо тоді відпливали? Емма бере лише книжки з тваринами. Вона якось намалювала кота на обкладинці підручника з математики, щоб не так страшно було його відкривати. Я не стерла».',
      options: [
        { id: 'school-question', label: '«А як ви знаходите спільну книжку?»', next: 'classroom' },
        { id: 'school-back', label: '«Про що ще поговоримо?»', next: 'hello' },
      ],
    },
    {
      id: 'classroom',
      speaker: 'Анна',
      text: '«Минулого разу Джуліан назвав героя боягузом. Емма принесла три сторінки цитат на його захист». Анна сміється. «Ніхто не переміг. Але вони вперше самі попросили перечитати кінець»',
      options: [
        {
          id: 'classroom-back',
          label: '«Тоді знайдемо їм наступну книжку для суперечки»',
          next: 'books',
        },
      ],
    },
    {
      id: 'teacher',
      speaker: 'Анна',
      text: '«Так. Хоча сьогодні сорок хвилин пояснювала, що клей — це не обід. Не питай, чому це взагалі довелося пояснювати». Вона сміється. «А потім одна дитина сама прочитала цілу сторінку. От заради таких днів я й залишаюся».',
      options: [
        {
          id: 'teacher-rest',
          label: '«У тебе хоч один вільний вечір цього тижня буде?»',
          next: 'rest',
        },
        { id: 'teacher-back', label: '«Повернімося до книжок»', next: 'books' },
      ],
    },
    {
      id: 'rest',
      speaker: 'Анна',
      text: '«Не дуже. Томас допізна працює, я теж затримуюся. Учора Томас залишив записку: “Купив молоко”. Я написала: “У нас уже два пакети”. А зранку він домалював корову. Колись ми залишали записки, щоб розсмішити одне одного. Тепер — щоб нічого не забути» Вона усміхається, але швидко відводить погляд.',
      options: [
        {
          id: 'rest-listen',
          label: '«А коли ви востаннє вечеряли разом, не поспішаючи?»',
          next: 'listened',
          grants: ['anna_listened_to'],
        },
        { id: 'rest-respect', label: '«Не хочу втручатися»', next: 'respect' },
      ],
    },
    {
      id: 'town',
      speaker: 'Анна',
      text: '«Тут усе поруч: школа, пекарня, книгарня. Іноді навіть чужі висновки — надто поруч. Я люблю це місто, але хотіла б, щоб люди частіше запитували, перш ніж вирішувати за інших».',
      options: [
        {
          id: 'town-back',
          label: '«У Беллвіку новини й справді розходяться швидше за пошту»',
          next: 'books',
        },
        { id: 'town-books', label: '«Підберемо книжку для класу»', next: 'books' },
      ],
    },
    {
      id: 'rumor',
      speaker: 'Анна',
      text: '«Про Томаса?» Вона міцніше стискає ручку торби. «Я не хочу дізнаватися про свій шлюб від людей, які бачили когось здалеку. Якщо щось треба обговорити, ми поговоримо самі».',
      options: [
        {
          id: 'rumor-own-amplification',
          label: '«Я сам підтримав ці здогади. Не мав права»',
          next: 'rumor-own-amplification',
          requires: ['rumor_amplified'],
          grants: ['anna_heard_rumor_admission'],
        },
        {
          id: 'rumor-apologize',
          label: '«Вибач. Не слід було переказувати»',
          next: 'respect',
          grants: ['anna_rumor_boundary'],
        },
        {
          id: 'rumor-push',
          label: '«Але ж ти маєш знати!»',
          next: 'push',
          grants: ['anna_rumor_pressed'],
        },
      ],
    },
    {
      id: 'rumor-own-amplification',
      speaker: 'Анна',
      text: '«Дякую, що не приховав цього. Але я тепер маю розбиратися не лише з Томасом, а й з тим, що говорять інші». Вона поправляє ремінець торби. «Мені потрібен час. І книжки для дітей — вони не зачекають, поки дорослі порозумнішають».',
      options: [
        {
          id: 'rumor-own-amplification-books',
          label: '«Звісно. Погляньмо на книжки»',
          next: 'books',
        },
      ],
    },
    {
      id: 'push',
      speaker: 'Анна',
      text: '«Я тебе почула. Будь ласка, не продовжуй». Її голос спокійний, але розмова вже не така тепла.',
      options: [{ id: 'push-end', label: 'Не затримувати Анну', next: 'end' }],
    },
    {
      id: 'listened',
      speaker: 'Анна',
      text: '«Так, буває. Але це не означає, що Томас якийсь поганий чоловік. Ми просто весь час відкладаємо розмову на потім. А потім уже пізно, і треба вставати о шостій». Вона відкладає зошити. «Ну от, уже наговорилася».',
      options: [
        { id: 'listened-back', label: '«Можемо поговорити про щось інше»', next: 'hello' },
        { id: 'listened-books', label: '«Давай знайдемо книжку»', next: 'books' },
      ],
    },
    {
      id: 'respect',
      speaker: 'Анна',
      text: '«Дякую. Я знаю, що ти хотів як краще. Просто… спитай наступного разу, добре? Я не завжди хочу все обговорювати». Вона поправляє торбу й переводить погляд на дитячі книжки.',
      options: [{ id: 'respect-books', label: '«Покажу тобі книжки»', next: 'books' }],
    },
    {
      id: 'books',
      speaker: 'Анна',
      text: '«Потрібна історія, після якої діти захочуть сперечатися — доброзичливо, звісно. Може, щось про карти й незнайомі дороги? Не обов’язково з єдиною правильною відповіддю».',
      options: [
        {
          id: 'maps',
          label: 'Порадити «Мапи незавершених доріг»',
          next: 'purchase',
          grants: ['anna_chose_maps'],
        },
        {
          id: 'mystery',
          label: 'Порадити «Ніхто не знає кінцівки»',
          next: 'purchase',
          grants: ['anna_chose_mystery'],
        },
        { id: 'browse', label: '«Можеш спокійно переглянути полиці»', next: 'end' },
      ],
    },
    {
      id: 'purchase',
      speaker: 'Анна',
      text: '«Візьму. Може, спершу прочитаю сама, щоб бути готовою до їхніх запитань. Хоча вони однаково запитають те, чого я не передбачила».',
      options: [{ id: 'purchase-end', label: 'Загорнути книжку', next: 'end' }],
    },
    {
      id: 'anna-school-funny',
      speaker: 'Анна',
      text: '«Один хлопчик написав: “Книжка хороша, але дракон мало працює”. Я запитала, що це означає. Він сказав, що дракон весь час сидить на скарбі, а міг би допомагати на фермі». Анна сміється. «Тепер у нас на дошці висить розклад драконячих змін».',
      options: [
        {
          id: 'anna-school-funny-work',
          label: '«А скільки дракон заробляє?»',
          next: 'anna-school-funny-work',
        },
        {
          id: 'anna-school-funny-back',
          label: '«Звучить як хороший книжковий клуб»',
          next: 'hello',
          grants: ['anna_classroom_joke_heard'],
        },
      ],
    },
    {
      id: 'anna-school-funny-work',
      speaker: 'Анна',
      text: '«Два відра яблук на тиждень. Але Макс вимагає доплату за нічні зміни». Анна хитає головою. «Завтра розбиратимемося з профспілкою драконів. Я до цього не готувалася в університеті».',
      options: [
        {
          id: 'anna-school-funny-work-back',
          label: '«Бажаю успіху на переговорах»',
          next: 'hello',
          grants: ['anna_classroom_joke_heard'],
        },
      ],
    },
    {
      id: 'end',
      staging: [{ kind: 'exit', actor: 'visitor' }],
      speaker: 'Оповідач',
      text: 'Анна складає список до торби й підхоплює парасолю. «Здається, до школи ще встигну без нового дощу». За вікном двоє школярів стрибають через калюжу. Вона спиняється на порозі: «Максе, портфель — не човен!»',
      options: [],
    },
    {
      id: 'anna-reflection',
      speaker: 'Анна',
      text: '«Спершу не викликаю її наступною. Нехай знає, що має кілька хвилин». Анна поправляє торбу. «Я сама сьогодні ледве зібрала думки перед уроком. Не хочу вимагати від них більше, ніж від себе»',
      options: [
        {
          id: 'anna-reflect-question',
          label: '«Що тебе найбільше виснажило цього тижня?»',
          next: 'anna-reflection-deep',
        },
        {
          id: 'anna-reflect-return',
          label: '«Дякую, що поділилася цим»',
          next: 'anna-reflection-end',
        },
      ],
    },
    {
      id: 'anna-reflection-deep',
      speaker: 'Анна',
      text: '«У нас були перевірочні, потім батьківські збори. Я вже ловлю себе на тому, що відповідаю, не дослухавши питання». Вона витягає зошит. «Ось учора так і вийшло з однією ученицею»',
      options: [
        {
          id: 'anna-reflect-continue',
          label: '«Що сталося?»',
          next: 'anna-reflection-classroom',
        },
        {
          id: 'anna-reflect-listen',
          label: '«Розкажи, якщо хочеш»',
          next: 'anna-reflection-classroom',
        },
      ],
    },
    {
      id: 'anna-reflection-classroom',
      speaker: 'Анна',
      text: '«Учениця написала, що їй не сподобався фінал книжки. Я поставила схвальний знак, але вона переписала відповідь. Вирішила, що я чекала від неї іншого. Мені стало соромно».',
      options: [
        {
          id: 'anna-classroom-apologize',
          label: '«Поговори з нею про це»',
          next: 'anna-reflection-apology',
          grants: ['anna_will_apologize_to_student'],
        },
        {
          id: 'anna-classroom-discuss',
          label: '«Запропонуй класу посперечатися»',
          next: 'anna-reflection-discussion',
          grants: ['anna_will_invite_disagreement'],
        },
      ],
    },
    {
      id: 'anna-reflection-apology',
      speaker: 'Анна',
      text: '«Спитаю, що вона хотіла написати спочатку. Без червоної ручки в руках». Анна закриває зошит. «Може, тоді не почне знову вгадувати, яка відповідь мені потрібна»',
      options: [{ id: 'anna-apology-back', label: 'Послухати далі', next: 'anna-reflection-end' }],
    },
    {
      id: 'anna-reflection-discussion',
      speaker: 'Анна',
      text: '«Можемо почати з питання, чому героїня вчинила так, а не інакше. І я першою визнаю, що сама не впевнена у відповіді».',
      options: [
        { id: 'anna-discussion-back', label: 'Послухати далі', next: 'anna-reflection-end' },
      ],
    },
    {
      id: 'anna-reflection-end',
      speaker: 'Анна',
      text: '«Запишу собі, поки не забула». Анна дістає ручку й після кількох спроб розписує її на краю списку. «Ось. Тепер хоча б завтра згадаю»',
      textWhen: [
        {
          requires: ['anna_will_apologize_to_student'],
          text: '«Поговорю з нею до уроку, поки в класі тихо». Анна робить позначку біля імені. «І спершу дам сказати їй. У мене це не завжди виходить»',
        },
        {
          requires: ['anna_will_invite_disagreement'],
          text: '«Залишу десять хвилин на їхні кінцівки». Анна викреслює щось зі свого плану. «Стільки вправ за один урок ми однаково не встигаємо»',
        },
      ],
      options: [
        {
          id: 'anna-reflect-finish',
          label: 'Повернутися до розмови',
          next: 'hello',
          grants: ['anna_reflected_on_care'],
        },
      ],
    },
    {
      id: 'anna-v3-conversation',
      speaker: 'Анна',
      text: '«Учениця запитала, чи можна бути доброю людиною й не пробачити. Я не знайшла готової відповіді. Мене налякало не питання, а власна тиша».',
      options: [
        { id: 'anna-v3-ask', label: '«Що ти сказала?»', next: 'anna-v3-conversation-question' },
        {
          id: 'anna-v3-short',
          label: '«Можемо не продовжувати»',
          next: 'anna-v3-conversation-end',
        },
      ],
    },
    {
      id: 'anna-v3-conversation-question',
      speaker: 'Анна',
      text: '«Що повернемося до цього завтра. Але весь вечір думала, чи не підвела її. Дорослі звикли вдавати, що все знають».',
      options: [
        {
          id: 'anna-v3-challenge',
          label: '«А якщо невпевненість теж навчає?»',
          next: 'anna-v3-conversation-counter',
        },
        {
          id: 'anna-v3-listen',
          label: '«Залишимо питання відкритим»',
          next: 'anna-v3-conversation-end',
        },
      ],
    },
    {
      id: 'anna-v3-conversation-counter',
      speaker: 'Анна',
      text: '«Дитина прийшла по опору. Я боюся підмінити її власною розгубленістю. Та й удавати впевненість — теж нечесно».',
      options: [
        {
          id: 'anna-v3-follow',
          label: '«І що ти хочеш зробити?»',
          next: 'anna-v3-conversation-choice',
        },
        {
          id: 'anna-v3-pause',
          label: '«Не обов’язково вирішувати сьогодні»',
          next: 'anna-v3-conversation-end',
        },
      ],
    },
    {
      id: 'anna-v3-conversation-choice',
      speaker: 'Анна',
      text: '«Спробую сказати їм, що ми можемо шукати відповідь разом. І незгода не означає неповагу».',
      options: [
        { id: 'anna-v3-accept', label: '«Це твій вибір»', next: 'anna-v3-conversation-end' },
      ],
    },
    {
      id: 'anna-v3-conversation-end',
      speaker: 'Анна',
      text: '«Я запишу це для уроку, але не як готову відповідь. Може, дітям буде корисно побачити, що вчителька теж іноді шукає слова».',
      options: [
        {
          id: 'anna-v3-return',
          label: 'Повернутися до інших тем',
          next: 'hello',
          grants: ['anna_uncertainty_discussed'],
        },
      ],
    },
    {
      id: 'anna-school-theater',
      speaker: 'Анна',
      text: '«Минулої весни ставили казку про дракона. Головний герой захворів, і його замінив хлопчик, який мав грати дерево». Анна сміється. «Він вийшов із гілками на голові й оголосив: тепер я дракон, але в мене фотосинтез».',
      options: [
        {
          id: 'anna-theater-parents',
          label: '«А що сказали батьки?»',
          next: 'anna-theater-parents',
        },
        {
          id: 'anna-theater-hero',
          label: '«Хлопчик заслужив головну роль»',
          next: 'anna-theater-hero',
        },
        {
          id: 'anna-theater-mess',
          label: '«А вистава взагалі дійшла до фіналу?»',
          next: 'anna-theater-mess',
        },
      ],
    },
    {
      id: 'anna-theater-parents',
      speaker: 'Анна',
      text: '«Одна мама плакала від сміху. Тато дракона записав усе на телефон, але випадково знімав власні черевики». Анна знизує плечима. «Тепер у нас є дві легенди: дракон-дерево і дуже драматичні черевики».',
      options: [
        {
          id: 'anna-theater-parents-back',
          label: '«Покажи колись це відео»',
          next: 'hello',
          grants: ['anna_school_theater_parents_heard'],
        },
      ],
    },
    {
      id: 'anna-theater-hero',
      speaker: 'Анна',
      text: '«Він сам так вирішив. Тепер хоче зіграти всіх персонажів у наступній виставі». Вона підморгує. «Я сказала, що спочатку йому треба навчитися виходити зі сцени».',
      options: [
        {
          id: 'anna-theater-hero-back',
          label: '«Не зупиняй майбутню зірку»',
          next: 'hello',
          grants: ['anna_school_theater_hero_heard'],
        },
      ],
    },
    {
      id: 'anna-theater-mess',
      speaker: 'Анна',
      text: '«Так. Принцеса врятувала дракона, бо забула, що мала його перемогти». Анна усміхається. «Ніхто не заперечував. Усі хотіли на перерву, де були печива».',
      options: [
        {
          id: 'anna-theater-mess-back',
          label: '«Це кращий фінал, ніж у казці»',
          next: 'hello',
          grants: ['anna_school_theater_ending_heard'],
        },
      ],
    },
  ],
};
