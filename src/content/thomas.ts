import type { DialogueStory } from '../game/dialogue';
import { thomasBookNodes, thomasEnvelopeOption, thomasOrderOption } from './thomas-book';

/** Thomas's counseling is private. The player can challenge gossip without learning confidential details. */
export const thomasVisit: DialogueStory = {
  start: 'arrival',
  nodes: [
    {
      id: 'arrival',
      staging: [
        { kind: 'move', actor: 'visitor', x: 240, y: 235 },
        { kind: 'face', actor: 'visitor', direction: 'left' },
      ],
      speaker: 'Оповідач',
      text: 'Біля прилавка чекає Томас із ящиком інструментів. Надворі вже сухо. «Це тут лампа блимає? Поки не вмикай». З-під кришки ящика стирчить дитяча закладка з драконом.',
      options: [{ id: 'greet', label: 'Привітатися й показати лампу', next: 'greet' }],
    },
    {
      id: 'greet',
      returnText: [
        'Томас світить ліхтариком у патрон. «Говори, я слухаю. Руки працюють окремо».',
        'Томас зачищає дріт і складає обрізки рівним рядком.',
        'Лампа блимає й гасне. «Це я, — каже Томас. — Не вона».',
      ],
      mood: 'thoughtful',
      speaker: 'Томас',
      text: '«Контакт відходить. Клему треба замінити». Томас придивляється до лампи, тоді помічає твій погляд на закладці. «Анна дала після читання. Не від дитини забрав, якщо що». Пауза. «Хоча стільці я привіз уже після початку. За це ще маю вибачитися».',
      textWhen: [
        {
          requires: ['thomas_listening_discussed'],
          text: 'Томас відкладає викрутку. «Я ще думаю над твоїми словами. Зараз не зателефоную Анні посеред ремонту, але до вечора не забуду». Він дивиться на лампу. «І з цією я теж маю закінчити»',
        },
        {
          requires: ['thomas_reflected_on_responsibility'],
          text: 'Томас дістає з ящика запасну лампочку. «Ось вона. Шукав у верхньому відділенні, а поклав униз». Він зітхає. «Хоч із цією справою сьогодні розберуся»',
        },
      ],
      options: [
        thomasEnvelopeOption,
        thomasOrderOption,
        {
          id: 'repair',
          topic: 'thomas-lamp',
          label: 'Повернутися до ремонту лампи',
          next: 'repair',
        },
        {
          id: 'thomas-lamp-first',
          topic: 'thomas-lamp',
          label: '«Можеш ще раз перевірити вимикач?»',
          next: 'repair',
        },
        {
          id: 'thomas-lamp-joke',
          topic: 'thomas-lamp',
          label: '«А якщо я їй пообіцяю вихідний, вона запрацює?»',
          next: 'repair',
        },
        {
          id: 'thomas-v3-conversation',
          label: '«А з людьми в тебе так само добре виходить, як із лампами?»',
          next: 'thomas-v3-conversation',
          unless: ['thomas_listening_discussed'],
        },
        {
          id: 'thomas-reflection',
          label: '«Коли треба вибачитися, теж берешся спершу за інструменти?»',
          next: 'thomas-reflection',
          unless: ['thomas_reflected_on_responsibility'],
        },
        {
          id: 'thomas-chairs',
          label: '«Ти встиг занести стільці на шкільне читання?»',
          next: 'thomas-chairs',
          unless: ['thomas_chairs_discussed'],
        },
        {
          id: 'thomas-anna-chairs-reaction',
          label: '«Анна згадала про стільці після читання»',
          next: 'thomas-anna-chairs-reaction',
          requires: ['anna_thomas_chairs_followup_discussed'],
          unless: ['thomas_anna_chairs_reaction_discussed'],
        },
        {
          id: 'thomas-reading-challenge',
          label: '«Ти коли-небудь сперечався з кінцівкою книжки?»',
          next: 'thomas-reading-challenge',
          unless: ['thomas_reading_challenge_discussed'],
        },
        {
          id: 'thomas-repair-funny',
          label: '«Що найдивніше тобі доводилося лагодити?»',
          next: 'thomas-repair-funny',
        },
        {
          id: 'thomas-crooked-shelf',
          label: '«А яка полиця в місті найбільше тебе дратує?»',
          next: 'thomas-crooked-shelf',
        },
        { id: 'books', label: '«Ти любиш читати?»', next: 'books' },
        { id: 'anna', label: '«Анна заходила до нас»', next: 'anna' },
        {
          id: 'rumor',
          label: '«Про тебе в місті ходять чутки»',
          next: 'rumor',
          requires: ['rumor_heard'],
        },
        { id: 'finish', label: 'Подякувати за візит', next: 'end' },
      ],
    },
    ...thomasBookNodes,
    {
      id: 'thomas-chairs',
      speaker: 'Томас',
      text: 'Томас відкладає викрутку так обережно, ніби вона скляна. «Стільці. Обіцяв Анні допомогти перед сьогоднішнім читанням». Він витирає долоню об штани. «Вранці подзвонили з депо: там світло вибило. Я поїхав і навіть повідомлення не написав. Анна сама тягла стільці нагору». Він дістає телефон, дивиться на екран і кладе його поруч. «Спершу закінчу тут. Ні. От бачиш? Знову те саме».',
      options: [
        {
          id: 'thomas-chairs-own',
          label: '«Скажи Анні правду й запитай, як можеш допомогти тепер»',
          next: 'thomas-chairs-result',
          grants: ['thomas_chairs_owned_mistake'],
        },
        {
          id: 'thomas-chairs-fix',
          label: '«Може, просто принести нові стільці?»',
          next: 'thomas-chairs-result',
          grants: ['thomas_chairs_avoided_conversation'],
        },
      ],
    },
    {
      id: 'thomas-chairs-result',
      speaker: 'Томас',
      text: '«Я сказав Анні, що встигну. Навіть не перевірив, чи справді встигну». Томас складає інструменти, потім знову відкриває ящик. «Знаєш, я можу по пам’яті назвати кожен гвинт у цій лампі. А от коли вона востаннє просила мене просто прийти вчасно — не пам’ятаю».',
      textWhen: [
        {
          requires: ['thomas_chairs_owned_mistake'],
          text: '«Подзвоню їй зараз. Не щоб мене похвалили за вибачення. Просто вона має знати, що я пам’ятаю свою обіцянку». Він дістає телефон і відходить до вікна.',
        },
        {
          requires: ['thomas_chairs_avoided_conversation'],
          text: '«Можу принести хоч десять нових стільців. Але це не поверне Анні ранок, який вона витратила через мене». Томас відкладає телефон. Схоже, розмова знову почекає.',
        },
      ],
      options: [
        {
          id: 'thomas-chairs-back',
          label: 'Повернутися до розмови',
          next: 'greet',
          grants: ['thomas_chairs_discussed'],
        },
      ],
    },
    {
      id: 'thomas-anna-chairs-reaction',
      speaker: 'Томас',
      text: 'Томас не відразу відповідає. «Вона розповіла тобі про стільці? Ну, це справедливо. Я обіцяв і не прийшов». Він кладе викрутку поруч із лампою. «Не знаю, про що ви говорили, але тепер принаймні розумію, чому вона сердилася».',
      textWhen: [
        {
          requires: ['anna_chairs_player_defended_thomas'],
          text: '«То ти за мене заступаєшся?» Томас дивиться на тебе здивовано. «Дякую, але Анна не просила адвоката. Я теж не просив». Він закриває ящик. «Мабуть, мені варто сказати їй це самому, а не через тебе».',
        },
        {
          requires: ['anna_chairs_player_heard_anna'],
          text: '«Вона тобі виговорилася? Добре». Томас крутить у пальцях гвинтик. «Вона не любить, коли хтось одразу починає пояснювати, чому я так учинив. Я теж іноді це роблю. Особливо коли винен».',
        },
        {
          requires: ['anna_chairs_player_changed_topic'],
          text: '«Ви говорили про читання? Напевно, Анна знову розповідала про Емму та Джуліана». Він усміхається. «Вона сміється, коли згадує їхні суперечки. Я давно не чув цього сміху вдома».',
        },
      ],
      options: [
        {
          id: 'thomas-anna-chairs-direct',
          label: '«Краще поговори з нею сам, не через мене»',
          next: 'thomas-anna-chairs-result',
          grants: ['thomas_anna_chairs_direct_talk'],
        },
        {
          id: 'thomas-anna-chairs-no-pressure',
          label: '«Я не збираюся втручатися у вашу розмову»',
          next: 'thomas-anna-chairs-result',
          grants: ['thomas_anna_chairs_player_kept_distance'],
        },
      ],
    },
    {
      id: 'thomas-anna-chairs-result',
      speaker: 'Томас',
      text: '«Мабуть, почну з простого: я обіцяв і не прийшов». Томас закриває ящик. «Без пояснення про аварію в депо. Про неї можна розповісти потім, якщо Анна захоче слухати».',
      textWhen: [
        {
          requires: ['thomas_anna_chairs_direct_talk'],
          text: '«Подзвоню після роботи. Якщо вона не захоче говорити — не наполягатиму. Але хоча б запитаю, коли їй буде зручно». Він дістає телефон, потім кладе його назад. «Після роботи. Не посеред твоєї книгарні».',
        },
        {
          requires: ['thomas_anna_chairs_player_kept_distance'],
          text: '«Правильно. Ми з Анною самі маємо розібратися». Томас піднімає викрутку. «Тільки не дивуйся, якщо я ще раз прийду поговорити про книжки. З ними в мене поки виходить простіше».',
        },
      ],
      options: [
        {
          id: 'thomas-anna-chairs-back',
          label: 'Повернутися до інших тем',
          next: 'greet',
          grants: ['thomas_anna_chairs_reaction_discussed'],
        },
      ],
    },
    {
      id: 'thomas-reading-challenge',
      speaker: 'Томас',
      text: '«Анна дала мені роман про чоловіка, який двадцять років ремонтував човен, замість вийти в море. Я дочитав і розлютився. Не на нього навіть — на автора. Навіщо писати стільки сторінок про людину, яка нічого не робить?» Він перевіряє контакт у лампі. «А потім подумав, що я сам третій місяць відкладаю одну розмову».',
      options: [
        {
          id: 'thomas-reading-defend',
          label: '«Можливо, книжка й не зобов’язана показувати героя сміливим»',
          next: 'thomas-reading-result',
          grants: ['thomas_book_ambiguity_accepted'],
        },
        {
          id: 'thomas-reading-argue',
          label: '«Мене б це теж розлютило. Хочеться дії»',
          next: 'thomas-reading-result',
          grants: ['thomas_book_ending_disputed'],
        },
      ],
    },
    {
      id: 'thomas-reading-result',
      speaker: 'Томас',
      text: '«Анна підсунула мені цю книжку ще місяць тому. Я думав, вона просто хоче, щоб я читав більше». Томас торкається обкладинки. «А вона, мабуть, хотіла, щоб ми після неї поговорили. От із цим у книжок складніше: інструкції не чекають відповіді».',
      textWhen: [
        {
          requires: ['thomas_book_ambiguity_accepted'],
          text: '«Знаєш, я хотів, щоб він нарешті поплив. А може, він і не мусив. Просто я не люблю впізнавати себе в героях, які стоять на березі». Томас усміхається без особливої радості.',
        },
        {
          requires: ['thomas_book_ending_disputed'],
          text: '«От! Я дочитав двісті сторінок, щоб побачити, як він знову фарбує борт. Але тепер мені цікаво, чи Анна захищатиме таку кінцівку. Схоже, у нас буде про що посперечатися за вечерею».',
        },
      ],
      options: [
        {
          id: 'thomas-reading-back',
          label: 'Повернутися до розмови про лампу',
          next: 'greet',
          grants: ['thomas_reading_challenge_discussed'],
        },
      ],
    },
    {
      id: 'repair',
      speaker: 'Томас',
      text: '«Контакт старий. Нічого страшного, заміню». Він дістає ліхтарик. «От за це й люблю ремонти: бачиш, що зламалося. З людьми не так просто».',
      options: [
        { id: 'repair-follow', label: '«Важко, коли не знаєш причини?»', next: 'work' },
        { id: 'repair-back', label: '«Що ще?»', next: 'greet' },
      ],
    },
    {
      id: 'work',
      speaker: 'Томас',
      text: '«Ага. То всі дзвонять одночасно, то три дні тиша. Спробуй щось заплануй». Він прибирає викрутку в ящик. «Ну, цю лампу принаймні дороблю сьогодні».',
      options: [
        {
          id: 'work-back',
          label: '«Дякую за ремонт»',
          next: 'greet',
          grants: ['thomas_shared_work_stress'],
        },
      ],
    },
    {
      id: 'books',
      speaker: 'Томас',
      text: '«Інструкції. Іноді двічі, якщо виробник щось наплутав». Він усміхається. «Анна підсовує мені романи. Каже, там люди розмовляють. Не знаю, чому вона вирішила, що мені це треба».',
      options: [
        { id: 'books-follow', label: '«Може, почати з короткої історії?»', next: 'recommend' },
        { id: 'books-back', label: '«Поговорімо про інше»', next: 'greet' },
      ],
    },
    {
      id: 'recommend',
      speaker: 'Томас',
      text: '«Тільки не про героя, який мовчить двісті сторінок, а потім усі мають його зрозуміти. Хоча… я сам так роблю. Не двісті сторінок, звісно».',
      options: [
        {
          id: 'recommend-back',
          label: '«Вибір за тобою»',
          next: 'greet',
          grants: ['thomas_considered_book'],
        },
      ],
    },
    {
      textWhen: [
        {
          requires: ['thomas_chairs_owned_mistake'],
          text: '«Я вже подзвонив їй про стільці. Мене не похвалили». Томас зітхає. «І не мали. Добре хоч про книжки встиг запитати — діти їх сьогодні дочекалися»',
        },
        {
          requires: ['thomas_chairs_avoided_conversation'],
          text: '«Книжки знайшла? Добре». Томас не піднімає очей від лампи. «А от зі стільцями я її підвів. Навіть якщо куплю нові — сьогоднішній ранок це не поверне»',
        },
      ],
      id: 'anna',
      speaker: 'Томас',
      text: '«Знайшла книжки? Добре». Томас перевіряє годинник. «У них сьогодні було читання. Я обіцяв допомогти зі стільцями й не прийшов. Мушу поговорити з нею сам»',
      options: [{ id: 'anna-back', label: '«Передам вітання, якщо побачу»', next: 'greet' }],
    },
    {
      id: 'rumor',
      speaker: 'Томас',
      text: 'Він кладе викрутку. «Я чув. Мені неприємно, що люди вирішили: вони знають усе, побачивши мене на вулиці».',
      options: [
        {
          id: 'rumor-own-words',
          label: '«У мене теж був висновок без доказів. Вибач»',
          next: 'rumor-own-words',
          requires: ['rumor_amplified'],
          unless: ['thomas_heard_rumor_apology'],
          grants: ['thomas_heard_rumor_apology'],
        },
        {
          id: 'rumor-boundary',
          label: '«Я не буду поширювати неперевірене»',
          next: 'boundary',
          grants: ['thomas_rumor_respected'],
        },
        {
          id: 'rumor-push',
          label: '«Тоді поясни, із ким ти зустрічався»',
          next: 'push',
          grants: ['thomas_privacy_pressed'],
        },
      ],
    },
    {
      id: 'rumor-own-words',
      speaker: 'Томас',
      text: '«Дякую, що кажеш це мені, а не комусь за моєю спиною». Він обережно кладе викрутку. «Але Анна могла почути твою першу версію. Я не можу зробити вигляд, що її не було».',
      options: [
        {
          id: 'rumor-own-words-back',
          label: '«Розумію. Більше не повторюватиму цього»',
          next: 'greet',
        },
      ],
    },
    {
      id: 'boundary',
      speaker: 'Томас',
      text: '«Дякую. Якщо захочу про це говорити, спершу поговорю з Анною. У нас не все ідеально, але це вже наша справа. Не хочу, щоб вона дізнавалася про наші проблеми від сусідів».',
      options: [{ id: 'boundary-back', label: '«Повернімося до лампи»', next: 'greet' }],
    },
    {
      id: 'push',
      speaker: 'Томас',
      text: '«Ні, про це я говорити не буду». Томас опускає погляд на лампу. «Я дороблю її, і на сьогодні досить, гаразд?»',
      options: [{ id: 'push-end', label: 'Завершити розмову', next: 'end' }],
    },
    {
      id: 'thomas-repair-funny',
      speaker: 'Томас',
      text: '«Музичну скриньку, яка грала тільки коли її трясли. Власник сказав, що це сімейна реліквія й що так було завжди». Томас зітхає. «Я відкрив кришку. Усередині лежала монета, два ґудзики й записка: “Не чіпати механізм”».',
      options: [
        {
          id: 'thomas-repair-funny-note',
          label: '«І ти послухався записки?»',
          next: 'thomas-repair-funny-note',
        },
        {
          id: 'thomas-repair-funny-back',
          label: '«Краще повернімося до лампи»',
          next: 'greet',
          grants: ['thomas_music_box_story_heard'],
        },
      ],
    },
    {
      id: 'thomas-repair-funny-note',
      speaker: 'Томас',
      text: '«Ні. Виявилося, що записку залишив я сам десять років тому». Він усміхається краєчком рота. «Поставив нову пружину. Тепер скринька грає без струсів, але власник каже, що сумує за старим способом».',
      options: [
        {
          id: 'thomas-repair-funny-note-back',
          label: '«Деяким речам краще залишатися дивними»',
          next: 'greet',
          grants: ['thomas_music_box_story_heard'],
        },
      ],
    },
    {
      id: 'end',
      staging: [{ kind: 'exit', actor: 'visitor' }],
      speaker: 'Оповідач',
      text: 'Томас закручує кришку вимикача й кілька разів перевіряє світло. Воно більше не миготить. «Якщо знову почнеться — набери. Але до дев’ятої, гаразд?» Він підхоплює ящик і виходить.',
      options: [],
    },
    {
      id: 'thomas-reflection',
      speaker: 'Томас',
      text: '«Беру. Іноді навіть знаходжу щось зламане». Томас відкладає викрутку. «Учора Анна попросила поговорити, а я пішов підтягувати дверцята шафи. Вона почекала хвилин десять і пішла спати»',
      options: [
        {
          id: 'thomas-reflect-question',
          label: '«І що ти їй тоді відповів?»',
          next: 'thomas-reflection-deep',
        },
        {
          id: 'thomas-reflect-return',
          label: '«Дякую, що поділився цим»',
          next: 'thomas-reflection-end',
        },
      ],
    },
    {
      id: 'thomas-reflection-deep',
      speaker: 'Томас',
      text: '«Що майже закінчив. Найдурніше — я повторив це тричі». Він крутить гвинтик у пальцях. «У шафи тепер чудові дверцята. Анна на них навіть не дивилася»',
      options: [
        {
          id: 'thomas-reflect-continue',
          label: '«Чому ти не відклав інструменти?»',
          next: 'thomas-reflection-workshop',
        },
        {
          id: 'thomas-reflect-listen',
          label: '«А вона чого просила?»',
          next: 'thomas-reflection-workshop',
        },
      ],
    },
    {
      id: 'thomas-reflection-workshop',
      speaker: 'Томас',
      text: '«Думав, якщо хоч щось удома дороблю, стане легше. Роботи то забагато, то порожньо. Я приношу ці турботи додому й мовчу». Томас кладе гвинтик у ящик. «Анна просила просто посидіти на кухні. Я почув тільки слово “кухня”»',
      options: [
        {
          id: 'thomas-workshop-ask',
          label: '«Спробуй спочатку запитати»',
          next: 'thomas-reflection-ask',
          grants: ['thomas_will_ask_before_helping'],
        },
        {
          id: 'thomas-workshop-fear',
          label: '«Ти завжди повертаєшся до роботи, навіть коли вже пізно?»',
          next: 'thomas-reflection-fear',
          grants: ['thomas_admitted_fear_of_rejection'],
        },
      ],
    },
    {
      id: 'thomas-reflection-ask',
      speaker: 'Томас',
      text: '«Сьогодні запитаю, чи вона ще хоче поговорити. Ящик залишу в коридорі». Томас усміхається краєчком рота. «Може, так хоч сам до нього не втечу»',
      options: [{ id: 'thomas-ask-back', label: 'Послухати далі', next: 'thomas-reflection-end' }],
    },
    {
      id: 'thomas-reflection-fear',
      speaker: 'Томас',
      text: '«Так. Особливо коли страшно сказати, що знову бракує грошей». Він перевіряє засувку на ящику. «Зі справною шафою мені легше зайти на кухню. Наче є хоч одна добра новина»',
      options: [{ id: 'thomas-fear-back', label: 'Послухати далі', next: 'thomas-reflection-end' }],
    },
    {
      id: 'thomas-reflection-end',
      speaker: 'Томас',
      text: '«Лампу дороблю — і додому. Без ще одного “термінового” замовлення дорогою». Томас перевіряє час. «Сказати легко. Треба ще телефон не підняти»',
      textWhen: [
        {
          requires: ['thomas_will_ask_before_helping'],
          text: '«Спитаю Анну, чи хоче поговорити сьогодні. Якщо скаже завтра — дочекаюся завтра». Томас згортає шнур від ліхтарика. «А не ремонтуватиму їй ще щось для розгону»',
        },
        {
          requires: ['thomas_admitted_fear_of_rejection'],
          text: '«Спробую сказати про гроші. І що я сам не знаю, скільки буде замовлень наступного місяця». Томас опускає погляд. «Не найкращий початок вечері, але вона й так бачить, що я нервую»',
        },
      ],
      options: [
        {
          id: 'thomas-reflect-finish',
          label: 'Повернутися до розмови',
          next: 'greet',
          grants: ['thomas_reflected_on_responsibility'],
        },
      ],
    },
    {
      id: 'thomas-v3-conversation',
      speaker: 'Томас',
      text: '«Коли Анна мовчить, я починаю шукати, що ще полагодити вдома. Так легше, ніж спитати, що сталося».',
      options: [
        {
          id: 'thomas-v3-ask',
          label: '«Ти запитував, чого вона хоче?»',
          next: 'thomas-v3-conversation-question',
        },
        {
          id: 'thomas-v3-short',
          label: '«Можемо не продовжувати»',
          next: 'thomas-v3-conversation-end',
        },
      ],
    },
    {
      id: 'thomas-v3-conversation-question',
      speaker: 'Томас',
      text: '«Ні. Боюся почути: нічого. І тоді мені доведеться просто сидіти поруч, не будучи корисним».',
      options: [
        {
          id: 'thomas-v3-challenge',
          label: '«А хіба присутність — не дія?»',
          next: 'thomas-v3-conversation-counter',
        },
        {
          id: 'thomas-v3-listen',
          label: '«Залишимо питання відкритим»',
          next: 'thomas-v3-conversation-end',
        },
      ],
    },
    {
      id: 'thomas-v3-conversation-counter',
      speaker: 'Томас',
      text: '«Найскладніша. З інструментом я знаю, куди подіти руки. Без нього доводиться слухати».',
      options: [
        {
          id: 'thomas-v3-follow',
          label: '«І що ти хочеш зробити?»',
          next: 'thomas-v3-conversation-choice',
        },
        {
          id: 'thomas-v3-pause',
          label: '«Не обов’язково вирішувати сьогодні»',
          next: 'thomas-v3-conversation-end',
        },
      ],
    },
    {
      id: 'thomas-v3-conversation-choice',
      speaker: 'Томас',
      text: '«Спробую не виправляти її настрій. Просто запитаю, чи можна побути поряд».',
      options: [
        { id: 'thomas-v3-accept', label: '«Це твій вибір»', next: 'thomas-v3-conversation-end' },
      ],
    },
    {
      id: 'thomas-v3-conversation-end',
      speaker: 'Томас',
      text: '«Гаразд. Піду перевірю ту лампу, поки вона знову не почала сваритися зі мною». Він підхоплює ящик, але цього разу не поспішає до дверей.',
      options: [
        {
          id: 'thomas-v3-return',
          label: 'Повернутися до інших тем',
          next: 'greet',
          grants: ['thomas_listening_discussed'],
        },
      ],
    },
    {
      id: 'thomas-crooked-shelf',
      speaker: 'Томас',
      text: '«У пекарні. Третя від дверей. Крива на два сантиметри». Томас замовкає. «Мара каже, що я перебільшую. Але вона ставить на неї пироги, а вони повільно їдуть ліворуч».',
      options: [
        { id: 'thomas-shelf-fix', label: '«То чому не полагодиш?»', next: 'thomas-shelf-fix' },
        {
          id: 'thomas-shelf-joke',
          label: '«Може, пироги просто тікають?»',
          next: 'thomas-shelf-joke',
        },
        {
          id: 'thomas-shelf-ask',
          label: '«А Мара дозволить тобі торкнутися полиці?»',
          next: 'thomas-shelf-ask',
        },
      ],
    },
    {
      id: 'thomas-shelf-fix',
      speaker: 'Томас',
      text: '«Я запропонував. Мара сказала: якщо полагоджу полицю, доведеться полагодити весь світ». Томас усміхається. «Я не проти. Але почав би з тієї полиці».',
      options: [
        {
          id: 'thomas-shelf-fix-back',
          label: '«Візьми рівень і почни з малого»',
          next: 'greet',
          grants: ['thomas_bakery_shelf_fix_discussed'],
        },
      ],
    },
    {
      id: 'thomas-shelf-joke',
      speaker: 'Томас',
      text: '«Тоді вони дуже повільні втікачі». Томас дістає з ящика маленький рівень. «Хочеш вір, хочеш ні, я ношу це із собою не через пироги».',
      options: [
        {
          id: 'thomas-shelf-joke-back',
          label: '«Звісно, зовсім не через пироги»',
          next: 'greet',
          grants: ['thomas_bakery_shelf_joke_heard'],
        },
      ],
    },
    {
      id: 'thomas-shelf-ask',
      speaker: 'Томас',
      text: '«Тільки якщо прийду до відкриття. І не розбуджу кота, який спить під вітриною». Він хитає головою. «Не знаю, хто там головний — Мара чи той кіт».',
      options: [
        {
          id: 'thomas-shelf-ask-back',
          label: '«Судячи з усього, кіт»',
          next: 'greet',
          grants: ['thomas_bakery_cat_heard'],
        },
      ],
    },
  ],
};
