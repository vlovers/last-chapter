import type { DialogueOption, DialogueStory } from '../game/dialogue';
import { readingProgramNodes, readingProgramOption } from './reading-program';
import { schoolReadingFollowupNodes, schoolReadingFollowupOption } from './school-reading-followup';
import { paperStudyNodes, paperStudyOption } from './paper-study';
import { paperStudyConsentNodes, paperStudyConsentOption } from './paper-study-consent';
import { ledgerGapNodes, ledgerGapOption } from './ledger-gap';
import { rumorProgramNodes, rumorProgramOption } from './rumor-program';
import { lastCopyNodes, lastCopyOption } from './last-copy';
import { afterCaseTeaNodes, afterCaseTeaOption } from './after-case-tea';
import { bookshopTomorrowNodes, bookshopTomorrowOption } from './bookshop-tomorrow';
import { caseClosureNodes, caseClosureOption } from './case-closure';
import { workshopPhotoNodes, workshopPhotoOption } from './workshop-photo';
import { maraWindowFinalNodes } from './mara-window-table';
import { leoNightCourseFinalNodes, leoNightCourseFinalOption } from './leo-night-course-final';
import { saturdayPlansNodes, saturdayPlansOption } from './saturday-plans-final';
import { thomasFinaleNodes, thomasFinaleOption } from './thomas-book';
import { windowTalkNodes, windowTalkOptions } from './window-talk';
import { counterEncountersNodes, counterEncountersOption } from './counter-encounters';
import { frankShopNodes, frankShopOption } from './frank-shop-evening';
import { readerDebatesNodes, readerDebatesOption } from './reader-debates-final';
import { irisCoverFinalNodes, irisCoverFinalOption } from './iris-cover-final';
import { irisEvidenceFinalNodes, irisEvidenceFinalOption } from './iris-evidence-final';
import { eleanorMemoryFinalNodes, eleanorMemoryFinalOption } from './eleanor-memory-final';
import {
  noraMillerCinemaFinalNodes,
  noraMillerCinemaFinalOption,
  millerCinemaFinalOption,
} from './nora-miller-cinema-final';

/** Saves that reached Day 5 before the preparation evening existed keep these scenes. */
const beforePreparationEvening = (option: DialogueOption): DialogueOption => ({
  ...option,
  unless: [...(option.unless ?? []), 'evening_preparation_done'],
});

/** Фінальний день першого сезону. Рішення людей важливіші за чужу цікавість. */
export const finalReading: DialogueStory = {
  start: 'morning',
  nodes: [
    {
      id: 'morning',
      staging: [
        { kind: 'move', actor: 'visitor', x: 240, y: 235 },
        { kind: 'face', actor: 'visitor', direction: 'left' },
        { kind: 'cat', action: 'look', x: 292, y: 235 },
      ],
      speaker: 'Оповідач',
      text: 'Ти перевіряєш список: біля вікна готові книжки для вечірнього читання. Перші гості вже тут; надворі ясно. На дверях оголошення: «Вечір історій. Можна просто слухати». Анна притримує коробку із закладками: «Якщо хтось не захоче читати, я теж не наполягатиму. Навіть на дорослих».',
      options: [{ id: 'open', label: 'Відчинити двері для гостей', next: 'gathering' }],
    },
    {
      id: 'gathering',
      returnText: [
        'Елеонора рахує стільці, збивається на Френкові й починає спочатку.',
        'Хтось сміється біля вікна. Елеонора підливає чаю, не питаючи, чия чашка.',
        '«Не стій, — каже Елеонора. — Вечір сам себе не вислухає».',
      ],
      speaker: 'Елеонора',
      text: '«Пані Міллер і Нора вже сперечаються про фінал детективу. Анна принесла цілу коробку закладок, а Френк встиг перевірити її лапою. Якщо так піде далі, нам знадобиться ще один стіл». Елеонора підсуває стілець до вікна.',
      textWhen: [
        {
          requires: ['final_repaired_rumor', 'final_iris_exhibition'],
          text: 'Пані Міллер зупиняється біля малюнків Айріс. «Я тоді наговорила про Томаса зайвого», — каже вона Норі. Айріс тим часом поправляє підпис під картиною, а Елеонора шукає другу кнопку для рамки.',
        },
        {
          requires: ['final_respected_privacy', 'final_supported_iris'],
          text: 'Айріс розкладає на столі лише ті малюнки, які сама вирішила показати. Пані Міллер вже збирається розпитувати про решту, але натомість питає: «Лампа не заважатиме?» Айріс пересуває аркуш ближче до світла. Елеонора приносить подовжувач.',
        },
        {
          requires: ['final_repaired_rumor'],
          text: '«Пані Міллер сьогодні вибачилася перед Томасом, — шепоче Елеонора. — А він запропонував їй печиво». Біля столу вже сперечаються, який детектив читати наступним.',
        },
        {
          requires: ['final_respected_privacy'],
          text: 'Пані Міллер починає розповідати чергову чутку, але раптом замовкає. «А ви що читаєте?» — питає вона гостя. Елеонора здивовано піднімає брови.',
        },
        {
          requires: ['final_iris_exhibition'],
          text: 'Елеонора розглядає малюнок Айріс на стіні. «Вікна Беллвіка», — читає вголос. «Гарна назва. Тільки рамка трохи нахилена». Айріс простягає їй рівень.',
        },
        {
          requires: ['final_anna_club_heard'],
          text: 'Анна розкладає дитячі закладки. На одній намальований дракон, на іншій — кіт у короні. Елеонора піднімає другу. «Це ж Френк?» Анна киває: «Діти сказали, що він тут головний».',
        },
      ],
      // These callbacks belong to the ordinary evening, not to the manuscript
      // mystery. They remain visible alongside any higher-priority story variant
      // and only appear after the player has actually left each optional hub.
      afterwordWhen: [
        {
          requires: ['final_reader_debates_done'],
          text: 'Мара відсуває книжки, звільняючи місце для чаю. «Можеш ще посидіти з нами», — каже вона. З-під столу долинає тихий шурхіт: Френк знову перевіряє пакувальний папір.',
        },
        {
          requires: ['final_counter_evening_done'],
          unless: [
            'final_counter_reed_note',
            'final_counter_reed_book_kept',
            'final_counter_reed_deferred',
          ],
          text: 'Елеонора залишає блокнот біля каси. «Якщо хтось ще підійде, запишемо замовлення», — каже вона. Порожній пакет лежить поряд із блокнотом.',
        },
        {
          requires: ['final_counter_evening_done', 'final_counter_reed_note'],
          unless: ['final_counter_reed_book_kept', 'final_counter_reed_deferred'],
          text: 'Елеонора перевіряє шухляду знахідок. Запечатаний конверт пана Ріда лежить там, де його залишили. «Без дозволу нічого не відкриватимемо», — каже вона.',
        },
        {
          requires: ['final_counter_evening_done', 'final_counter_reed_book_kept'],
          unless: ['final_counter_reed_note', 'final_counter_reed_deferred'],
          text: 'Пан Рід забрав свою книжку разом із нерозгорнутою запискою. «Добре, що не стали читати чуже», — тихо каже Елеонора.',
        },
        {
          requires: ['final_counter_evening_done', 'final_counter_reed_deferred'],
          unless: ['final_counter_reed_note', 'final_counter_reed_book_kept'],
          text: 'Елеонора прибирає порожній конверт із прилавка. «Пан Рід забрав книжку й вирішить удома, що робити із запискою», — каже вона.',
        },
        // Independent character stories retain their outcomes when the player
        // returns to the shared gathering. Mutually exclusive damaged-save
        // branches must never narrate two different career/art decisions.
        {
          requires: ['final_leo_night_course_done', 'leo_night_course_application_planned'],
          unless: ['leo_night_course_shift_request_planned', 'leo_night_course_deferred'],
          text: 'Лео кладе телефон екраном донизу. «Як прийде відповідь із Грейфорда, тоді й говоритиму. Сьогодні я тут».',
        },
        {
          requires: ['final_leo_night_course_done', 'leo_night_course_shift_request_planned'],
          unless: ['leo_night_course_application_planned', 'leo_night_course_deferred'],
          text: 'Лео складає розклад. «Джун може підмінити один вечір. За другий ще домовлятимуся».',
        },
        {
          requires: ['final_leo_night_course_done', 'leo_night_course_deferred'],
          unless: [
            'leo_night_course_application_planned',
            'leo_night_course_shift_request_planned',
          ],
          text: 'Лео залишає роман про маяк біля чашки. «З курсом зачекаю. А книжку дочитаю сьогодні».',
        },
        {
          requires: ['final_leo_night_course_done', 'final_leo_course_notebook_offered'],
          text: 'Лео забирає з прилавка куплений синій блокнот, щоб його випадково не поклали до чужого замовлення.',
        },
        {
          requires: ['final_iris_cover_done', 'iris_cover_revisions_chosen'],
          unless: ['iris_cover_negotiation_chosen', 'iris_cover_independent_chosen'],
          text: 'Айріс поправляє ескіз у папці. «Веселка поки лишається. Подивимося, що скаже редактор про решту».',
        },
        {
          requires: ['final_iris_cover_done', 'iris_cover_negotiation_chosen'],
          unless: ['iris_cover_revisions_chosen', 'iris_cover_independent_chosen'],
          text: 'Айріс ховає відповідь редактора до папки. «Версію з човном ще розглядають. Не квапитиму їх сьогодні».',
        },
        {
          requires: ['final_iris_cover_done', 'iris_cover_independent_chosen'],
          unless: ['iris_cover_revisions_chosen', 'iris_cover_negotiation_chosen'],
          text: 'Айріс кладе складену книжечку з лисом у сумку. «Поки не готова її виставляти. Хочу ще домалювати берег».',
        },
        {
          requires: ['final_iris_cover_done', 'final_iris_cover_portfolio_offered'],
          text: 'Айріс дивиться на вільну полицю: «Дякую за місце. Але я ще не вирішила, чи принесу щось. І які саме сторінки можна показати, теж оберу сама». Елеонора киває: «Звісно. Полиця почекає».',
        },
      ],
      options: [
        thomasFinaleOption,
        readingProgramOption,
        schoolReadingFollowupOption,
        {
          id: 'final-town-frank-option',
          label: 'Запитати Елеонору, чому Френк сьогодні такий сонний',
          next: 'final-town-frank',
          requires: ['closing_frank_extra_playtime'],
          unless: ['final_town_frank_done'],
        },
        {
          id: 'final-town-leo-option',
          label: 'Підколоти Мару й Лео за вчорашню прогулянку',
          next: 'final-town-leo',
          requires: ['closing_late_visitors_walk_heard'],
          unless: ['final_town_leo_done'],
        },
        {
          id: 'final-town-notes-option',
          label: 'Перевірити, чи відповів незнайомий читач',
          next: 'final-town-notes',
          requires: ['closing_exchange_reader_note_left'],
          unless: ['final_town_notes_done'],
        },
        {
          id: 'final-town-anna-option',
          label: 'Показати Анні коробку для шкільного спектаклю',
          next: 'final-town-anna',
          requires: ['club_anna_stage_box_prepared'],
          unless: ['final_town_anna_done'],
        },
        {
          id: 'final-town-town-option',
          label: 'Запитати сусідів про спільну вечерю',
          next: 'final-town-town',
          requires: ['closing_town_dinner_noticed'],
          unless: ['final_town_town_done'],
        },
        {
          id: 'final-aftercare-anna-option',
          label: 'Почути, як Анна домовляється про ранкове читання',
          next: 'final-aftercare-anna',
          requires: ['final_after_anna_class_books_reserved'],
          unless: ['final_aftercare_anna_done'],
        },
        {
          id: 'final-aftercare-leo-option',
          label: 'Помітити, що Мара й Лео знову виходять разом',
          next: 'final-aftercare-leo',
          requires: ['final_after_leo_mara_walk'],
          unless: ['final_aftercare_leo_done'],
        },
        {
          id: 'final-aftercare-eleanor-option',
          label: 'Допомогти Елеонорі завершити список замовлень',
          next: 'final-aftercare-eleanor',
          requires: ['final_after_eleanor_orders_planned'],
          unless: ['final_aftercare_eleanor_done'],
        },
        {
          id: 'final-aftercare-miller-option',
          label: 'Запропонувати Міллер вести наступну книжкову зустріч',
          next: 'final-aftercare-miller',
          requires: ['final_after_miller_restraint_acknowledged'],
          unless: ['final_aftercare_miller_done'],
        },
        {
          id: 'final-aftercare-iris-option',
          label: 'Побачити, що Айріс усе-таки взяла книжку',
          next: 'final-aftercare-iris',
          requires: ['final_after_iris_light_book_chosen'],
          unless: ['final_aftercare_iris_done'],
        },
        {
          id: 'final-iris-eleanor-option',
          label: 'Подивитися, як Айріс та Елеонора облаштовують виставку',
          next: 'final-iris-eleanor',
          requires: ['iris_art_boundaries_discussed', 'eleanor_change_discussed'],
          unless: ['final_iris_eleanor_heard'],
        },
        {
          id: 'final-couple-anna-thomas-option',
          label: 'Побачити, як Анна й Томас обирають книжку',
          next: 'final-couple-anna-thomas',
          requires: ['anna_uncertainty_discussed', 'thomas_listening_discussed'],
          unless: ['final_anna_thomas_heard'],
        },
        {
          id: 'final-couple-conversation-option',
          label: 'Почути розмову Мари й Лео біля вікна',
          next: 'final-couple-conversation',
          requires: ['mara_own_morning_heard', 'leo_honesty_discussed'],
          unless: ['final_couple_conversation_heard'],
        },
        {
          id: 'final-v3-mara-option',
          label: '«Як минув ранок, який ти хотіла залишити собі?»',
          next: 'final-v3-mara',
          requires: ['mara_own_morning_heard'],
          unless: ['final_v3_mara_heard'],
        },
        leoNightCourseFinalOption,
        saturdayPlansOption,
        beforePreparationEvening(counterEncountersOption),
        beforePreparationEvening(frankShopOption),
        readerDebatesOption,
        irisCoverFinalOption,
        irisEvidenceFinalOption,
        eleanorMemoryFinalOption,
        noraMillerCinemaFinalOption,
        millerCinemaFinalOption,
        {
          id: 'final-v3-leo-option',
          label: '«Ви з Марою нарешті домовилися про вихідні?»',
          next: 'final-v3-leo',
          requires: ['leo_honesty_discussed'],
          unless: ['final_v3_leo_heard'],
        },
        {
          id: 'final-v3-iris-option',
          label: '«Які малюнки ти все-таки повісила?»',
          next: 'final-v3-iris',
          requires: ['iris_art_boundaries_discussed'],
          unless: ['final_v3_iris_heard'],
        },
        {
          id: 'final-v3-anna-option',
          label: '«Як минула суперечка дітей про книжку?»',
          next: 'final-v3-anna',
          requires: ['anna_uncertainty_discussed'],
          unless: ['final_v3_anna_heard'],
        },
        {
          id: 'final-v3-thomas-option',
          label: '«Ти вже повернув Анні її книжку?»',
          next: 'final-v3-thomas',
          requires: ['thomas_listening_discussed'],
          unless: ['final_v3_thomas_heard'],
        },
        {
          id: 'final-v3-nora-option',
          label: '«Що ти вирішила залишити в архіві?»',
          next: 'final-v3-nora',
          requires: ['nora_archive_ethics_discussed'],
          unless: ['final_v3_nora_heard'],
        },
        {
          id: 'final-v3-eleanor-option',
          label: '«Ти звикла до нового місця столу?»',
          next: 'final-v3-eleanor',
          requires: ['eleanor_change_discussed'],
          unless: ['final_v3_eleanor_heard'],
        },
        {
          id: 'anna-classroom-callback',
          label: 'Дізнатися, чим закінчилася суперечка дітей про книжку',
          next: 'anna-classroom-callback',
          requires: ['anna_book_disagreement_discussed'],
          unless: ['final_anna_classroom_heard'],
        },
        {
          id: 'thomas-book-callback',
          label: 'Запитати Томаса про роман із човном',
          next: 'thomas-book-callback',
          requires: ['thomas_reading_challenge_discussed'],
          unless: ['final_thomas_book_heard'],
        },
        {
          id: 'anna',
          label: 'Послухати Анну про шкільний книжковий клуб',
          next: 'anna',
          unless: ['final_anna_club_heard'],
        },
        {
          id: 'rumor-player-accountability',
          label: 'Поговорити з Анною й Томасом про власні слова',
          next: 'rumor-player-accountability',
          requires: ['rumor_amplified'],
          unless: ['final_player_rumor_accountability'],
        },
        {
          id: 'rumor-miller-followup',
          label: 'Послухати, що пані Міллер скаже без сторонніх',
          next: 'rumor-miller-followup',
          requires: ['rumor_heard'],
          unless: ['final_miller_private_followup'],
        },
        {
          id: 'rumor',
          label: 'Запитати пані Міллер, чи поговорила вона з Томасом',
          next: 'rumor',
          unless: ['final_respected_privacy', 'final_repaired_rumor'],
        },
        {
          id: 'iris',
          label: 'Запитати Айріс про її малюнки',
          next: 'iris',
          unless: ['final_supported_iris', 'final_iris_exhibition'],
        },
        {
          id: 'letter',
          label: 'Повернутися до питання старого листа',
          next: 'letter',
          requires: ['saw_envelope'],
          unless: [
            'final_mutual_conversation',
            'final_accepted_consequences',
            'final_letter_kept_private',
          ],
        },
        {
          id: 'mara-callback',
          label: 'Згадати розмову з Марою',
          next: 'mara-callback',
          requires: ['mara_day_four_reflected'],
          unless: ['final_mara_heard'],
        },
        {
          id: 'eleanor-memory',
          label: 'Подякувати Елеонорі за історію книгарні',
          next: 'eleanor-memory',
          requires: ['eleanor_shared_shop_memory'],
          unless: ['final_eleanor_heard'],
        },
        {
          id: 'leo-memory',
          label: 'Поговорити з Лео про життя без розкладу',
          next: 'leo-memory',
          requires: ['leo_shared_future_plan'],
          unless: ['final_leo_heard'],
        },
        {
          id: 'miller-memory',
          label: 'Поговорити з пані Міллер про припущення',
          next: 'miller-memory',
          requires: ['miller_observation_distinguished'],
          unless: ['final_miller_heard'],
        },
        {
          id: 'leo-reflection-callback',
          label: 'Запитати Лео, чи вдалося поговорити з Марою без суперечки',
          next: 'leo-reflection-callback',
          requires: ['leo_reflected_on_uncertainty'],
          unless: ['final_leo_reflection_heard'],
        },
        {
          id: 'iris-reflection-callback',
          label: 'Побачити, що Айріс вирішила показати на виставці',
          next: 'iris-reflection-callback',
          requires: ['iris_reflected_on_identity'],
          unless: ['final_iris_reflection_heard'],
        },
        {
          id: 'anna-reflection-callback',
          label: 'Дізнатися, як змінилися уроки Анни',
          next: 'anna-reflection-callback',
          requires: ['anna_reflected_on_care'],
          unless: ['final_anna_reflection_heard'],
        },
        {
          id: 'thomas-reflection-callback',
          label: 'Запитати Томаса, як минула відверта розмова',
          next: 'thomas-reflection-callback',
          requires: ['thomas_reflected_on_responsibility'],
          unless: ['final_thomas_reflection_heard'],
        },
        {
          id: 'nora-reflection-callback',
          label: 'Запитати Нору, які документи вона може показати гостям',
          next: 'nora-reflection-callback',
          requires: ['nora_reflected_on_uncertainty'],
          unless: ['final_nora_reflection_heard'],
        },
        {
          id: 'eleanor-reflection-callback',
          label: 'Дізнатися, що Елеонора вирішила змінити в книгарні',
          next: 'eleanor-reflection-callback',
          requires: ['eleanor_reflected_on_legacy'],
          unless: ['final_eleanor_reflection_heard'],
        },
        {
          id: 'chapter-evidence',
          label: 'Розглянути з Норою два уривки й запис у нотатнику',
          next: 'chapter-evidence',
          requires: ['final_missing_chapter_discussed'],
          unless: ['final_chapter_evidence_reviewed'],
        },
        {
          id: 'miller-rumor-aftermath',
          label: 'Поговорити з Айріс після чутки про фінал роману',
          next: 'miller-rumor-aftermath',
          requires: ['final_miller_ledger_rumor_seeded', 'final_miller_ledger_conversation_done'],
          unless: ['final_miller_rumor_aftermath_done'],
        },
        {
          id: 'miller-ledger-gossip',
          label: 'Поговорити з пані Міллер, яка помітила старий журнал',
          next: 'miller-ledger-gossip',
          requires: ['final_ledger_scene_complete', 'final_ledger_iris_told'],
          unless: ['final_miller_ledger_conversation_done'],
        },
        bookshopTomorrowOption,
        workshopPhotoOption,
        caseClosureOption,
        paperStudyOption,
        paperStudyConsentOption,
        ledgerGapOption,
        rumorProgramOption,
        afterCaseTeaOption,
        lastCopyOption,
        {
          id: 'archive-handover',
          label: 'Вирішити, як зберігати записи про коробку сімнадцять',
          next: 'archive-handover',
          requires: ['final_ledger_scene_complete', 'final_manuscript_provenance_decided'],
          unless: ['final_archive_handover_complete'],
        },
        {
          id: 'ledger-aftercare',
          label: 'Залишитися після розмови про коробку сімнадцять',
          next: 'ledger-aftercare',
          requires: ['final_ledger_scene_complete'],
          unless: ['final_ledger_aftercare_complete'],
        },
        {
          id: 'ledger-resolution',
          label: 'Зіставити число сімнадцять зі старим журналом Елеонори',
          next: 'ledger-resolution',
          requires: ['final_chapter_reconstruction_done'],
          unless: ['final_ledger_scene_complete'],
          grants: ['final_ledger_resolved_17'],
        },
        {
          id: 'chapter-reconstruction',
          label: 'Спробувати відновити порядок зниклих сторінок',
          next: 'chapter-reconstruction',
          requires: ['final_chapter_evidence_reviewed', 'final_workshop_evidence_reviewed'],
          unless: ['final_chapter_reconstruction_done'],
        },
        {
          id: 'manuscript-provenance',
          label: 'Запитати Айріс, кому тепер належать знайдені сторінки',
          next: 'manuscript-provenance',
          requires: ['final_workshop_evidence_reviewed'],
          unless: ['final_manuscript_provenance_decided'],
        },
        {
          id: 'workshop-evidence',
          label: 'Зіставити з Айріс фотографію майстерні та рукопис',
          next: 'workshop-evidence',
          requires: ['final_margin_followup_heard', 'final_missing_chapter_discussed'],
          unless: ['final_workshop_evidence_reviewed'],
        },
        {
          id: 'chapter-argument',
          label: 'Послухати суперечку Мари й Айріс про фінал рукопису',
          next: 'chapter-argument',
          requires: ['final_missing_chapter_discussed'],
          unless: ['final_chapter_argument_heard'],
        },
        {
          id: 'missing-chapter-choice',
          label: 'Попросити Айріс прочитати уривок із незакінченого рукопису',
          next: 'missing-chapter-choice',
          requires: ['iris_margin_note_discussed', 'iris_quiet_page_discussed'],
          unless: ['final_missing_chapter_discussed'],
        },
        {
          id: 'margin-followup',
          label: 'Повернутися з Айріс до загадкового числа на аркуші',
          next: 'margin-followup',
          requires: ['iris_margin_note_discussed'],
          unless: ['final_margin_followup_heard'],
        },
        {
          id: 'workshop-followup',
          label: 'Запитати Айріс, чи дізналася вона щось про стару майстерню',
          next: 'workshop-followup',
          requires: ['iris_paper_star_discussed'],
          unless: ['final_workshop_followup_heard'],
        },
        {
          id: 'quiet-manuscript-followup',
          label: 'Поговорити з Айріс про знайдену сторінку',
          next: 'quiet-manuscript-followup',
          requires: ['iris_quiet_page_discussed'],
          unless: ['final_quiet_manuscript_followup'],
        },
        {
          id: 'frank-evening',
          label: 'Побути з Френком біля вікна',
          next: 'frank-evening',
          unless: ['final_frank_evening_heard'],
        },
        {
          id: 'bookseller-reflection',
          label: 'Записати, чого навчила книгарня за ці п’ять днів',
          next: 'bookseller-reflection',
          unless: ['final_bookseller_reflection_heard'],
        },
        {
          id: 'day-four-iris-callback',
          label: 'Поговорити з Айріс про право обирати, де бути вдома',
          next: 'day-four-iris-callback',
          requires: ['iris_day_four_boundary_heard'],
          unless: ['final_day_four_iris_heard'],
        },
        {
          id: 'day-four-mara-callback',
          label: 'Запитати Мару про її власні плани',
          next: 'day-four-mara-callback',
          requires: ['mara_day_four_own_story_heard'],
          unless: ['final_day_four_mara_heard'],
        },
        {
          id: 'day-four-leo-callback',
          label: 'Повернутися до розмови з Лео про минуле',
          next: 'day-four-leo-callback',
          requires: ['leo_day_four_future_heard'],
          unless: ['final_day_four_leo_heard'],
        },
        {
          id: 'shared-table',
          label: 'Запросити гостей поговорити про те, кому належать історії',
          next: 'shared-table',
          unless: ['final_shared_table_heard'],
        },
        { id: 'close', label: 'Завершити вечір спільним читанням', next: 'end' },
      ],
    },
    {
      id: 'chapter-evidence',
      speaker: 'Нора',
      text: '«В обох уривках згадане те саме вікно, але чорнило різне». Нора кладе поруч свій блокнот. «І це ще не означає, що їх написали в різні роки. У мене теж три ручки в сумці».',
      options: [
        {
          id: 'chapter-evidence-order',
          label: '«А якщо це дві послідовні сцени?»',
          next: 'chapter-evidence-order',
          grants: ['final_chapter_order_hypothesis'],
        },
        {
          id: 'chapter-evidence-alternative',
          label: '«Може, авторка випробовувала різні фінали?»',
          next: 'chapter-evidence-alternative',
          grants: ['final_chapter_alternative_hypothesis'],
        },
        {
          id: 'chapter-evidence-hold',
          label: '«Доказів поки замало»',
          next: 'chapter-evidence-hold',
          grants: ['final_chapter_evidence_inconclusive'],
        },
      ],
    },
    {
      id: 'chapter-evidence-order',
      speaker: 'Нора',
      text: '«Тоді треба знайти перехід між ними. Бо поки в нас є дві сцени й жодної сторінки посередині». Вона обводить у блокноті слово «вікно». «Не поспішай ставити крапку».',
      options: [
        {
          id: 'chapter-evidence-order-back',
          label: '«Запишу це як версію»',
          next: 'chapter-evidence-result',
        },
      ],
    },
    {
      id: 'chapter-evidence-alternative',
      speaker: 'Нора',
      text: '«Цілком можливо. Я якось переписувала листа чотири рази, а потім узагалі не відправила». Нора всміхається. «Тільки не називаймо жоден варіант остаточним».',
      options: [
        {
          id: 'chapter-evidence-alternative-back',
          label: '«Поки обидва залишаються відкритими»',
          next: 'chapter-evidence-result',
        },
      ],
    },
    {
      id: 'chapter-evidence-hold',
      speaker: 'Нора',
      text: '«Нарешті хтось сказав це раніше за мене». Нора закриває блокнот. «Можемо перевірити папір іншим разом. Сьогодні Анна обіцяла читати щось про драконів».',
      options: [
        {
          id: 'chapter-evidence-hold-back',
          label: 'Повернутися до свята',
          next: 'chapter-evidence-result',
        },
      ],
    },
    {
      id: 'chapter-evidence-result',
      speaker: 'Оповідач',
      text: 'Нора повертає уривки Айріс. Та ховає їх у свій альбом. Біля вікна Мара вже сперечається з Анною, чи можна назвати дракона домашнім улюбленцем. Френк уважно слухає, ніби питання стосується особисто його.',
      options: [
        {
          id: 'chapter-evidence-result-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_chapter_evidence_reviewed'],
        },
      ],
    },
    {
      id: 'miller-rumor-aftermath',
      speaker: 'Айріс',
      text: '«Пані Міллер щойно запитала, який із маминих фіналів я збираюся видати». Айріс ставить чашку на підвіконня. «Вона навіть не читала тих сторінок. А я ще не знаю, чи обидві мамині». З-за столу долинає сміх: Анна вчить Френка не красти закладки. Айріс не усміхається. «Хто їй це сказав?»',
      options: [
        {
          id: 'rumor-own',
          label: '«Це з моїх слів. Дурниця, а вона рознесла її далі»',
          next: 'miller-rumor-owned',
          grants: ['final_miller_rumor_owned'],
        },
        {
          id: 'rumor-deflect',
          label: '«Міллер сама все перекрутила»',
          next: 'miller-rumor-aftermath-response',
          grants: ['final_miller_rumor_deflected'],
        },
        {
          id: 'rumor-leave',
          label: 'Не відповідати й повернутися до прилавка',
          next: 'miller-rumor-aftermath-response',
          grants: ['final_miller_rumor_avoided'],
        },
      ],
    },
    {
      id: 'miller-rumor-owned',
      speaker: 'Айріс',
      text: '«Дякую, що хоч зараз сказав прямо». Вона забирає чашку з підвіконня. «Але я вже тричі почула про той фінал. Мені не хочеться проводити вечір, виправляючи чужі вигадки». З сусіднього столу Мара гукає, що чайник знову закипів. Айріс дивиться на тебе: «І що тепер?»',
      options: [
        {
          id: 'rumor-correct',
          label: 'Попросити Міллер виправити лише неправдиву новину',
          next: 'miller-rumor-aftermath-response',
          grants: ['final_miller_rumor_corrected_publicly'],
        },
        {
          id: 'rumor-ask-iris',
          label: '«Я не говоритиму за тебе. Як ти хочеш вчинити?»',
          next: 'miller-rumor-aftermath-response',
          grants: ['final_miller_rumor_iris_choice'],
        },
      ],
    },
    {
      id: 'miller-rumor-aftermath-response',
      speaker: 'Айріс',
      text: 'Айріс чекає відповіді ще мить, тоді відходить до Анни. Ти повертаєшся до прилавка, де Френк саме намагається залізти в порожню коробку з-під печива.',
      textWhen: [
        {
          requires: ['final_miller_rumor_corrected_publicly'],
          text: 'Ти просиш пані Міллер сказати гостям лише те, що вона переплутала припущення з фактом. «Отже, фіналу ніхто не знайшов?» — перепитує вона й неохоче повторює це біля столу. Айріс чує виправлення. «Дякую. Але ті, хто вже пішов, його не почують», — каже вона й повертається до Анни.',
        },
        {
          requires: ['final_miller_rumor_iris_choice'],
          text: '«Сьогодні — ніяк», — відповідає Айріс. «Я прийшла послухати книжки, а не захищати мамині чернетки». Вона киває на двері: «Якщо Міллер знову запитає, скажи тільки, що це була помилка. Без подробиць». Ти погоджуєшся. Айріс бере тарілку для Анни, але більше про рукопис не говорить.',
        },
        {
          requires: ['final_miller_rumor_deflected'],
          text: '«Нора чула твої слова», — тихо відповідає Айріс. «Не треба робити з Міллер єдину винну». Вона бере свою чашку й сідає поруч з Анною. Та підсуває їй книжку, не ставлячи запитань.',
        },
        {
          requires: ['final_miller_rumor_avoided'],
          text: 'Ти мовчки повертаєшся до прилавка. Айріс не йде за тобою. Мара простягає їй чай і питає, чи потрібна ще одна тарілка. «Ні, дякую», — відповідає Айріс. Розмова про рукопис на цьому закінчується, але чутка залишається.',
        },
      ],
      options: [
        {
          id: 'rumor-aftermath-finish',
          label: 'Повернутися до вечора читання',
          next: 'gathering',
          grants: ['final_miller_rumor_aftermath_done'],
        },
      ],
    },
    {
      id: 'miller-ledger-gossip',
      speaker: 'Пані Міллер',
      text: '«Я не підслуховувала», — каже пані Міллер, навіть не привітавшись. «Просто бачила, як Елеонора принесла журнал, а Айріс пішла до вікна. І раптом усі зробили вигляд, що говорять про погоду». Вона ставить чашку на прилавок. «Щось знайшли?»',
      options: [
        {
          id: 'miller-ledger-boundary',
          label: '«Це справа Айріс. Запитайте її, якщо вона сама захоче»',
          next: 'miller-ledger-response',
          grants: ['final_miller_ledger_boundary'],
        },
        {
          id: 'miller-ledger-tease',
          label: '«Може, знайшли зниклий фінал. Тільки це між нами»',
          next: 'miller-ledger-response',
          grants: ['final_miller_ledger_rumor_seeded'],
        },
        {
          id: 'miller-ledger-memory',
          label: '«Ви пам’ятаєте, як книгарню затопило?»',
          next: 'miller-ledger-response',
          grants: ['final_miller_ledger_flood_memory'],
        },
      ],
    },
    {
      id: 'miller-ledger-response',
      speaker: 'Пані Міллер',
      text: '«То й не треба було загадково перешіптуватися біля каси». Вона поправляє шарф. «Добре, не питатиму. Але книжку, яку я принесла, ви мені все одно запишіть».',
      textWhen: [
        {
          requires: ['final_miller_ledger_boundary'],
          text: '«Могли б просто сказати, що не хочете говорити». Пані Міллер ображено випрямляє спину. За мить додає: «Тоді порадьте хоч нормальний детектив. Без тих фіналів, де винен садівник».',
        },
        {
          requires: ['final_miller_ledger_rumor_seeded'],
          text: '«Між нами, звісно». Пані Міллер вже повертається до Нори: «Уявляєте, у них, здається, знайшовся фінал старого роману!» Нора піднімає голову. «Ви самі його читали?» — «Ні, але мені сказали». Ти розумієш, що зупинити цю розмову буде непросто.',
        },
        {
          requires: ['final_miller_ledger_flood_memory'],
          text: '«Ще б пак. Я тоді принесла відро й дві ковдри. А Елеонора сказала, що відра в нас уже є, зате потрібні сухі рушники». Пані Міллер знизує плечима. «Хто куди клав сторінки, не пам’ятаю. Я більше рятувала чайник».',
        },
      ],
      options: [
        {
          id: 'miller-ledger-back',
          label: 'Повернутися до вечора читання',
          next: 'gathering',
          grants: ['final_miller_ledger_conversation_done'],
        },
      ],
    },
    {
      id: 'archive-handover',
      speaker: 'Нора',
      text: 'Поки гості готуються до останнього читання, Нора знаходить для журналу суху папку. «Коробка сімнадцять є в записі. Автор другого уривка — питання». Елеонора дістає з-під папки закладку, яку туди засунув Френк. «А що писати про доступ?»',
      textWhen: [
        {
          requires: ['final_ledger_record_private'],
          text: 'Елеонора ховає журнал за прилавком. «Айріс ще не знає про цей запис. Не робімо вигляд, ніби вона погодилася на наш архів». Нора киває: «Можемо зафіксувати, що перевірили, але не виставляти це на вітрину». Френк намагається сісти на порожню папку.',
        },
        {
          requires: ['final_ledger_eleanor_to_tell'],
          text: 'Елеонора розгладжує зім’ятий кутик журналу. «Я обіцяла поговорити з Айріс після свята. Спершу це, а вже потім будь-які рішення про доступ». Нора кладе поруч чистий аркуш: «Тоді поки лише опис для нас».',
        },
        {
          requires: ['final_ledger_iris_told', 'final_miller_ledger_rumor_seeded'],
          text: 'Айріс бачить, як Нора прибирає журнал у папку. «Міллер уже розповіла половині кімнати, що ви знайшли мамин фінал. А тепер хочете ще й підписати коробку?» Нора відповідає: «Хочу записати тільки те, що ми перевірили. Не виставляти твої сторінки». Айріс лишається поруч, але не сідає.',
        },
        {
          requires: ['final_ledger_iris_told'],
          text: 'Айріс стоїть біля каси, поки Нора прибирає журнал у суху папку. «Сімнадцять ми з’ясували, — каже вона. — А про мамині тексти ще не все». Елеонора простягає їй чистий аркуш: «Тоді підкажи, що нам дозволено записати».',
        },
      ],
      options: [
        {
          id: 'archive-handover-index',
          label: 'Зробити приватний опис лише перевірених фактів',
          next: 'archive-handover-result',
          grants: ['final_archive_index_sealed'],
        },
        {
          id: 'archive-handover-iris',
          label: 'Запитати Айріс, хто може читати опис',
          next: 'archive-handover-result',
          requires: ['final_ledger_iris_told'],
          grants: ['final_archive_iris_boundaries'],
        },
        {
          id: 'archive-handover-defer',
          label: 'Прибрати папку й повернутися до книжок',
          next: 'archive-handover-result',
          grants: ['final_archive_deferred'],
        },
      ],
    },
    {
      id: 'archive-handover-result',
      speaker: 'Оповідач',
      text: 'Елеонора ставить папку на суху полицю за касою. Нора забирає ручку, а Френк нарешті вмощується на стільці, який ніхто не встиг зайняти.',
      textWhen: [
        {
          requires: ['final_archive_index_sealed', 'final_provenance_consent_archive'],
          text: 'Нора записує: «Коробка № 17 — книгарня, після затоплення; авторство другого аркуша невідоме». Копії, які дозволила залишити Айріс, лежать окремо від журналу. На полиці немає ні афіші, ні імені автора: дозвіл зберігати не означає дозвіл показувати всім.',
        },
        {
          requires: ['final_archive_index_sealed'],
          text: 'Нора записує: «Коробка № 17 — книгарня, після затоплення; авторство другого аркуша невідоме». Елеонора кладе опис у закриту папку. Жодних нових підписів до рукопису вони не додають.',
        },
        {
          requires: ['final_archive_iris_boundaries', 'final_miller_ledger_rumor_seeded'],
          text: '«Після твоєї розмови з Міллер сьогодні цей опис ніхто не читатиме», — відповідає Айріс. Нора не сперечається й закриває папку. «Коли захочеш, повернемося до цього», — каже вона. Айріс йде до Анни обирати книжку.',
        },
        {
          requires: ['final_archive_iris_boundaries'],
          text: '«Поки тільки я та Елеонора», — каже Айріс. «І без копій на загальному столі». Нора ставить на папці маленьку позначку для себе. Айріс залишається допомогти Анні розкласти закладки, не пояснюючи гостям свого рішення.',
        },
        {
          requires: ['final_archive_deferred'],
          text: '«Сьогодні ми й так забагато говорили про папір», — каже Елеонора й прибирає журнал у шухляду. Мара гукає, що залишилася одна булочка. Френк дивиться на неї так, ніби питання вже вирішене.',
        },
      ],
      options: [
        {
          id: 'archive-handover-finish',
          label: 'Повернутися до вечора історій',
          next: 'gathering',
          grants: ['final_archive_handover_complete'],
        },
      ],
    },
    {
      id: 'ledger-aftercare',
      speaker: 'Нора',
      text: 'Нора складає чашки біля мийки. «То що робимо з журналом? Я б не клала його під Френка. Він чудовий кіт, але жахливий архіваріус». Елеонора знімає зі столу мокру підставку й мовчки підсуває тобі чистий аркуш.',
      textWhen: [
        {
          requires: ['final_ledger_iris_joke_hurt'],
          text: 'Айріс стоїть біля вікна й розмовляє з Анною. Нора ставить біля тебе чашку. «Жарт мав розрядити обстановку. Вийшло погано». Вона киває на журнал. «Із записами ми розберемося. А от із людьми доведеться говорити».',
        },
        {
          requires: ['final_ledger_record_private'],
          text: 'Елеонора прибирає журнал подалі від гостей. Нора тихо питає: «Айріс поки не знає?» Ти киваєш. «Тоді не залишаймо відкритий журнал на столі, де кожен може його прочитати». Френк обнюхує порожню коробку з-під печива.',
        },
      ],
      options: [
        {
          id: 'aftercare-inventory',
          label: 'Записати, що відомо, а що досі лишається загадкою',
          next: 'ledger-aftercare-inventory',
          grants: ['final_ledger_aftercare_inventory'],
        },
        {
          id: 'aftercare-apologize',
          label: 'Спробувати вибачитися перед Айріс за невдалий жарт',
          next: 'ledger-aftercare-apology',
          requires: ['final_ledger_iris_joke_hurt'],
          grants: ['final_ledger_aftercare_apology'],
        },
        {
          id: 'aftercare-cleanup',
          label: 'Відкласти журнал і прибрати порожні чашки',
          next: 'ledger-aftercare-cleanup',
          grants: ['final_ledger_aftercare_cleanup'],
        },
      ],
    },
    {
      id: 'ledger-aftercare-inventory',
      speaker: 'Нора',
      text: 'Ти записуєш три речі: «17 — коробка книгарні після затоплення»; «аркуші сушили окремо»; «автор другого уривка та попередження не встановлені». Нора читає через плече. «Ось це вже схоже на справу. Не на красиву версію, а на те, що можна перевірити».',
      textWhen: [
        {
          requires: ['final_ledger_record_private'],
          text: 'Ти записуєш лише перевірені факти: коробка сімнадцять, затоплення, розрізнені аркуші. Поруч ставиш два знаки питання — біля авторства та попередження. Нора закриває нотатник. «Це залишиться між нами, доки Айріс сама не дізнається про журнал».',
        },
      ],
      options: [
        {
          id: 'aftercare-inventory-back',
          label: 'Покласти нотатник до шухляди',
          next: 'ledger-aftercare-end',
        },
      ],
    },
    {
      id: 'ledger-aftercare-apology',
      speaker: 'Айріс',
      text: '«Я знаю, що це не зі зла». Айріс не відходить від вікна. «Але коли хтось говорить про мамині речі, мені не смішно». Вона дивиться на твою простягнуту чашку. «Дякую за чай. Поговоримо іншим разом».',
      options: [
        {
          id: 'aftercare-apology-back',
          label: 'Не тиснути на Айріс і повернутися до гостей',
          next: 'ledger-aftercare-end',
        },
      ],
    },
    {
      id: 'ledger-aftercare-cleanup',
      speaker: 'Мара',
      text: '«О, нарешті людина, яка бачить цілу гору чашок!» Мара вручає тобі рушник. Френк сідає просто в порожню коробку з-під печива. «Тільки не віддавай йому ще й касу, — сміється вона. — Він і так поводиться як власник».',
      textWhen: [
        {
          requires: ['final_ledger_iris_joke_hurt'],
          text: 'Мара мовчки подає тобі рушник. «Айріс треба трохи часу», — каже вона, не дивлячись у бік вікна. Френк забирається в порожню коробку з-під печива. «А цьому часу не треба. Він уже пробачив усіх, хто давав йому їсти».',
        },
      ],
      options: [
        {
          id: 'aftercare-cleanup-back',
          label: 'Завершити прибирання',
          next: 'ledger-aftercare-end',
        },
      ],
    },
    {
      id: 'ledger-aftercare-end',
      speaker: 'Оповідач',
      text: 'За вікном дощ майже вщух. Нора нарешті знаходить свою закладку під лапою Френка, а Елеонора ставить журнал на суху полицю. У книгарні ще пахне чаєм і папером. На сьогодні цього досить.',
      options: [
        {
          id: 'aftercare-finish',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_ledger_aftercare_complete'],
        },
      ],
    },
    {
      id: 'ledger-resolution',
      speaker: 'Елеонора',
      text: 'Елеонора приносить старий журнал ремонту з шухляди під прилавком. Кутик сторінки злипся від води. «Ось. Коробка сімнадцять. Наша книгарня». Під номером написано: «Розрізнені аркуші. Сушити окремо. Не передавати до друку без згоди авторки». Вона звіряє запис із числом на знахідці. «У журналі цифри мої. А от чи на аркуші позначено саме цю коробку — не пам’ятаю. Не запишіть за мене, що впізнала»',
      options: [
        {
          id: 'ledger-ask-warning',
          label: '«Тоді хто написав попередження на звороті?»',
          next: 'ledger-evidence',
          grants: ['final_ledger_warning_questioned'],
        },
        {
          id: 'ledger-ask-missing',
          label: '«Як аркуш опинився між романами?»',
          next: 'ledger-evidence',
          grants: ['final_ledger_misfiling_questioned'],
        },
        {
          id: 'ledger-ask-iris',
          label: '«Чому ви не розповіли про це Айріс раніше?»',
          next: 'ledger-evidence',
          grants: ['final_ledger_eleanor_accountability'],
        },
      ],
    },
    {
      id: 'ledger-evidence',
      speaker: 'Елеонора',
      text: '«Я складала врятоване після потопу по коробках. Не всі речі повернулися на свої місця. Не пам’ятаю, хто залишив запис на аркуші, але у журналі прохання авторки: нічого не віддавати до друку без її дозволу». Елеонора відсуває чашку. «Мені слід було зберегти список краще».',
      textWhen: [
        {
          requires: ['final_ledger_warning_questioned'],
          text: '«Ці слова на звороті — не мій почерк», — каже Елеонора. «Але в журналі є прохання авторки: не віддавати матеріали до друку без її дозволу. Можливо, йшлося саме про останню сторінку. Можливо, ні. Я не буду вигадувати».',
        },
        {
          requires: ['final_ledger_misfiling_questioned'],
          text: '«Коли книгарню відчинили після потопу, ми поспішали повернути книжки на полиці». Елеонора крутить олівець. «Сторінка могла застрягти між романами тоді. Але я не бачила, як це сталося. Я лише знаю, що коробка сімнадцять була тут, а не в майстерні».',
        },
        {
          requires: ['final_ledger_eleanor_accountability'],
          text: '«Я думала, все, що висохло, повернулося до власників». Елеонора не відводить очей. «Потім минуло сім років. Це не виправдання. Якщо Айріс захоче почути, я розповім їй сама. Але не проси її пробачити мене за твоїм розкладом».',
        },
      ],
      options: [
        {
          id: 'ledger-letter-connection',
          label: '«Це те саме затоплення, через яке зник лист?»',
          next: 'ledger-letter-connection',
          requires: ['saw_envelope'],
          unless: ['final_ledger_letter_connection_heard'],
        },
        {
          id: 'ledger-tell-iris',
          label: '«Айріс має побачити цей запис сьогодні»',
          next: 'ledger-outcome',
          grants: ['final_ledger_iris_told'],
        },
        {
          id: 'ledger-ask-eleanor',
          label: '«Поговоріть з Айріс самі, коли будете готові»',
          next: 'ledger-outcome',
          grants: ['final_ledger_eleanor_to_tell'],
        },
        {
          id: 'ledger-private',
          label: '«Поки залишмо журнал у книгарні»',
          next: 'ledger-outcome',
          grants: ['final_ledger_record_private'],
        },
      ],
    },
    {
      id: 'ledger-letter-connection',
      speaker: 'Елеонора',
      text: '«Те саме затоплення», — каже Елеонора. «Книжку з листом прибрали від води. Розрізнені аркуші сушили окремо — це є в журналі. Чи була серед них саме твоя знахідка, я не знаю». Вона відсуває журнал від чашки. «Дві історії могли перетнутися тут. Але я не бачила, як цей аркуш потрапив у роман»',
      options: [
        {
          id: 'ledger-letter-connection-back',
          label: '«Два різні сліди одного вечора»',
          next: 'ledger-evidence',
          grants: ['final_ledger_letter_connection_heard'],
        },
      ],
    },
    {
      id: 'ledger-iris-confrontation',
      speaker: 'Айріс',
      text: '«Ти ж казала, що підписала кожну коробку», — Айріс дивиться на Елеонору. «І сім років ніхто не перевірив, що в них?» Елеонора стискає обкладинку журналу. «Я боялася побачити, скільки всього переплутала». «Отже, ти боялася, а ми чекали», — відповідає Айріс. З сусіднього столу долинає сміх Мари, і від цього тиша між ними здається ще довшою.',
      options: [
        {
          id: 'ledger-confrontation-listen',
          label: 'Не перебивати їхню розмову',
          next: 'ledger-iris-response',
          grants: ['final_ledger_iris_listened'],
        },
        {
          id: 'ledger-confrontation-demand',
          label: '«Елеоноро, покажіть Айріс усі записи»',
          next: 'ledger-iris-response',
          grants: ['final_ledger_eleanor_pressed'],
        },
        {
          id: 'ledger-confrontation-joke',
          label: '«Може, Френк просто сховав усі кінцівки?»',
          next: 'ledger-iris-response',
          grants: ['final_ledger_iris_joke_hurt'],
        },
      ],
    },
    {
      id: 'ledger-iris-response',
      speaker: 'Оповідач',
      text: 'Елеонора обережно закриває журнал. «Я принесу решту записів завтра. Якщо ти захочеш». Айріс не відповідає відразу. Потім каже: «Спершу я поговорю з мамою».',
      textWhen: [
        {
          requires: ['final_ledger_iris_listened'],
          text: 'Ти залишаєшся біля вікна. «Я принесу решту записів, якщо захочеш», — каже Елеонора. Айріс довго мовчить. «Спершу поговорю з мамою. А потім, можливо, з тобою». Елеонора киває, не намагаючись її зупинити.',
        },
        {
          requires: ['final_ledger_eleanor_pressed'],
          text: 'Елеонора відсуває журнал до Айріс. «Можеш забрати його зараз». Айріс повертає його назад. «Я не просила влаштовувати мені перевірку посеред свята». Вона звертається вже до тебе: «Наступного разу дай мені самій попросити».',
        },
        {
          requires: ['final_ledger_iris_joke_hurt'],
          text: 'Айріс дивиться на тебе так, що жарт застрягає в горлі. «Це не кумедно». Вона бере альбом і відходить до вікна. Елеонора не поспішає за нею. Френк, ні про що не здогадуючись, намагається вкрасти крихту з тарілки Мари.',
        },
      ],
      options: [
        {
          id: 'ledger-iris-response-back',
          label: 'Дати розмові завершитися',
          next: 'ledger-outcome',
          grants: ['final_ledger_confrontation_heard'],
        },
      ],
    },
    {
      id: 'ledger-outcome',
      speaker: 'Оповідач',
      text: 'Айріс повільно читає запис. «Отже, сімнадцять — не дата й не номер коробки палітурника». Вона піднімає очі на Елеонору. «Мені потрібно подумати. І поговорити з мамою, коли їй стане легше. І ні, зараз я не хочу, щоб усі дивилися на мене». Елеонора мовчки киває. Мара відсуває від них стільці, звільняючи трохи місця.',
      textWhen: [
        {
          requires: ['final_ledger_confrontation_heard'],
          text: 'Айріс повертається до свого альбому. Елеонора ставить журнал поруч із касою, де він не заважатиме гостям. Мара питає, чи хтось ще хоче чаю. Френк уже відповів за всіх.',
        },
        {
          requires: ['final_ledger_eleanor_to_tell'],
          text: 'Елеонора обережно закриває журнал. «Я сама поговорю з Айріс. Не посеред свята». Вона дивиться на двері, за якими чути сміх Мари. «Сімнадцять — це номер нашої коробки. Принаймні тепер ми знаємо, де шукати решту».',
        },
        {
          requires: ['final_ledger_record_private'],
          text: 'Елеонора ховає журнал до шухляди. «Я ще маю поговорити з Айріс». Френк тягнеться лапою до ручки, але ти встигаєш зачинити шухляду. Він сідає поруч і ображено чекає.',
        },
      ],
      options: [
        {
          id: 'ledger-iris-confrontation',
          label: 'Почути розмову Айріс та Елеонори наодинці',
          next: 'ledger-iris-confrontation',
          requires: ['final_ledger_iris_told'],
          unless: ['final_ledger_confrontation_heard'],
        },
        {
          id: 'ledger-finish',
          label: 'Повернутися до спільного читання',
          next: 'gathering',
          grants: ['final_ledger_scene_complete'],
        },
      ],
    },
    {
      id: 'chapter-reconstruction',
      speaker: 'Нора',
      text: '«У нас є два уривки, різне чорнило, різні краї паперу й коробка, яку ніхто ще не перевірив». Нора розкладає аркуші на чистому столі. «Який висновок ти готовий записати без слова “можливо”?»',
      options: [
        {
          id: 'reconstruction-same',
          label: '«Це дві версії одного фіналу»',
          next: 'chapter-reconstruction-check',
          grants: ['final_reconstruction_alternative_claim'],
        },
        {
          id: 'reconstruction-order',
          label: '«Це послідовні сцени однієї історії»',
          next: 'chapter-reconstruction-check',
          grants: ['final_reconstruction_sequence_claim'],
        },
        {
          id: 'reconstruction-unknown',
          label: '«Ми ще не знаємо, чи обидва аркуші належать їй»',
          next: 'chapter-reconstruction-check',
          grants: ['final_reconstruction_authorship_open'],
        },
      ],
    },
    {
      id: 'chapter-reconstruction-check',
      speaker: 'Нора',
      text: '«Це гарна версія. Але версія — не доказ». Нора показує на другий аркуш. «Поки не побачимо коробку й не звіримо почерк, ми не можемо чесно поставити ці сторінки поруч як оригінальний фінал».',
      textWhen: [
        {
          requires: ['final_reconstruction_alternative_claim'],
          text: '«Може бути», — каже Нора. «Та різний папір не доводить, що це дві версії. А однакове вікно не доводить, що обидві сцени писала та сама людина».',
        },
        {
          requires: ['final_reconstruction_sequence_claim'],
          text: '«Тоді між ними бракує переходу», — каже Нора. «Ми можемо його уявити. Але не маємо права підкладати вигаданий аркуш до справжніх».',
        },
        {
          requires: ['final_reconstruction_authorship_open'],
          text: '«Саме це й можемо сказати напевно: авторство другого аркуша не встановлено». Нора закриває блокнот. «Мені теж хочеться відповіді. Але не такої, яку ми самі домалювали».',
        },
      ],
      options: [
        {
          id: 'reconstruction-tell-iris',
          label: 'Розповісти Айріс про всі сумніви',
          next: 'chapter-reconstruction-result',
          grants: ['final_reconstruction_disclosed_uncertainty'],
        },
        {
          id: 'reconstruction-keep-note',
          label: 'Залишити припущення в особистих нотатках',
          next: 'chapter-reconstruction-result',
          grants: ['final_reconstruction_notes_private'],
        },
      ],
    },
    {
      id: 'chapter-reconstruction-result',
      speaker: 'Айріс',
      text: '«Дякую, що припущення залишилося припущенням». Айріс дивиться на аркуші. «Завтра я спробую з’ясувати, хто їх писав. А сьогодні хочу, щоб книжка хоча б трохи залишилася книжкою».',
      textWhen: [
        {
          requires: ['final_reconstruction_notes_private'],
          text: 'Айріс помічає, як ти закриваєш нотатник. «Знову розгадуєте щось із Норою?» — усміхається вона. «Залиште хоч одну загадку для наступної зустрічі».',
        },
      ],
      options: [
        {
          id: 'reconstruction-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_chapter_reconstruction_done'],
        },
      ],
    },
    {
      id: 'manuscript-provenance',
      speaker: 'Айріс',
      text: '«У майстерні могла залишитися коробка з чернетками. Що всередині, ми ще не перевіряли». Айріс перевертає аркуші. «Ось мамин підпис. А на другому тільки ініціали. Не хочу називати їх одним рукописом»',
      textWhen: [
        {
          requires: ['final_workshop_permission_requested'],
          text: '«Я написала реставраторці, як ми домовлялися. Відповіді ще немає — вечір тільки почався». Айріс дивиться на аркуші. «Один підписаний мамою, інший — тільки ініціалами. Нам ще є що перевірити».',
        },
        {
          requires: ['final_workshop_search_deferred'],
          text: '«Я вирішила не відкривати коробки сьогодні. Вони можуть зачекати». Айріс торкається краю аркуша. «Один підписаний мамою, інший — лише ініціалами. Не хочу вдавати, ніби знаю більше, ніж знаю».',
        },
      ],
      options: [
        {
          id: 'provenance-return',
          label: '«Віддаймо обидва аркуші тобі»',
          next: 'manuscript-provenance-result',
          grants: ['final_provenance_iris_custody'],
        },
        {
          id: 'provenance-archive',
          label: '«Залишимо копії в книгарні, якщо ти не проти»',
          next: 'manuscript-provenance-result',
          grants: ['final_provenance_consent_archive'],
        },
        {
          id: 'provenance-wait',
          label: '«Не вирішуймо, доки не перевіриш коробку»',
          next: 'manuscript-provenance-result',
          grants: ['final_provenance_wait_for_evidence'],
        },
      ],
    },
    {
      id: 'manuscript-provenance-result',
      speaker: 'Айріс',
      text: '«Гаразд. Але оригінали залишаться в мене, доки не з’ясуємо, кому вони належать». Айріс прибирає аркуші до альбому. «А тепер я хочу послухати, що Нора каже про книжку, яку всі так хвалять».',
      textWhen: [
        {
          requires: ['final_provenance_iris_custody'],
          text: '«Дякую». Айріс обережно вкладає обидва аркуші до альбому. «Я покажу їх реставраторці, але рішення про публікацію — не сьогодні».',
        },
        {
          requires: ['final_provenance_consent_archive'],
          text: '«Копії — можна. Тільки без мого імені на табличці, поки ми не впевнені». Айріс усміхається. «І сховай їх від Френка. Він уже пробував з’їсти одну закладку».',
        },
        {
          requires: ['final_provenance_wait_for_evidence'],
          text: '«Саме так». Айріс повертає фотографію в альбом. «Колись перевіримо, чи взагалі є та коробка. Сьогодні я нарешті хочу просто послухати Нору».',
        },
      ],
      options: [
        {
          id: 'provenance-finish',
          label: 'Повернутися до вечора історій',
          next: 'gathering',
          grants: ['final_manuscript_provenance_decided'],
        },
      ],
    },
    {
      id: 'workshop-evidence',
      speaker: 'Айріс',
      text: '«Я збільшила фотографію. Поруч із сімкою видно ще одну риску. Це може бути одиниця, а може — подряпина на коробці». Айріс кладе поряд сторінку. «Ми шукаємо сімнадцять так старанно, що скоро побачимо його навіть у візерунку на чашці».',
      options: [
        {
          id: 'workshop-evidence-compare',
          label: '«Порівняймо папір, а не цифри»',
          next: 'workshop-evidence-paper',
          grants: ['final_workshop_paper_compared'],
        },
        {
          id: 'workshop-evidence-ask',
          label: '«Можна запитати реставраторку про коробки?»',
          next: 'workshop-evidence-owner',
          grants: ['final_workshop_permission_requested'],
        },
        {
          id: 'workshop-evidence-keep',
          label: '«Не чіпаймо мамині речі сьогодні»',
          next: 'workshop-evidence-rest',
          grants: ['final_workshop_search_deferred'],
        },
      ],
    },
    {
      id: 'workshop-evidence-paper',
      speaker: 'Айріс',
      text: '«Ось цей край обрізаний вручну. А в другому уривку — рівний, машинний». Вона піднімає обидва аркуші до світла. «Це не доводить, хто їх написав. Але, можливо, їх навіть не друкували разом».',
      options: [
        {
          id: 'workshop-evidence-paper-back',
          label: '«Запишімо різницю»',
          next: 'workshop-evidence-end',
        },
      ],
    },
    {
      id: 'workshop-evidence-owner',
      speaker: 'Айріс',
      text: '«Запитати можна. Я сама напишу реставраторці». Айріс дістає телефон. «Не обіцяю, що вона відповість сьогодні». Вона набирає коротке повідомлення й ховає фотографію в альбом.',
      options: [
        {
          id: 'workshop-evidence-owner-back',
          label: '«Домовилися»',
          next: 'workshop-evidence-end',
        },
      ],
    },
    {
      id: 'workshop-evidence-rest',
      speaker: 'Айріс',
      text: '«Дякую». Айріс підсуває тобі тарілку. «Тоді допоможи мені вирішити складніше питання: кому дістанеться остання булочка?»',
      options: [
        {
          id: 'workshop-evidence-rest-back',
          label: '«Френкові точно не можна»',
          next: 'workshop-evidence-end',
        },
      ],
    },
    {
      id: 'workshop-evidence-end',
      speaker: 'Айріс',
      text: '«Завтра я подивлюся на все свіжими очима. А зараз хочу послухати, як Нора сперечається з пані Міллер про детективи».',
      options: [
        {
          id: 'workshop-evidence-finish',
          label: 'Повернутися до вечора історій',
          next: 'gathering',
          grants: ['final_workshop_evidence_reviewed'],
        },
      ],
    },
    {
      id: 'chapter-argument',
      speaker: 'Мара',
      text: '«Я б залишила ту, де вона йде», — каже Мара, повертаючи Айріс сторінку. «Не тому, що йти завжди правильно. Просто вона нарешті сама замовляє сніданок». Айріс пирхає: «Ти обираєш фінал за булочкою?»',
      options: [
        {
          id: 'chapter-argument-mara',
          label: '«Мені теж цікавіший другий уривок»',
          next: 'chapter-argument-response',
          grants: ['final_chapter_mara_supported'],
        },
        {
          id: 'chapter-argument-iris',
          label: '«Повернення теж може бути сміливим»',
          next: 'chapter-argument-response',
          grants: ['final_chapter_iris_supported'],
        },
        {
          id: 'chapter-argument-neither',
          label: '«А може, вони обидві помиляються щодо фіналу?»',
          next: 'chapter-argument-response',
          grants: ['final_chapter_versions_questioned'],
        },
      ],
    },
    {
      id: 'chapter-argument-response',
      speaker: 'Айріс',
      text: '«Я не знаю, який із них справжній», — каже Айріс. Мара вже відламала половину булочки й простягає їй. «Тоді поки не вибирай. Ти ж не на конкурсі». Айріс бере булочку, хоча ще хвилину тому казала, що не голодна.',
      textWhen: [
        {
          requires: ['final_chapter_mara_supported'],
          text: '«О, тепер вас двоє», — каже Айріс. Мара задоволено киває. «Команда сніданку». Айріс сміється й нарешті бере запропоновану булочку.',
        },
        {
          requires: ['final_chapter_iris_supported'],
          text: '«От бачиш», — Айріс піднімає брови. Мара відламує шматок булочки. «Гаразд. Але повертатися треба туди, де тебе справді чекають, а не просто залишили світло».',
        },
        {
          requires: ['final_chapter_versions_questioned'],
          text: '«Може, це взагалі не фінал», — каже Айріс. Мара дивиться на два аркуші. «Тоді ми сперечалися через середину книжки. Чудово». Обидві сміються.',
        },
      ],
      options: [
        {
          id: 'chapter-argument-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_chapter_argument_heard'],
        },
      ],
    },
    {
      id: 'missing-chapter-choice',
      speaker: 'Айріс',
      text: '«Я принесла два уривки. В одному героїня повертається додому й знаходить на столі дві чашки. В іншому вона бачить ті самі чашки, але йде далі. Я завжди думала, що один із них — чернетка». Айріс дивиться на Френка, який спить на стосі книжок. «Тепер не впевнена».',
      options: [
        {
          id: 'missing-chapter-read-home',
          label: '«Прочитай той, де вона повертається»',
          next: 'missing-chapter-home',
          grants: ['final_chapter_home_version_read'],
        },
        {
          id: 'missing-chapter-read-leave',
          label: '«А що в другому уривку?»',
          next: 'missing-chapter-leave',
          grants: ['final_chapter_departure_version_read'],
        },
        {
          id: 'missing-chapter-no-read',
          label: '«Можеш залишити обидва для себе»',
          next: 'missing-chapter-after',
          grants: ['final_chapter_reading_declined'],
        },
      ],
    },
    {
      id: 'missing-chapter-home',
      speaker: 'Айріс',
      text: '«Вона торкнулася холодної чашки. Хтось чекав її до самого ранку, а потім пішов на роботу. Вона зняла пальто й поставила чайник». Айріс складає аркуш. «Мені подобався цей фінал. Але мама закреслила останній рядок».',
      options: [
        {
          id: 'missing-chapter-home-ask',
          label: '«Може, це не фінал, а лише одна з можливостей?»',
          next: 'missing-chapter-after',
          grants: ['final_chapter_multiple_endings_considered'],
        },
      ],
    },
    {
      id: 'missing-chapter-leave',
      speaker: 'Айріс',
      text: '«Вона побачила у вікні світло, але не постукала. За рогом була пекарня, де вже місили тісто. Вона зайшла туди й уперше за багато років замовила сніданок лише для себе». Айріс зітхає. «Цей уривок мама не закреслила. Просто не підписала».',
      options: [
        {
          id: 'missing-chapter-leave-ask',
          label: '«А якщо обидва уривки належать одній історії?»',
          next: 'missing-chapter-after',
          grants: ['final_chapter_sequence_theory'],
        },
      ],
    },
    {
      id: 'missing-chapter-after',
      speaker: 'Айріс',
      text: '«Я не знаю, що мама хотіла надрукувати». Айріс складає аркуші. «Підписаний уривок упізнаю. А другий ще треба перевірити. Мені він подобається — але від цього не стає маминим»',
      options: [
        {
          id: 'missing-chapter-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_missing_chapter_discussed'],
        },
      ],
    },
    {
      id: 'margin-followup',
      speaker: 'Айріс',
      text: 'Айріс дістає стару фотографію: стелаж із коробками, а поруч її мати сміється, тримаючи ножиці. «Знайшла вранці. Біля коробок є сімка. Не сімнадцять». Вона підсуває світлину. «Це ще не та коробка, яку ми шукаємо»',
      textWhen: [
        {
          requires: ['iris_margin_box_theory'],
          text: '«Пам’ятаєш, ми говорили про коробки? Я знайшла фото майстерні: там справді стояли чернетки. Але номер на найближчій коробці — сім, а не сімнадцять». Айріс підсуває фотографію. «Здається, ми надто хотіли побачити відповідь».',
        },
        {
          requires: ['iris_margin_date_theory'],
          text: '«Я подивилася один мамин календар. На сімнадцяте там немає запису, але це не скасовує інших дат». Айріс дістає фото майстерні. «Ось іще зачіпка. Тільки тут видно сімку, а не сімнадцять»',
        },
      ],
      options: [
        {
          id: 'margin-followup-compare',
          label: '«Порівняймо почерк на фото й на аркуші»',
          next: 'margin-followup-result',
          grants: ['final_margin_handwriting_compared'],
        },
        {
          id: 'margin-followup-rest',
          label: '«Залишимо це до завтра. Зараз твоє свято»',
          next: 'margin-followup-result',
          grants: ['final_margin_inquiry_paused'],
        },
      ],
    },
    {
      id: 'margin-followup-result',
      speaker: 'Айріс',
      text: '«Почерк за такою маленькою цифрою не впізнати», — каже Айріс. «Запишімо окремо: число на аркуші, сімка на фото». Вона прибирає світлину в альбом. «Фотографію заберу. Тут мама сміється, а не тільки стоїть біля коробок»',
      options: [
        {
          id: 'margin-followup-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_margin_followup_heard'],
        },
      ],
    },
    {
      id: 'workshop-followup',
      speaker: 'Айріс',
      text: '«У майстерні тепер ремонтують старі книжки. Виявляється, сестра палітурника здавала ключі одному студенту». Айріс крутить у пальцях закладку. «Я не впевнена, що хочу знайомитися з ним посеред свята».',
      textWhen: [
        {
          requires: ['iris_workshop_discreet_inquiry'],
          text: '«Я вранці запитала в сусідній крамниці, хто тепер працює у майстерні. Як ми й домовлялися, про мамині рукописи не говорила». Айріс ховає закладку в альбом. «Приміщення орендує студент, ремонтує старі книжки. Може, колись зайду»',
        },
        {
          requires: ['iris_workshop_left_uninvestigated'],
          text: '«Я все-таки пройшла повз майстерню. На дверях висить оголошення про ремонт книжок. Не заходила». Айріс усміхається. «Може, іншим разом. Сьогодні я прийшла послухати історії».',
        },
      ],
      options: [
        {
          id: 'workshop-visit-later',
          label: '«Якщо захочеш, підемо туди разом після свята»',
          next: 'workshop-result',
          grants: ['final_workshop_visit_offered'],
        },
        {
          id: 'workshop-leave-alone',
          label: '«Тоді сьогодні просто побудь тут»',
          next: 'workshop-result',
          grants: ['final_workshop_visit_deferred'],
        },
      ],
    },
    {
      id: 'workshop-result',
      speaker: 'Айріс',
      text: '«Домовилися». Айріс ставить альбом біля стіни й дивиться на людей, які сперечаються про книжки. «Знаєш, я скучила навіть за цими суперечками».',
      options: [
        {
          id: 'workshop-result-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_workshop_followup_heard'],
        },
      ],
    },
    {
      id: 'quiet-manuscript-followup',
      speaker: 'Айріс',
      text: '«Я ще думаю про той аркуш. Не знаю, чи він мамин. Але хочу сама вирішити, що з ним робити». Френк сідає на її альбом.',
      textWhen: [
        {
          requires: ['iris_quiet_page_stars_compared'],
          text: '«На листівці три зірочки, а на аркуші дві. Я порівняла їх ще раз. Можливо, почерк інший. Не хочу вигадувати відповідь».',
        },
        {
          requires: ['iris_quiet_page_window_theory'],
          text: '«Я перечитала уривок про відчинене вікно. Мама часто писала про очікування. Але це ще не доводить, що сторінка її».',
        },
      ],
      options: [
        {
          id: 'quiet-manuscript-archive',
          label: '«Якщо ти згодна, залишимо аркуш у книгарні до нових відомостей?»',
          next: 'quiet-manuscript-result',
          grants: ['final_quiet_manuscript_archived'],
        },
        {
          id: 'quiet-manuscript-return',
          label: '«Можу віддати аркуш тобі, щоб ти сама вирішила»',
          next: 'quiet-manuscript-result',
          grants: ['final_quiet_manuscript_returned'],
        },
      ],
    },
    {
      id: 'quiet-manuscript-result',
      speaker: 'Айріс',
      text: '«Дякую, що обійшлося без вистави». Вона відсуває альбом від Френка.',
      textWhen: [
        {
          requires: ['final_quiet_manuscript_returned'],
          text: '«Заберу його, дякую». Айріс ховає аркуш між сторінками альбому. «Якщо захочу продовжити пошуки, я прийду».',
        },
        {
          requires: ['final_quiet_manuscript_archived'],
          text: '«Так, я згодна. Покладемо аркуш у конверт і запишемо лише дату знахідки». Айріс бере ручку.',
        },
      ],
      options: [
        {
          id: 'quiet-manuscript-result-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_quiet_manuscript_followup'],
        },
      ],
    },
    {
      id: 'shared-table',
      speaker: 'Анна',
      text: 'Анна кладе на стіл книжку без обкладинки. «Уявляєте, діти придумали їй новий фінал. Один написав про втечу на човні, інша — про лист, який герой так і не надіслав». «Човен кращий», — одразу каже Лео. «Ти навіть не читав», — сміється Мара. Анна перегортає сторінку: «А потім хтось захотів вставити в оповідання справжню сварку двох однокласників. І вони посперечалися вже не про книжку». Пані Міллер підсувається ближче: «А прізвища хоч змінили?» Нора відкладає виделку. «Мені цікавіше, хто взагалі вирішив, що це можна читати вголос». Елеонора гукає з-за каси: «Тільки не починайте без мене!»',
      options: [
        {
          id: 'shared-table-consent',
          label: '«Спершу запитати людину, чи хоче вона цієї розмови»',
          next: 'shared-table-answer',
          grants: ['final_shared_table_consent'],
        },
        {
          id: 'shared-table-accountability',
          label: '«Визнати власну помилку, не розкриваючи чужої таємниці»',
          next: 'shared-table-answer',
          grants: ['final_shared_table_accountability'],
        },
        {
          id: 'shared-table-uncertainty',
          label: '«Іноді чесно сказати, що ми знаємо не все»',
          next: 'shared-table-answer',
          grants: ['final_shared_table_uncertainty'],
        },
      ],
    },
    {
      id: 'shared-table-answer',
      speaker: 'Нора',
      text: 'Нора бере ще одну закладку. «Можна обговорити вигадану сварку. У книжках їх вистачає». Міллер підсувається ближче: «То я маю роман». Мара сміється: «Ми знаємо. Ти носиш його в торбі третій день». Елеонора ставить ще один стілець. «Давайте сюди, поки чай не охолов»',
      textWhen: [
        {
          requires: ['final_shared_table_consent'],
          text: '«Я спитаю тих двох, чи вони хочуть читати своє оповідання перед класом», — каже Анна. «А якщо ні?» — питає Міллер. «Тоді не сьогодні. Візьмемо інше». Мара гортає роман. «Можу позичити оцей. Тут усі сваряться через загублену спадщину. Здається, вигадану»',
        },
        {
          requires: ['final_shared_table_accountability'],
          text: 'Пані Міллер повільно закриває книжку. «Я можу сказати, що помилилася, не називаючи тих, про кого пліткувала». Томас дивиться на неї поверх чашки. «Скажіть це людям, яким розповіли. Не мені замість них». «І скільки їх тепер шукати?» — питає вона, уже без звичного запалу. «Не знаю», — відповідає Томас. Анна тихо підсовує йому печиво. Міллер ховає записку з чиїмись іменами в кишеню й просить Нору допомогти згадати, кому телефонувала вчора.',
        },
        {
          requires: ['final_shared_table_uncertainty'],
          text: '«У мене досі немає афіші старого кінотеатру», — каже Нора. «Зате в Міллер є три різні дати відкриття», — додає Мара. «Дві!» — обурюється Міллер. Анна згадує, що в шкільній комірчині лежить коробка з газетами, але обіцяти знахідку не береться. «Піду гляну в понеділок, якщо комірчину не зайняли декораціями». Елеонора підсуває їм олівець: «Запишіть, бо завтра забудете». Лео перевіряє, чи працює той олівець, і малює на серветці крихітний кінотеатр.',
        },
      ],
      options: [
        {
          id: 'shared-table-return',
          label: 'Повернутися до спільного читання',
          next: 'gathering',
          grants: ['final_shared_table_heard'],
        },
      ],
    },
    {
      id: 'mara-callback',
      speaker: 'Мара',
      text: '«Сьогодні я вперше закрила пекарню вчасно. І знаєш що? Ніхто не помер без останнього круасана». Мара підморгує. «Тільки начальниці не кажи, що мені сподобалося».',
      options: [
        {
          id: 'mara-callback-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_mara_heard'],
        },
      ],
    },
    {
      id: 'eleanor-memory',
      speaker: 'Елеонора',
      text: '«Хтось переставив детективи за кольором обкладинок», — бурчить Елеонора. «У мене вони стоять… стояли за авторами». Вона ловить себе на слові й усміхається. «Покажеш, як тепер шукати? Тільки не кажи, що вбивці в тебе всі зелені»',
      options: [
        {
          id: 'eleanor-memory-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_eleanor_heard'],
        },
      ],
    },
    {
      id: 'leo-memory',
      speaker: 'Лео',
      text: '«Мара принесла карту узбережжя. Я досі не купив квитки». Лео розгортає її просто на столі. «Можеш сміятися, але ми вже посварилися, де краще снідати. До моря ще навіть не доїхали».',
      options: [
        {
          id: 'leo-memory-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_leo_heard'],
        },
      ],
    },
    {
      textWhen: [
        {
          requires: ['final_miller_ledger_rumor_seeded'],
          text: '«Так, я пам’ятаю ту розмову про окуляри», — каже Міллер. «І все одно встигла переказати гостям про фінал, якого не бачила». Вона згортає записку. «Цього разу вже не скажу, що мене не попереджали»',
        },
      ],
      id: 'miller-memory',
      speaker: 'Пані Міллер',
      text: '«Я тепер спершу питаю, чи людина взагалі хоче розмовляти», — каже пані Міллер. «Сусідка сьогодні сказала: ні. Попросила потримати двері, поки внесе картоплю». Вона зітхає. «У книжках бесіди починаються цікавіше»',
      options: [
        {
          id: 'miller-memory-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_miller_heard'],
        },
      ],
    },
    {
      id: 'anna',
      speaker: 'Анна',
      text: '«Учні вигадали назву для нашої полиці: “Історії, які не поспішають”. І попросили залишити місце для книжок, які їм не сподобалися. Кажуть, про них теж цікаво сперечатися».',
      options: [
        {
          id: 'anna-maps',
          label: '«Мапи справді допомогли їм шукати власні дороги»',
          next: 'anna-maps',
          requires: ['anna_chose_maps'],
        },
        {
          id: 'anna-mystery',
          label: '«Детектив навчив їх перевіряти здогади»',
          next: 'anna-mystery',
          requires: ['anna_chose_mystery'],
        },
        {
          id: 'anna-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_anna_club_heard'],
        },
      ],
    },
    {
      id: 'anna-maps',
      speaker: 'Анна',
      text: '«Так! Один учень намалював маршрут до бібліотеки, а поруч підписав: “Тут можна передумати”. Мені здається, він зрозумів книжку краще за мене».',
      options: [
        {
          id: 'maps-back',
          label: 'Посміхнутися й повернутися до гостей',
          next: 'gathering',
          grants: ['final_anna_club_heard'],
        },
      ],
    },
    {
      id: 'anna-mystery',
      speaker: 'Анна',
      text: '«Вони навіть склали правила: не називати людину винною, доки не вислухали її. Пані Міллер запропонувала додати це до правил клубу».',
      options: [
        {
          id: 'mystery-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_anna_club_heard'],
        },
      ],
    },
    {
      id: 'anna-classroom-callback',
      speaker: 'Анна',
      text: '«У класі досі сперечаються про острів. Я вже перестала рахувати, хто за кого. Зате сьогодні вперше почула, як Джуліан сказав Еммі: “Я не згоден, але покажи, де ти це прочитала”». Анна підсовує тобі закладку з намальованим маяком.',
      textWhen: [
        {
          requires: ['anna_classroom_debate_encouraged'],
          text: '«Ми влаштували дебати. Емма говорила про корабель, Джуліан — про маяк. Вони не помирилися в поглядах, зате вперше дослухали один одного до кінця. А тепер просять наступну книжку — ще суперечливішу».',
        },
        {
          requires: ['anna_classroom_alternate_endings'],
          text: '«Емма намалювала втечу з острова, Джуліан — ціле місто навколо маяка. Потім вони помінялися аркушами й почали домальовувати деталі. Ніхто не відмовився від своєї кінцівки. Мені це подобається».',
        },
      ],
      options: [
        {
          id: 'anna-classroom-callback-back',
          label: 'Повернутися до вечора читань',
          next: 'gathering',
          grants: ['final_anna_classroom_heard'],
        },
      ],
    },
    {
      id: 'thomas-book-callback',
      speaker: 'Томас',
      text: '«Я повернув Анні роман. Не сказав, що полюбив його. Сказав, що він мене розсердив». Томас бере зі столу закладку. «Вона відповіла: “Нарешті ми можемо посперечатися не через список справ”».',
      textWhen: [
        {
          requires: ['thomas_book_ambiguity_accepted'],
          text: '«Я перечитав останню сторінку. Човен так і не відплив, а я вже не впевнений, що автор винен мені іншу кінцівку. Анна каже, це найкраща рецензія, яку я міг написати».',
        },
        {
          requires: ['thomas_book_ending_disputed'],
          text: '«Я й досі вважаю, що герой мав відплисти. Анна не погоджується. Учора ми сперечалися цілу вечерю, а потім вона попросила мене вибрати нашу наступну книжку. Небезпечна пропозиція».',
        },
      ],
      options: [
        {
          id: 'thomas-book-callback-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_thomas_book_heard'],
        },
      ],
    },
    {
      id: 'rumor',
      speaker: 'Пані Міллер',
      text: '«Я тоді бачила Томаса біля центру, — каже пані Міллер. — І вже встигла всім розповісти, з ким він нібито зустрічається». Нора мовчки ставить перед нею чашку. Міллер зітхає: «Так, знаю. Я наговорила зайвого».',
      textWhen: [
        {
          requires: ['rumor_challenged'],
          text: 'Пані Міллер помічає тебе й ніяково поправляє окуляри. «Пам’ятаєте, ви сказали мені, що я нічого не довела? Тоді я образилася. Тепер думаю, що ви просто попросили мене відрізнити те, що я бачила, від того, що собі уявила. Я ще маю виправити шкоду, але хоча б не хочу повторювати цю історію». Нора киває: «Почати з цього — вже чесніше, ніж удавати, ніби нічого не сталося».',
        },
      ],
      options: [
        {
          id: 'rumor-respect',
          label: '«Не повторюймо історію — зупинімо її поширення»',
          next: 'rumor-respect',
        },
        {
          id: 'rumor-apology',
          label: '«Визнаймо помилку перед тими, кому ти її переказала»',
          next: 'rumor-apology',
        },
      ],
    },
    {
      id: 'rumor-respect',
      speaker: 'Пані Міллер',
      text: '«Норі я вже сказала, що переплутала свої здогади з фактами». Пані Міллер мнеться біля дверей. «А Томасу ще ні. Він сьогодні тут? Може, хоч не доведеться дзвонити йому додому».',
      options: [
        {
          id: 'rumor-respect-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_respected_privacy'],
        },
      ],
    },
    {
      id: 'rumor-apology',
      speaker: 'Пані Міллер',
      text: '«Я вже сказала двом сусідам, що помилилася. Одна лише знизала плечима, а другий запитав, чому я не перевірила раніше». Пані Міллер кривиться. «Тепер ще Томасу пояснювати. Він має повне право розсердитися».',
      options: [
        {
          id: 'rumor-apology-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_repaired_rumor'],
        },
      ],
    },
    {
      id: 'rumor-player-accountability',
      speaker: 'Оповідач',
      text: 'Анна ставить на стіл коробку із закладками. Томас допомагає їй, але не намагається говорити за неї. Ти підходиш, коли поруч немає інших гостей.',
      textWhen: [
        {
          requires: ['anna_heard_rumor_admission', 'thomas_heard_rumor_apology'],
          text: 'Анна й Томас уже чули твої вибачення окремо. Тепер ти підходиш до них біля столу з дитячими закладками. Ніхто не пропонує почати все з чистого аркуша.',
        },
        {
          requires: ['anna_heard_rumor_admission'],
          text: 'Анна вже знає, що плітка пішла далі й від тебе. Томас мовчки допомагає їй розкладати закладки. Про вашу з Анною розмову він не знає.',
        },
        {
          requires: ['thomas_heard_rumor_apology'],
          text: 'Томас уже почув твоє вибачення. Анна розкладає дитячі закладки й не знає, що саме він почув.',
        },
      ],
      options: [
        {
          id: 'rumor-own-public',
          label: '«Чутка йшла й від мене. Заспокоювати мене не треба»',
          next: 'rumor-player-own-public',
          unless: ['final_player_rumor_owned'],
          grants: ['final_player_rumor_owned'],
        },
        {
          id: 'rumor-ask-boundary',
          label: '«Не хочу знову говорити за вас. Чи варто мені піти?»',
          next: 'rumor-player-boundary',
          grants: ['final_player_rumor_respected_distance'],
        },
        {
          id: 'rumor-player-step-away',
          label: 'Не переривати їхню розмову',
          next: 'gathering',
          grants: ['final_player_rumor_accountability'],
        },
      ],
    },
    {
      id: 'rumor-player-own-public',
      speaker: 'Анна',
      text: '«Я тебе чула. Мені не потрібна нова історія про те, як гарно хтось вибачився». Томас кладе останню закладку на стіл. «І не треба доводити, що ми щасливі, — додає він. — Ми самі розберемося, як нам бути».',
      textWhen: [
        {
          requires: ['anna_heard_rumor_admission', 'thomas_heard_rumor_apology'],
          text: '«Твоє вибачення ми обоє вже чули, — каже Анна. — Але посередник нам не потрібен». Томас киває. «Ми можемо поговорити без свідків. Це все, чого я зараз хочу».',
        },
        {
          requires: ['anna_rumor_pressed'],
          text: '«Що мені потрібно, я вже якось від тебе чула, — каже Анна. — Будь ласка, не роби цього знову». Томас мовчить; його мовчання не означає згоди з жодною версією чутки.',
        },
      ],
      options: [
        {
          id: 'rumor-player-own-return',
          label: 'Відійти й залишити їм право на власну розмову',
          next: 'gathering',
          grants: ['final_player_rumor_accountability'],
        },
      ],
    },
    {
      id: 'rumor-player-boundary',
      speaker: 'Анна',
      text: '«Так, зараз краще дати нам трохи місця». Вона говорить без злості. Томас запитує, чи принести ще чаю; Анна відповідає, що спершу хоче закінчити розкладати книжки. Невелика, звичайна розмова, яка належить тільки їм.',
      options: [
        {
          id: 'rumor-player-boundary-return',
          label: 'Повернутися до інших гостей',
          next: 'gathering',
          grants: ['final_player_rumor_accountability'],
        },
      ],
    },
    {
      id: 'rumor-miller-followup',
      speaker: 'Пані Міллер',
      text: '«Знаєте, що найдурніше? Я ж справді бачила Томаса з жінкою. Тільки от я не знаю ні її імені, ні про що вони говорили. А переповідала так, ніби сиділа між ними». Вона розгортає загорнуту в серветку цукерку. «Хочете? Не купувала їх для спокути. Просто люблю м’ятні».',
      textWhen: [
        {
          requires: ['rumor_amplified', 'rumor_amplification_reconsidered'],
          text: '«Ви тоді самі себе зупинили: сказали, що вже нафантазували зайвого», — згадує пані Міллер. «А я все одно переказала сусідці. Ваші слова забула додати». Вона складає серветку. «Треба й їй сказати, що ми нічого не знали».',
        },
        {
          requires: ['rumor_amplified'],
          text: '«Ми тоді обоє добре попрацювали язиками, правда?» — пані Міллер простягає м’ятну цукерку. «Я бачила Томаса з жінкою. Не знаю, хто вона. А тепер половина міста має власну версію. І не кожен слухатиме, коли я скажу, що помилилася».',
        },
        {
          requires: ['rumor_challenged'],
          text: '«Ви ще тоді сказали, що я нічого не довела. Я злилася, бо думала, що ви називаєте мене брехухою». Міллер відгортає край серветки. «А я ж справді бачила двох людей. Просто не знала, що відбувалося між ними».',
        },
      ],
      options: [
        {
          id: 'rumor-miller-listen',
          label: '«А якщо сусіди знову почнуть переказувати цю історію?»',
          next: 'rumor-miller-answer',
        },
        {
          id: 'rumor-miller-candy',
          label: 'Взяти цукерку й поговорити про книжки',
          next: 'rumor-miller-books',
        },
      ],
    },
    {
      id: 'rumor-miller-answer',
      speaker: 'Пані Міллер',
      text: '«Скажу: я бачила, як вони вийшли з будівлі. Решта — мої здогади». Вона зітхає. «А якщо мене не послухають, то принаймні не підкидатиму їм нових подробиць. До речі, ви вже читали той детектив, де вбивця виявився бібліотекарем? Ні? Тоді я мовчу».',
      options: [
        {
          id: 'rumor-miller-answer-return',
          label: 'Повернутися до вечора читань',
          next: 'gathering',
          grants: ['final_miller_private_followup'],
        },
      ],
    },
    {
      textWhen: [
        {
          requires: ['sold_orchard'],
          text: 'Міллер дістає «Опівнічний сад». «Дочитала. Родина сім років сварилася через ключі, а потім виявилося, що ніхто не перевірив замка. Я навіть поклала закладку. Ні, вам фіналу не розповім»',
        },
        {
          requires: ['sold_witnesses'],
          text: 'Міллер дістає «Ніхто не знає кінцівки». «Тут кожен свідок упевнений, що має рацію. Я сміялася, доки не впізнала себе». Вона постукує по обкладинці. «Гарну книжку ви мені тоді дали. Неприємну місцями»',
        },
      ],
      id: 'rumor-miller-books',
      speaker: 'Пані Міллер',
      text: '«От бачите, книжки простіші. Хоча ні, забираю слова назад». Міллер дістає роман із торби. «У моєму детективі всі впевнені, що мають рацію. Я сміялася, доки не впізнала себе»',
      options: [
        {
          id: 'rumor-miller-books-return',
          label: 'Запропонувати їй місце біля столу',
          next: 'gathering',
          grants: ['final_miller_private_followup'],
        },
      ],
    },
    {
      textWhen: [
        {
          requires: ['iris_exhibition_private_choice'],
          text: 'Айріс тримає одну рамку. «Ось вікно, яке я вирішила показати. Інші залишаються в альбомі». Вона перевіряє підпис. «Міллер уже тричі запитала, чи можна купити. Я ще не відповіла»',
        },
      ],
      id: 'iris',
      speaker: 'Айріс',
      text: 'Айріс показує папку з малюнками. «Міллер уже спитала, чи можна їй один. Навіть не запитала, який». Вона розкладає роботи подалі від чашок. «Ось із цього вікна я б почала. Інші поки потримаю в папці»',
      options: [
        {
          id: 'iris-exhibit',
          label: '«Влаштуймо маленьку виставку»',
          next: 'exhibit',
          requires: ['iris_offered_exhibition'],
        },
        {
          id: 'iris-choice',
          label: '«Може, залишиш кілька малюнків у книгарні?»',
          next: 'gathering',
          grants: ['final_supported_iris'],
        },
      ],
    },
    {
      textWhen: [
        {
          requires: ['iris_exhibition_private_choice'],
          text: 'Айріс вішає одну рамку. «На сьогодні цього досить. Решта ще побуде зі мною». Вона підписує: «Вікна Беллвіка». Елеонора притримує рамку, поки ти шукаєш рівень.',
        },
      ],
      id: 'exhibit',
      speaker: 'Айріс',
      text: 'Айріс сама обирає роботи й місце на стіні. «Назву “Вікна Беллвіка” напишу тут». Вона відступає на крок. «Тільки рівень знайдіть, будь ласка. Минулого разу все висіло криво»',
      options: [
        {
          id: 'exhibit-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_iris_exhibition'],
        },
      ],
    },
    {
      id: 'letter',
      variantSelection: 'authored',
      speaker: 'Оповідач',
      text: 'На прилавку лежить старий конверт. Айріс дивиться на нього, але не бере. Лео біля вікна розмовляє з Марою. «Поклади поки за касу», — тихо просить Айріс.',
      textWhen: [
        {
          requires: [
            'iris_letter_pressured_day4',
            'opened_private_letter',
            'iris_letter_breach_admitted',
          ],
          text: 'На конверті видно порушену печатку. Айріс пам’ятає твоє зізнання. «Я просила більше не порушувати цю тему», — тихо каже вона й відсуває лист від гостей. Лео залишається біля вікна.',
        },
        {
          requires: ['iris_letter_pressured_day4', 'opened_private_letter'],
          text: 'Айріс бачить порушену печатку на конверті, але ще не знає, хто її відкрив. «Я вже просила не повертатися до цього листа», — каже вона й відсуває його від гостей. Лео не втручається.',
        },
        {
          requires: ['iris_letter_pressured_day4'],
          text: 'Айріс залишає конверт біля альбому. «Ми вже говорили про це. Я попросила не повертатися до листа», — нагадує вона. Лео розмовляє з Марою біля вікна й не підходить.',
        },
        {
          requires: ['opened_private_letter', 'iris_letter_breach_admitted'],
          text: 'На конверті видно порушену печатку. Айріс знає, хто його відкрив. Вона переставляє конверт подалі від гостей і коротко каже: «Не зараз». Лео не підходить.',
        },
        {
          requires: ['opened_private_letter'],
          text: 'Печатка на конверті порушена. Айріс помічає зім’ятий край і питає: «Що з ним сталося?» Поруч гості сперечаються про детектив, але її цікавить тільки відповідь.',
        },
        {
          requires: ['leo_letter_pressured_day4'],
          text: 'Лео не підходить до конверта. Учора він попросив не наполягати на передачі чужого листа без згоди Айріс. Вона залишає конверт біля альбому й не пропонує передавати його нікому.',
        },
        {
          requires: ['leo_day_four_chose_honesty', 'mara_day_four_named_own_needs'],
          text: 'Старий конверт лежить на прилавку. Лео й Мара тихо сперечаються, хто забув квитки. Айріс торкається конверта пальцем і просить не передавати його нікому без неї.',
        },
        {
          requires: ['saw_envelope'],
          text: 'Старий лист досі запечатаний. Айріс і Лео стоять біля вікна, але ніхто не поспішає передавати конверт без її згоди. Поруч Мара обирає книжку для наступного читання.',
        },
      ],
      options: [
        {
          id: 'mutual',
          label: '«Айріс, Лео сказав, що готовий поговорити. Якщо ти теж»',
          next: 'mutual',
          requires: ['iris_letter_choice_respected', 'leo_open_to_conversation'],
          unless: [
            'opened_private_letter',
            'iris_letter_pressured_day4',
            'iris_letter_breach_admitted',
            'final_letter_breach_disclosed',
            'leo_letter_pressured_day4',
          ],
        },
        {
          id: 'admit-breach-now',
          label: '«Айріс, це я. Конверт розпечатано без твого дозволу, і це моя провина»',
          next: 'admit-breach-now',
          requires: ['opened_private_letter'],
          unless: ['iris_letter_breach_admitted', 'final_letter_breach_disclosed'],
        },
        {
          id: 'repair-trust',
          label: 'Сказати Айріс, що розповів про лист, і не виправдовуватися',
          next: 'repair-trust',
          requires: ['iris_letter_breach_admitted'],
          unless: ['iris_letter_pressured_day4'],
        },
        { id: 'wait', label: 'Залишити конверт Айріс і не квапити нікого', next: 'wait' },
        {
          suspend: true,
          repeatability: 'repeatable',
          id: 'letter-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
        },
      ],
    },
    {
      id: 'mutual',
      speaker: 'Оповідач',
      text: 'Лео вже тримає куртку. «Можемо вийти у двір». Айріс дивиться на темне скло, потім на тебе. «Не треба у двір. Я сім років уявляла цю розмову без свідків і щоразу в ній програвала. Нехай хтось побуде поруч». Мара мовчки забирає чашки й відводить решту гостей до лампи.',
      options: [
        ...windowTalkOptions,
        {
          id: 'mutual-back',
          label: 'Залишити їх удвох і повернутися до гостей',
          next: 'gathering',
          grants: ['final_mutual_conversation'],
        },
      ],
    },
    {
      id: 'admit-breach-now',
      speaker: 'Айріс',
      text: 'Айріс дивиться на зім’яту печатку. «Треба було сказати раніше. Я не знаю, чи змогла б знову довірити тобі щось особисте». Лео робить крок до них, але вона зупиняє його поглядом. «Це розмова між мною й тобою. Я сама вирішу, що робити далі».',
      options: [
        {
          id: 'admit-breach-now-back',
          label: '«Я не вимагатиму пробачення. Конверт залишиться тобі»',
          next: 'gathering',
          grants: ['final_letter_breach_disclosed', 'final_accepted_consequences'],
        },
      ],
    },
    {
      id: 'repair-trust',
      speaker: 'Айріс',
      text: '«Я почула твої вибачення», — каже Айріс, не дивлячись на тебе. «Але більше не бери мої речі без дозволу. Конверт залиш мені».',
      options: [
        {
          id: 'repair-trust-back',
          label: '«Я розумію. Не вимагатиму відповіді»',
          next: 'gathering',
          grants: ['final_accepted_consequences'],
        },
      ],
    },
    {
      id: 'wait',
      speaker: 'Айріс',
      text: '«Поклади його в шухляду за касою, будь ласка», — просить Айріс. «Я заберу після вечора. Зараз не хочу, щоб Лео побачив мене з ним».',
      options: [
        {
          id: 'wait-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_letter_kept_private'],
        },
      ],
    },
    {
      id: 'leo-reflection-callback',
      speaker: 'Лео',
      text: '«Я перевірив розклад двічі. Потім Мара сказала, що ми все одно йдемо пішки». Лео знизує плечима. «Мабуть, так навіть швидше».',
      textWhen: [
        {
          requires: ['leo_chose_listening'],
          text: '«Я нарешті запитав, що потрібно іншій людині, а не склав за неї план. Відповідь була несподівана: просто послухати». Лео ніяково усміхається.',
        },
        {
          requires: ['leo_accepted_silence'],
          text: '«Учора ми мовчали поруч майже годину. І вперше я не сприйняв це як запізнення, яке треба надолужити». Лео дивиться на вікно.',
        },
      ],
      options: [
        {
          id: 'leo-reflection-back',
          label: 'Повернутися до спільного читання',
          next: 'gathering',
          grants: ['final_leo_reflection_heard'],
        },
      ],
    },
    {
      id: 'iris-reflection-callback',
      speaker: 'Айріс',
      text: '«Я принесла ще три малюнки. Тільки, будь ласка, не ставте їх біля батареї — минулого разу папір скрутився».',
      textWhen: [
        {
          requires: ['iris_chose_open_art'],
          text: '«Я не встигла домалювати дах на останньому малюнку. Пані Міллер вже запитала, чи це новий стиль». Айріс усміхається. «Сказала, що просто закінчилася синя фарба».',
        },
        {
          requires: ['iris_chose_private_art'],
          text: '«Мої малюнки сьогодні тут, а моя біографія — ні. Дивно приємно, коли люди питають про колір, а не про причини від’їзду».',
        },
      ],
      options: [
        {
          id: 'iris-reflection-back',
          label: 'Повернутися до спільного читання',
          next: 'gathering',
          grants: ['final_iris_reflection_heard'],
        },
      ],
    },
    {
      id: 'anna-reflection-callback',
      speaker: 'Анна',
      text: '«Сьогодні книжки для клубу розклали без мене. Виявляється, іншим теж можна довіряти».',
      textWhen: [
        {
          requires: ['anna_will_apologize_to_student'],
          text: '«Я вибачилася перед ученицею. Вона сказала, що їй досі не подобається фінал. І це була наша перша по-справжньому чесна розмова про книжку».',
        },
        {
          requires: ['anna_will_invite_disagreement'],
          text: '«Сьогодні діти посварилися через фінал роману. Половина класу хотіла, щоб героїня залишилася з принцом, решта — щоб поїхала на драконі». Анна сміється. «Я за дракона».',
        },
      ],
      options: [
        {
          id: 'anna-reflection-back',
          label: 'Повернутися до спільного читання',
          next: 'gathering',
          grants: ['final_anna_reflection_heard'],
        },
      ],
    },
    {
      id: 'thomas-reflection-callback',
      speaker: 'Томас',
      text: '«Я запитав, чи потрібна допомога, замість того щоб одразу щось лагодити. Це виявилося складніше».',
      textWhen: [
        {
          requires: ['thomas_will_ask_before_helping'],
          text: '«Я запитав Анну, чого вона хоче. Вона попросила мене просто посидіти поруч. Я вперше нічого не лагодив — і не відчув, що підвів її».',
        },
        {
          requires: ['thomas_admitted_fear_of_rejection'],
          text: '«Я сказав Анні, що іноді боюся стати непотрібним. Вона не пообіцяла, що все буде легко. Але ми нарешті говорили не про зламані речі».',
        },
      ],
      options: [
        {
          id: 'thomas-reflection-back',
          label: 'Повернутися до спільного читання',
          next: 'gathering',
          grants: ['final_thomas_reflection_heard'],
        },
      ],
    },
    {
      id: 'nora-reflection-callback',
      speaker: 'Нора',
      text: '«Якщо знайдете афішу кінотеатру, занесіть до центру. І бажано не о шостій ранку — минулого разу мене розбудили дзвінком».',
      textWhen: [
        {
          requires: ['nora_will_preserve_uncertainty'],
          text: '«У каталозі тепер три різні дати відкриття кінотеатру». Нора хитає головою. «Пані Міллер принесла четверту. Каже, що точно пам’ятає, бо тоді купила нові туфлі».',
        },
        {
          requires: ['nora_will_seek_consent'],
          text: '«Я запитала, чи можна виставити старі записи. Дехто відмовив. І знаєш, після цього архів не став біднішим — він став чеснішим».',
        },
      ],
      options: [
        {
          id: 'nora-reflection-back',
          label: 'Повернутися до спільного читання',
          next: 'gathering',
          grants: ['final_nora_reflection_heard'],
        },
      ],
    },
    {
      id: 'eleanor-reflection-callback',
      speaker: 'Елеонора',
      text: '«Полицю переставили без мене. І знаєш, світ не завалився. Навіть стало затишніше».',
      textWhen: [
        {
          requires: ['eleanor_will_keep_shared_memory'],
          text: '«Ми зробили одну полицю пам’яті. На ній стоять книжки, яких я ніколи не читала. Мені подобається, що вона вже не тільки моя».',
        },
        {
          requires: ['eleanor_will_allow_change'],
          text: '«Я допомогла переставити улюблений куточок. Тепер там сидять люди, які не знали мене молодою. Мабуть, це і є майбутнє книгарні».',
        },
      ],
      options: [
        {
          id: 'eleanor-reflection-back',
          label: 'Повернутися до спільного читання',
          next: 'gathering',
          grants: ['final_eleanor_reflection_heard'],
        },
      ],
    },
    {
      id: 'frank-evening',
      speaker: 'Оповідач',
      text: 'Френк, маленький сірий девон-рекс, сидить на підвіконні й стежить за краплями. Коли Мара ставить поряд тарілку з булочками, він негайно втрачає інтерес до дощу.',
      options: [
        {
          id: 'frank-sit',
          label: 'Сісти поруч і нічого не пояснювати',
          next: 'frank-silence',
        },
        {
          id: 'frank-pet',
          label: 'Почухати Френка за вухом',
          next: 'frank-trust',
        },
      ],
    },
    {
      id: 'frank-silence',
      speaker: 'Оповідач',
      text: 'Френк вмощується ближче й кладе лапу просто на розгорнуту сторінку. За вікном дощ, у кімнаті сперечаються про книжки. Спроба перегорнути сторінку закінчується обуреним нявканням.',
      options: [
        {
          id: 'frank-silence-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_frank_evening_heard', 'bookseller_chose_silence'],
        },
      ],
    },
    {
      id: 'frank-trust',
      speaker: 'Оповідач',
      text: 'Френк мружиться й підставляє голову. Під пальцями тепла коротка шерсть. Мара проходить повз із тацею, кіт на мить повертає вуха до тарілки — і знову тицяється тобі в долоню. Булочки цього разу зачекають.',
      options: [
        {
          id: 'frank-trust-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_frank_evening_heard', 'bookseller_chose_presence'],
        },
      ],
    },
    {
      id: 'bookseller-reflection',
      speaker: 'Оповідач',
      text: 'У старому зошиті для замовлень залишилася чиста сторінка. На попередній — три замовлення, одне закреслене й пляма від кави. Елеонора залишила тобі олівець, хоча мова була про ручку: «Ручки зникають, а олівці хоча б можна знайти під касою». Френк одразу перевіряє її теорію — штовхає олівець лапою до краю. З-за столу чути сміх Анни й голос Мари, яка шукає свою форму для пирога. Ти затримуєш руку над сторінкою. Про що з цього вечора справді варто зробити нотатку?',
      options: [
        {
          id: 'bookseller-truth',
          label: '«А Томас знає, що про нього розповідали?»',
          next: 'bookseller-truth',
        },
        {
          id: 'bookseller-care',
          label: '«Мара вже поговорила з Лео про той квиток?»',
          next: 'bookseller-care',
        },
        {
          id: 'bookseller-change',
          label: '«Елеонора вже бачила нові полиці біля вікна?»',
          next: 'bookseller-change',
        },
      ],
    },
    {
      id: 'bookseller-truth',
      speaker: 'Оповідач',
      text: '«А Томас узагалі знає, що про нього говорили?» — тихо питаєш Анну, коли вона забирає порожні чашки. «Я не перевіряла, скільки людей це чули, — відповідає вона. — І не збираюся переповідати йому кожне слово за спиною». Томас саме сперечається з Лео про книгу, яку обіцяв повернути. Анна дивиться в його бік, але не кличе. «Якщо захочеш поговорити з ним, поговори сам. Тільки не роби з цього оголошення для всього залу». Ти відкладаєш олівець і записуєш буденні справи: повернути Норі каталог, замовити закладки, купити корм Френку. Кіт нявкає саме на останньому пункті.',
      options: [
        {
          id: 'bookseller-truth-back',
          label: 'Закрити зошит',
          next: 'gathering',
          grants: ['final_bookseller_reflection_heard', 'bookseller_values_consent'],
        },
      ],
    },
    {
      id: 'bookseller-care',
      speaker: 'Оповідач',
      text: 'Мара ставить біля каси порожню тарілку. «Лео питав, чи не залишив у тебе квиток. Я сказала: спершу хай знайде власні рукавиці». «Я все чув», — озивається Лео з-за книжкової шафи. «Тоді знайди й тарілку», — відповідає вона. Вони сміються, але про плани на вихідні при гостях більше не говорять. Ти не знаєш, чи вони вже домовилися. У зошиті з’являється нагадування: запитати Мару, чи потрібна допомога з поверненням посуду, а не записувати її на завтрашню зустріч без згоди. Френк лізе до порожньої коробки з-під печива, і Лео відсуває її від краю.',
      options: [
        {
          id: 'bookseller-care-back',
          label: 'Закрити зошит',
          next: 'gathering',
          grants: ['final_bookseller_reflection_heard', 'bookseller_values_agency'],
        },
      ],
    },
    {
      id: 'bookseller-change',
      speaker: 'Оповідач',
      text: 'Елеонора підходить із рулеткою та міряє відстань від нової полиці до вікна. «Три сантиметри. Я ж казала, що стілець не пройде». Анна пробує протиснутися боком і зачіпає торбою стопку журналів. «Добре, п’ять», — бурчить Елеонора й пересуває полицю. Нора пропонує місце для маленького столика з каталогом, а Міллер уже хоче поставити там вазу. «Ніяких ваз біля старих видань», — відрізає Елеонора. Ти записуєш у зошит розміри проходу й залишаєш поруч знак питання: завтра треба ще раз запитати, як усім зручніше. Френк тим часом займає стілець, заради якого й почали перестановку.',
      options: [
        {
          id: 'bookseller-change-back',
          label: 'Закрити зошит',
          next: 'gathering',
          grants: ['final_bookseller_reflection_heard', 'bookseller_values_change'],
        },
      ],
    },
    {
      id: 'day-four-iris-callback',
      speaker: 'Айріс',
      text: '«Я залишила чисту сторінку в альбомі. Не знаю, де намалюю наступне вікно, але більше не соромлюся цього».',
      textWhen: [
        {
          requires: ['iris_day_four_respected_freedom'],
          text: '«Я подала заявку на виставку в іншому місті. Можливо, поїду. І цього разу не називатиму від’їзд втечею».',
        },
        {
          requires: ['iris_day_four_supported_belonging'],
          text: '«Я залишила три малюнки. Один ще заберу додому — там пляма від кави, а я її не помітила». Айріс хитає головою.',
        },
      ],
      options: [
        {
          id: 'day-four-iris-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_day_four_iris_heard'],
        },
      ],
    },
    {
      id: 'day-four-mara-callback',
      speaker: 'Мара',
      text: '«Сьогодні я вперше прийшла не тому, що мене попросили. Просто хотіла бути тут».',
      textWhen: [
        {
          requires: ['mara_day_four_named_own_needs', 'leo_day_four_chose_honesty'],
          text: '«Ми з Лео нарешті поговорили про той квиток. Виявилося, він зберігав його в книжці й забув, де саме». Мара сміється. «Учора ми перевернули половину квартири».',
        },
        {
          requires: ['mara_day_four_chose_own_time'],
          text: '«Завтра пекарня працюватиме без мене. Я взяла вихідний і купила книжку для себе. Можеш уявити?»',
        },
        {
          requires: ['mara_day_four_named_own_needs'],
          text: '«Я сказала Лео, що мені потрібна не обіцянка ідеального майбутнього, а чесна розмова зараз. Він вислухав. Це вже багато».',
        },
      ],
      options: [
        {
          id: 'day-four-mara-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_day_four_mara_heard'],
        },
      ],
    },
    {
      id: 'day-four-leo-callback',
      speaker: 'Лео',
      text: '«Згадав, що в шухляді лежать квитки з трьох різних поїздок. А Мара всього лише шукала місце для чаю». Лео сміється. «Купив коробочку. Для квитків, не для нових пояснень»',
      textWhen: [
        {
          requires: ['leo_day_four_chose_honesty', 'mara_day_four_named_own_needs'],
          text: '«Мара сказала, що в неділю не працює. Я хотів одразу придумати нам маршрут, але вона попросила просто поснідати вдома». Лео всміхається. «Мабуть, зроблю млинці».',
        },
        {
          requires: ['leo_day_four_chose_honesty'],
          text: '«Ми з Марою поговорили. Я сказав, що іноді боюся власних спогадів. Вона не вимагала звіту. Ми просто залишилися поруч».',
        },
        {
          requires: ['leo_day_four_respected_privacy'],
          text: '«Я залишив старий квиток у книжці. Не як таємницю і не як обіцянку повернутися. Просто як частину свого життя».',
        },
      ],
      options: [
        {
          id: 'day-four-leo-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_day_four_leo_heard'],
        },
      ],
    },
    {
      id: 'final-v3-mara',
      speaker: 'Мара',
      text: '«Я відмовилася від ранкового замовлення й нарешті дочитала книжку». Мара сміється. «Щоправда, останній розділ мене так розлютив, що я мало не пішла скаржитися тобі о восьмій ранку».',
      textWhen: [
        {
          requires: ['mara_discussed_forgiveness'],
          text: '«У четвер я не вийшла на додаткову зміну. Сем сам відкрив пекарню й навіть нічого не спалив». Мара сміється. «Я проспала до дев’ятої».',
        },
        {
          requires: ['mara_discussed_change'],
          text: '«У четвер я не відкрила пекарню. Сем надіслав фото першого дека — булочки кривуваті, зате цілі». Мара сміється. «Я відповіла тільки після сніданку».',
        },
      ],
      options: [
        {
          id: 'final-mara-window-ask',
          label: '«А що сталося з твоїми грушевими завитками?»',
          next: 'final-mara-window',
          requires: ['mara_window_plan_discussed'],
          unless: ['final_mara_window_done'],
        },
        {
          id: 'final-v3-mara-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_v3_mara_heard'],
        },
      ],
    },
    ...maraWindowFinalNodes,
    ...leoNightCourseFinalNodes,
    ...saturdayPlansNodes,
    ...windowTalkNodes,
    ...thomasFinaleNodes,
    ...counterEncountersNodes,
    ...frankShopNodes,
    ...readerDebatesNodes,
    ...irisCoverFinalNodes,
    ...irisEvidenceFinalNodes,
    ...eleanorMemoryFinalNodes,
    ...noraMillerCinemaFinalNodes,
    {
      id: 'final-v3-leo',
      speaker: 'Лео',
      text: '«Я три рази переписував повідомлення Марі, а потім просто подзвонив». Лео знизує плечима. «Виявилося, вона хотіла знати, чи я купив хліб».',
      textWhen: [
        {
          requires: ['leo_chose_listening'],
          text: '«Я приніс Марі список ресторанів. Вона сказала, що хоче піцу на виніс». Лео усміхається. «Ми нарешті замовили піцу, а не сперечалися про відгуки».',
        },
        {
          requires: ['leo_accepted_silence'],
          text: '«Ми сиділи на кухні й мовчали хвилин десять. Я вже хотів спитати, чи все гаразд, але Мара сама заговорила про подарунок». Лео всміхається. «Книжку я ще не дочитав».',
        },
      ],
      options: [
        {
          id: 'final-v3-leo-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_v3_leo_heard'],
        },
      ],
    },
    {
      id: 'final-v3-iris',
      speaker: 'Айріс',
      text: '«Я так хвилювалася перед виставкою, що двічі переплутала підписи». Айріс сміється. «Добре, що Анна помітила це до відкриття».',
      textWhen: [
        {
          requires: ['iris_exhibition_artist_controls'],
          text: '«Я вибрала три малюнки. Пані Міллер хотіла знати, чий будинок на другому, але потім десять хвилин розпитувала, як я малюю світло у вікнах». Айріс усміхається.',
        },
        {
          requires: ['iris_exhibition_private_choice'],
          text: '«Я повісила тільки один малюнок. Пані Міллер обійшла його тричі, перш ніж запитати, де я купила рамку». Айріс усміхається.',
        },
        {
          requires: ['iris_chose_open_art'],
          text: '«Один малюнок я не підписала. Пані Міллер вирішила, що там її будинок». Айріс сміється. «Це зовсім інша вулиця, але я не стала її засмучувати».',
        },
        {
          requires: ['iris_chose_private_art'],
          text: '«Я принесла п’ять малюнків, а повісила два. Решту забрала додому — один ще мокрий від фарби». Айріс поправляє рукав.',
        },
      ],
      options: [
        {
          id: 'final-v3-iris-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_v3_iris_heard'],
        },
      ],
    },
    {
      id: 'final-v3-anna',
      speaker: 'Анна',
      text: '«Спочатку обурилися. Потім принесли три різні книжки й почали сперечатися. Я не підсумувала за них. Здається, це був найкращий урок за місяць».',
      textWhen: [
        {
          requires: ['anna_will_apologize_to_student'],
          text: '«Я вибачилася перед ученицею, що поспішила відповісти замість неї. Вона сказала, що теж іноді боїться помилитися».',
        },
        {
          requires: ['anna_will_invite_disagreement'],
          text: '«Я попросила клас не погодитися зі мною. Спочатку всі мовчали, а потім ми ледве встигли до дзвінка».',
        },
      ],
      options: [
        {
          id: 'final-v3-anna-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_v3_anna_heard'],
        },
      ],
    },
    {
      id: 'final-v3-thomas',
      speaker: 'Томас',
      text: '«Я запитав Анну, чи потрібна допомога. Вона сказала: посиди зі мною. Я сидів. Незвично важка робота. Але вперше за довгий час не поспішав її закінчити».',
      textWhen: [
        {
          requires: ['thomas_will_ask_before_helping'],
          text: '«Я запитав Анну, чи потрібна їй допомога. Вона попросила просто побути поруч. Я не шукав іншого завдання».',
        },
        {
          requires: ['thomas_admitted_fear_of_rejection'],
          text: '«Я сказав Анні, що боюся бути зайвим. Вона не обіцяла, що все буде просто. Але ми нарешті говорили про нас».',
        },
      ],
      options: [
        {
          id: 'final-v3-thomas-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_v3_thomas_heard'],
        },
      ],
    },
    {
      id: 'final-v3-nora',
      speaker: 'Нора',
      text: '«У каталозі тепер три дати відкриття кінотеатру. Жодна поки не підтвердилася». Нора поправляє окуляри. «А приватні листи я повернула власниці».',
      textWhen: [
        {
          requires: ['nora_will_preserve_uncertainty'],
          text: '«Я записала всі три дати відкриття кінотеатру. Пані Міллер принесла четверту — каже, тоді купила червоні туфлі». Нора усміхається. «Тепер шукаємо старі фотографії».',
        },
        {
          requires: ['nora_will_seek_consent'],
          text: '«Я подзвонила власниці листів. Вона сказала, що показувати їх не хоче». Нора прибирає теку до сумки. «Зате пообіцяла пошукати стару афішу кінотеатру».',
        },
      ],
      options: [
        {
          id: 'final-v3-nora-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_v3_nora_heard'],
        },
      ],
    },
    {
      id: 'final-v3-eleanor',
      speaker: 'Елеонора',
      text: '«Ні, я досі чіпляюся за край столу, коли проходжу повз». Елеонора сміється. «Але сьогодні там цілу годину читала дівчинка, тож поки залишимо».',
      textWhen: [
        {
          requires: ['eleanor_will_keep_shared_memory'],
          text: '«Поставили нову полицю біля вікна. Уже лежать три книжки й чийсь забутий шарф». Елеонора дивиться на Френка. «Тільки не роби з неї лежанку».',
        },
        {
          requires: ['eleanor_will_allow_change'],
          text: '«Я сама запропонувала пересунути стіл до вікна. Спершу думала, що там буде протяг, а потім принесла лампу». Елеонора усміхається.',
        },
      ],
      options: [
        {
          id: 'final-v3-eleanor-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_v3_eleanor_heard'],
        },
      ],
    },
    {
      id: 'final-couple-conversation',
      speaker: 'Мара',
      text: '«Завтра я хочу виспатися й поснідати сама, — каже Мара. — Без будильника і без твоїх маршрутів». Лео біля вікна складає карту навпіл.',
      options: [
        { id: 'final-couple-ask', label: '«І що ти відповів, Лео?»', next: 'final-couple-leo' },
        { id: 'final-couple-respect', label: 'Залишити їм простір', next: 'final-couple-close' },
      ],
    },
    {
      id: 'final-couple-leo',
      speaker: 'Лео',
      text: '«Я вже хотів спитати, о котрій їй зручно прокинутися». Лео ніяково усміхається. «Але це ж безглуздо, правда? Маро, може, зустрінемося після обіду?»',
      options: [
        { id: 'final-couple-mara', label: 'Послухати Мару', next: 'final-couple-mara' },
        { id: 'final-couple-pause', label: 'Не втручатися далі', next: 'final-couple-close' },
      ],
    },
    {
      id: 'final-couple-mara',
      speaker: 'Мара',
      text: '«Після обіду — добре. Тільки не бронюй нічого до мого дзвінка». Мара підморгує. Лео прибирає телефон у кишеню.',
      options: [
        {
          id: 'final-couple-finish',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_couple_conversation_heard'],
        },
      ],
    },
    {
      id: 'final-couple-close',
      speaker: 'Оповідач',
      text: 'Ти відходиш до полиці з детективами. За спиною Мара сміється: «Ні, Лео, на сніданок нам точно не потрібна таблиця!»',
      options: [
        {
          id: 'final-couple-close-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_couple_conversation_heard'],
        },
      ],
    },
    {
      id: 'final-couple-anna-thomas',
      speaker: 'Анна',
      text: '«Томас обіцяв занести стільці до класу, але запізнився». Анна зітхає. «Діти сиділи на підлозі й удавали, що це пікнік. Вони, здається, були щасливіші за мене».',
      textWhen: [
        {
          requires: ['final_school_chairs_followup_done', 'final_school_chairs_time_agreed'],
          text: '«Ми вже домовилися: поговоримо вдома після вечора», — каже Анна. Томас прибирає телефон у кишеню. «Без робочих дзвінків». Вона показує йому книжку. «А поки допоможи вибрати. Тут теж двоє впертих героїв».',
        },
        {
          requires: ['final_school_chairs_followup_done', 'final_school_chairs_space_kept'],
          text: 'Анна показує Томасові книжку. «Розмову про стільці ми ще не закінчили. Але зараз я хочу почитати». Він киває й відсуває чашку, щоб не залити обкладинку.',
        },
        {
          requires: ['thomas_chairs_owned_mistake', 'thomas_anna_chairs_direct_talk'],
          text: '«Він подзвонив ще раз після роботи», — каже Анна, не відриваючись від книжки. «Цього разу не питав, як усе виправити. Запитав, чи я хочу поговорити». Томас знічується. «Я навіть не знав, що в нас є стільки різних способів посваритися через стільці». Анна пирскає від сміху, але руку йому не простягає.',
        },
        {
          requires: ['thomas_chairs_avoided_conversation', 'thomas_anna_chairs_direct_talk'],
          text: '«Нові стільці досі стоять у коридорі», — каже Анна. «Зате вчора Томас нарешті подзвонив і спитав, чи можна поговорити. Я сказала: після батьківських зборів». Томас киває. «Почекаю. Стільці теж можуть почекати».',
        },
        {
          requires: ['thomas_chairs_owned_mistake'],
          text: 'Анна поправляє стопку книжок. «Томас подзвонив і сказав про стільці. Я досі серджуся: мені довелося самій тягти їх на другий поверх. Але цього разу він не виправдовувався замовленнями. Запитав, що зробити, щоб наступного разу не залишити мене саму».',
        },
        {
          requires: ['thomas_chairs_avoided_conversation'],
          text: 'Анна дивиться на Томаса через край книжки. «Він пропонував купити нові стільці. А я хотіла, щоб він просто попередив, що не прийде. Ми ще не поговорили про це до кінця». Томас не сперечається, але й не знаходить відповіді.',
        },
      ],
      options: [
        { id: 'final-at-listen', label: '«А що сказав Томас?»', next: 'final-couple-thomas' },
        {
          id: 'final-at-leave',
          label: 'Дати їм поговорити наодинці',
          next: 'final-couple-at-close',
        },
      ],
    },
    {
      id: 'final-couple-thomas',
      speaker: 'Томас',
      text: '«Я обіцяв допомогти й не прийшов», — каже Томас. Анна не відриває очей від книжки. «І не попередив». Він киває. «Так. І не попередив».',
      textWhen: [
        {
          requires: ['final_school_chairs_followup_done', 'final_school_chairs_time_agreed'],
          text: '«Після вечора, вдома. Я пам’ятаю», — каже Томас. Анна повертає до нього обкладинку. «Тоді зараз обираємо книжку». Він усміхається. «Це, мабуть, буде довше».',
        },
        {
          requires: ['final_school_chairs_followup_done', 'final_school_chairs_space_kept'],
          text: '«Дякую, що ми змогли самі», — каже Томас. «Ми ще не закінчили». Анна киває й відкриває книжку на першій сторінці.',
        },
        {
          requires: ['thomas_anna_chairs_direct_talk'],
          text: '«Я спитав, коли їй буде зручно поговорити», — каже Томас. «Анна сказала: не тоді, коли ти стоїш у дверях з інструментами». Він показує порожні руки. Анна піднімає брову. «Бачиш? Навіть ти можеш прийти без ящика».',
        },
        {
          requires: ['thomas_anna_chairs_player_kept_distance'],
          text: '«Ми ще не закінчили цю розмову», — каже Томас. «І не треба, щоб хтось вирішував її за нас». Анна киває. «Але книжку ми можемо вибрати разом. На це нам обом вистачить терпіння».',
        },
        {
          requires: ['thomas_chairs_owned_mistake'],
          text: '«Я подзвонив і вибачився, — каже Томас. — Але Анна правильно сказала: їй потрібна була не гарна промова, а попередження до початку читання». Анна перегортає сторінку. «Оце він запам’ятав».',
        },
        {
          requires: ['thomas_chairs_avoided_conversation'],
          text: '«Я пропонував купити стільці», — каже Томас. «Так, я знаю, що це було не те». Анна дивиться на нього. «То скажи мені, коли зрозумієш, що саме я просила». Він не відповідає одразу, і ти не поспішаєш заповнювати мовчанку.',
        },
      ],
      options: [
        { id: 'final-at-more', label: '«І яку книжку ви обрали?»', next: 'final-couple-at-book' },
        {
          id: 'final-at-children',
          label: '«А як минуло читання з дітьми?»',
          next: 'final-couple-at-children',
        },
        { id: 'final-at-done', label: 'Повернутися до гостей', next: 'final-couple-at-close' },
      ],
    },
    {
      id: 'final-couple-at-children',
      speaker: 'Анна',
      text: '«Джуліан оголосив, що стільці псують пригоди, і діти розклали книжки просто на підлозі». Анна сміється. «А потім Емма поскаржилася, що у вигаданих піратів замало домашніх завдань. Я досі думаю, чи це була критика моїх уроків».',
      textWhen: [
        {
          requires: ['final_school_chairs_defended'],
          text: '«Я тоді тобі про стільці, а ти мені — про Томаса. А потрібна була допомога, не пояснення». Анна дістає дитячий малюнок. «Добре, про читання. Джуліан уже пропонує збудувати корабель у шкільній залі».',
        },
        {
          requires: ['final_school_chairs_listened'],
          text: '«Пам’ятаєш, я розповідала про Емму?» Анна розгортає малюнок класу на палубі корабля. «Вона й Томаса намалювала. Дала йому капелюх капітана — за умови, що більше не запізнюватиметься». Він придивляється до малюнка й ховає усмішку.',
        },
        {
          requires: ['final_school_chairs_reading'],
          text: '«Джуліан таки переконав половину класу, що маяк має вибухнути. Емма написала власний фінал, щоб його врятувати». Анна показує два зошити. «Ось. Кожен просив прочитати його першим».',
        },
        {
          requires: ['anna_chairs_player_defended_thomas'],
          text: '«Я тоді тобі про стільці, а ти мені — про Томаса», — каже Анна. «Я не образилася, але не хочу, щоб мене вмовляли не сердитися». Вона показує дитячий малюнок: піратський корабель замість класу. «Ось через кого я сьогодні справді переживаю. Джуліан вимагає поставити корабель у шкільній залі».',
        },
        {
          requires: ['anna_chairs_player_heard_anna'],
          text: '«Пам’ятаєш, я розповідала про Емму?» Анна дістає з торби складений аркуш. «Вона намалювала весь клас на палубі корабля. Навіть Томаса. Йому дала капелюх капітана — за умови, що він не запізниться». Томас ховає усмішку в комір.',
        },
        {
          requires: ['anna_chairs_player_changed_topic'],
          text: '«Джуліан таки переконав половину класу, що маяк у фіналі мусить вибухнути», — каже Анна. «Емма відповіла, що це дешевий прийом, і написала власний фінал. Тепер у мене два рукописи й жодного охочого прибирати після читання».',
        },
      ],
      options: [
        {
          id: 'final-at-children-offer',
          label: '«Можете провести наступне читання в книгарні»',
          next: 'final-couple-at-school-offer',
          grants: ['final_anna_thomas_school_space_offered'],
        },
        {
          id: 'final-at-children-smile',
          label: '«Здається, вони чудово впоралися й без стільців»',
          next: 'final-couple-at-school-offer',
          grants: ['final_anna_thomas_school_story_heard'],
        },
        {
          id: 'final-at-children-book',
          label: '«А яку книжку ви взяли для себе?»',
          next: 'final-couple-at-book',
        },
      ],
    },
    {
      id: 'final-couple-at-school-offer',
      speaker: 'Анна',
      text: '«Дякую, що питаєш саме про це. Я вже звикла: варто згадати дітей — і всі розмови про них». Вона акуратно складає малюнок.',
      textWhen: [
        {
          requires: ['final_anna_thomas_school_space_offered'],
          text: '«У книгарні? Ти уявляєш, скільки в нас дітей?» — Анна сміється. «Але якщо вони пообіцяють не будувати корабель із полиць, я спитаю в батьків». Томас показує на широку лаву біля вікна. «Її я можу перевірити. Тільки якщо мене попросять».',
        },
        {
          requires: ['final_anna_thomas_school_story_heard'],
          text: '«Вони впоралися, — каже Анна. — А я весь час хвилювалася, чи все йде за планом». Томас дістає з кишені маленький паперовий кораблик. «Емма дала мені. Сказала, щоб наступного разу я приїхав вчасно». Анна усміхається й забирає кораблик, щоб він не зім’явся.',
        },
      ],
      options: [
        {
          id: 'final-at-school-return',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_anna_thomas_heard'],
        },
      ],
    },
    {
      id: 'final-couple-at-book',
      speaker: 'Анна',
      text: '«Ту, де герої сперечаються і все одно залишаються друзями. Я не знаю, чи ми погодимося з фіналом». Томас знизує плечима: «Зате прочитаємо разом».',
      textWhen: [
        {
          requires: ['thomas_anna_chairs_direct_talk'],
          text: '«Ту, де люди роками пишуть одне одному листи й постійно не встигають їх надіслати», — каже Анна. Томас морщить лоба. «Невже не можна було просто подзвонити?» Вона засміялася. «Можна. Це ти вже з’ясував».',
        },
        {
          requires: ['thomas_chairs_avoided_conversation'],
          text: '«Детектив про зниклий годинник», — каже Анна. «Я хочу зрозуміти, чому свідки мовчали». Томас показує на обкладинку. «А я хочу зрозуміти, хто полагодив годинник». Анна усміхається. «Ось бачиш? Ми навіть книжку читаємо по-різному».',
        },
      ],
      options: [
        {
          id: 'final-at-book-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_anna_thomas_heard'],
        },
      ],
    },
    {
      id: 'final-couple-at-close',
      speaker: 'Оповідач',
      text: 'Вони залишаються біля полиці, сперечаючись про обкладинку. Цього разу ніхто не поспішає перемогти в суперечці.',
      textWhen: [
        {
          requires: ['thomas_chairs_avoided_conversation'],
          text: 'Ти відходиш до столу. Анна й Томас усе ще стоять по різні боки полиці. Він показує їй детектив, вона — збірку оповідань. Вони поки не погодилися навіть щодо книжки, але ніхто не йде.',
        },
        {
          requires: ['thomas_anna_chairs_direct_talk'],
          text: 'Ти залишаєш їх біля вікна. Анна гортає книжку, Томас тримає її пальцем на потрібній сторінці. Вони сперечаються про фінал, але цього разу обоє слухають відповідь.',
        },
      ],
      options: [
        {
          id: 'final-at-close-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_anna_thomas_heard'],
        },
      ],
    },
    {
      id: 'final-iris-eleanor',
      speaker: 'Елеонора',
      text: '«Раніше тут висіли портрети засновників. Я знала кожне ім’я. Тепер Айріс принесла малюнки вікон, і я не знаю, кому вони належать». Вона трохи відступає, щоб побачити всю стіну.',
      options: [
        {
          id: 'final-ie-ask',
          label: '«Вам бракує старих портретів?»',
          next: 'final-iris-eleanor-answer',
        },
        {
          id: 'final-ie-space',
          label: 'Залишити їх облаштовувати виставку',
          next: 'final-ie-close',
        },
      ],
    },
    {
      id: 'final-iris-eleanor-answer',
      speaker: 'Елеонора',
      text: '«Так. Раніше тут висіла стара карта. Я до неї звикла». Елеонора торкається стіни. «А нові малюнки теж гарні. Треба тільки рівніше повісити крайній».',
      options: [{ id: 'final-ie-iris', label: 'Послухати Айріс', next: 'final-iris-eleanor-iris' }],
    },
    {
      id: 'final-iris-eleanor-iris',
      speaker: 'Айріс',
      text: '«Підпишу назви й роки, — каже Айріс. — Але адресу другого будинку не вказуватиму». Елеонора відходить на крок. «Добре. Тільки рамку трохи лівіше, будь ласка».',
      options: [
        {
          id: 'final-ie-done',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_iris_eleanor_heard'],
        },
      ],
    },
    {
      id: 'final-ie-close',
      speaker: 'Оповідач',
      text: 'Ти відходиш до столу з книжками. Елеонора ще раз поправляє стару фотографію книгарні поруч із малюнками Айріс. Рамка вперто висить криво.',
      options: [
        {
          id: 'final-ie-close-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_iris_eleanor_heard'],
        },
      ],
    },
    ...bookshopTomorrowNodes,
    ...workshopPhotoNodes,
    ...caseClosureNodes,
    ...paperStudyNodes,
    ...paperStudyConsentNodes,
    ...ledgerGapNodes,
    ...readingProgramNodes,
    ...schoolReadingFollowupNodes,
    ...rumorProgramNodes,
    ...afterCaseTeaNodes,
    ...lastCopyNodes,
    {
      id: 'final-town-frank',
      speaker: 'Оповідач',
      text: 'Елеонора дивиться на Френка, який лежить просто на списку замовлень. «Хтось учора грався з ним до ночі. А тепер він вимагає вихідний». Мара підсуває котові подушку. «І премію у вигляді риби».',
      options: [
        {
          id: 'final-town-frank-rest',
          label: 'Залишити Френка спати',
          next: 'final-town-frank-rest-result',
        },
        {
          id: 'final-town-frank-toy',
          label: 'Сховати іграшку до вечора',
          next: 'final-town-frank-toy-result',
        },
        {
          id: 'final-town-frank-joke',
          label: '«Мабуть, він читав усю ніч»',
          next: 'final-town-frank-joke-result',
        },
      ],
    },
    {
      id: 'final-town-frank-rest-result',
      speaker: 'Оповідач',
      text: 'Ти переносиш список замовлень на інший стіл. Френк навіть не розплющує очей. «Розумний працівник», — каже Елеонора. «Знає, коли делегувати».',
      options: [
        {
          id: 'final-town-frank-rest-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_town_frank_done', 'final_frank_rest_respected'],
        },
      ],
    },
    {
      id: 'final-town-frank-toy-result',
      speaker: 'Оповідач',
      text: 'Френк прокидається рівно в ту мить, коли ти ховаєш мотузку. Він дивиться на шухляду, потім на тебе. Елеонора зітхає: «Тепер весь день стежитиме».',
      options: [
        {
          id: 'final-town-frank-toy-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_town_frank_done', 'final_frank_toy_hidden'],
        },
      ],
    },
    {
      id: 'final-town-frank-joke-result',
      speaker: 'Оповідач',
      text: '«Тоді нехай напише відгук», — відповідає Нора. Френк потягується й скидає закладку. «Ось, — каже Мара. — Дві зірки».',
      options: [
        {
          id: 'final-town-frank-joke-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_town_frank_done', 'final_frank_review_joked'],
        },
      ],
    },
    {
      id: 'final-town-leo',
      speaker: 'Оповідач',
      text: 'Мара намагається заховати мокру парасолю за стелаж. Лео каже: «Ми просто гуляли». Анна дивиться на його черевики. «Тоді чому ти знову прийшов у тих самих мокрих?»',
      options: [
        {
          id: 'final-town-leo-tease',
          label: '«То ви знайшли короткий маршрут?»',
          next: 'final-town-leo-tease-result',
        },
        {
          id: 'final-town-leo-privacy',
          label: 'Змінити тему, щоб не бентежити їх',
          next: 'final-town-leo-privacy-result',
        },
        {
          id: 'final-town-leo-invite',
          label: '«Наступного разу заходьте без вигаданої причини»',
          next: 'final-town-leo-invite-result',
        },
      ],
    },
    {
      id: 'final-town-leo-tease-result',
      speaker: 'Оповідач',
      text: '«Знайшли довгий», — відповідає Мара. Лео усміхається: «І зупинилися біля пекарні». — «Вона була зачинена», — додає Мара, але виглядає цілком задоволеною.',
      options: [
        {
          id: 'final-town-leo-tease-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_town_leo_done', 'final_leo_mara_walk_teased'],
        },
      ],
    },
    {
      id: 'final-town-leo-privacy-result',
      speaker: 'Оповідач',
      text: 'Ти питаєш, чи хтось хоче чаю. Мара відразу погоджується, а Лео допомагає дістати чашки. Анна підморгує тобі, але нічого не каже.',
      options: [
        {
          id: 'final-town-leo-privacy-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_town_leo_done', 'final_leo_mara_privacy_kept'],
        },
      ],
    },
    {
      id: 'final-town-leo-invite-result',
      speaker: 'Оповідач',
      text: 'Мара розводить руками: «А ми й не вигадували. Книжка справді була потрібна». Лео киває так серйозно, що Анна не витримує й сміється.',
      options: [
        {
          id: 'final-town-leo-invite-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_town_leo_done', 'final_leo_mara_invited_back'],
        },
      ],
    },
    {
      id: 'final-town-notes',
      speaker: 'Оповідач',
      text: 'У романі без обкладинки з’явилася нова записка: «Фінал того вартий. Але чай усе одно з мене». Нора бере аркуш за край. «Це вже книжкове листування. Можна я теж долучуся?»',
      options: [
        {
          id: 'final-town-notes-reply',
          label: 'Залишити відповідь із часом для чаю',
          next: 'final-town-notes-reply-result',
        },
        {
          id: 'final-town-notes-open',
          label: 'Запросити всіх читачів залишати відповіді',
          next: 'final-town-notes-open-result',
        },
        {
          id: 'final-town-notes-quiet',
          label: 'Залишити листування між двома читачами',
          next: 'final-town-notes-quiet-result',
        },
      ],
    },
    {
      id: 'final-town-notes-reply-result',
      speaker: 'Оповідач',
      text: 'Ти пишеш: «Субота, четверта. Принось книжку». Нора кладе записку назад і обіцяє не читати її першою. Ти їй майже віриш.',
      options: [
        {
          id: 'final-town-notes-reply-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_town_notes_done', 'final_exchange_tea_meeting_planned'],
        },
      ],
    },
    {
      id: 'final-town-notes-open-result',
      speaker: 'Оповідач',
      text: 'Анна пропонує зробити окрему коробку для анонімних книжкових листів. Елеонора погоджується за однієї умови: «Ніяких чужих адрес на дошці».',
      options: [
        {
          id: 'final-town-notes-open-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_town_notes_done', 'final_exchange_reader_letters_started'],
        },
      ],
    },
    {
      id: 'final-town-notes-quiet-result',
      speaker: 'Оповідач',
      text: 'Ти вкладаєш записку назад у роман. Нора знизує плечима. «Гаразд. Не все має бути книжковим клубом». Вона бере іншу книжку й сідає біля вікна.',
      options: [
        {
          id: 'final-town-notes-quiet-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_town_notes_done', 'final_exchange_letters_private'],
        },
      ],
    },
    {
      id: 'final-town-anna',
      speaker: 'Оповідач',
      text: 'Анна бачить напис «Для дракона, який був деревом» і сміється. «Це ж ідеально! Діти вже вирішили, що в другій частині він вирощуватиме яблука». Томас заглядає в коробку. «Я можу зробити сцену».',
      options: [
        {
          id: 'final-town-anna-build',
          label: 'Попросити Томаса допомогти з декораціями',
          next: 'final-town-anna-build-result',
        },
        {
          id: 'final-town-anna-kids',
          label: 'Запропонувати дітям самим розфарбувати коробку',
          next: 'final-town-anna-kids-result',
        },
        {
          id: 'final-town-anna-cat',
          label: '«А Френк може зіграти дракона?»',
          next: 'final-town-anna-cat-result',
        },
      ],
    },
    {
      id: 'final-town-anna-build-result',
      speaker: 'Оповідач',
      text: '«Тільки без справжнього вогню», — попереджає Анна. Томас піднімає руки: «Я планував картон». Мара додає: «А я планувала яблучний пиріг. Усі при справі».',
      options: [
        {
          id: 'final-town-anna-build-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_town_anna_done', 'final_school_stage_team_formed'],
        },
      ],
    },
    {
      id: 'final-town-anna-kids-result',
      speaker: 'Оповідач',
      text: 'Анна погоджується. «Тоді завтра принесу фарби». Томас радить накрити підлогу старими газетами. Френк, почувши шурхіт, уже тягнеться до коробки лапою.',
      options: [
        {
          id: 'final-town-anna-kids-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_town_anna_done', 'final_school_box_painting_planned'],
        },
      ],
    },
    {
      id: 'final-town-anna-cat-result',
      speaker: 'Оповідач',
      text: 'Анна роздивляється кота. «Він зірве виставу». — «Зате квитки розкуплять», — каже Мара. Френк позіхає, явно не погоджуючись на репетиції.',
      options: [
        {
          id: 'final-town-anna-cat-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_town_anna_done', 'final_school_frank_cast_joked'],
        },
      ],
    },
    {
      id: 'final-town-town',
      speaker: 'Оповідач',
      text: 'Міллер з’являється біля столу з блокнотом. «Я принесла список страв». Мара зазирає через плече. «Тут три пироги й жодного салату». — «Бо я не довіряю салатам», — відповідає Міллер.',
      options: [
        {
          id: 'final-town-town-salad',
          label: 'Записатися принести салат',
          next: 'final-town-town-salad-result',
        },
        {
          id: 'final-town-town-dessert',
          label: 'Запропонувати десерт разом із Марою',
          next: 'final-town-town-dessert-result',
        },
        {
          id: 'final-town-town-invite',
          label: 'Запросити тих, хто соромиться приходити',
          next: 'final-town-town-invite-result',
        },
      ],
    },
    {
      id: 'final-town-town-salad-result',
      speaker: 'Оповідач',
      text: 'Міллер робить позначку з таким виглядом, ніби вечерю щойно врятовано. Мара шепоче: «Головне — не кажи їй, що там буде рукола».',
      options: [
        {
          id: 'final-town-town-salad-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_town_town_done', 'final_town_dinner_salad_promised'],
        },
      ],
    },
    {
      id: 'final-town-town-dessert-result',
      speaker: 'Оповідач',
      text: '«Домовилися, — каже Мара. — Але без конкурсу». Міллер уже записує щось у блокнот. «Я й не думала», — відповідає вона надто швидко.',
      options: [
        {
          id: 'final-town-town-dessert-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_town_town_done', 'final_town_dinner_dessert_planned'],
        },
      ],
    },
    {
      id: 'final-town-town-invite-result',
      speaker: 'Оповідач',
      text: 'Анна пропонує залишити на дверях напис: «Можна прийти без страви». Міллер думає секунду, потім киває. «Тільки нехай попередять, скільки буде людей».',
      options: [
        {
          id: 'final-town-town-invite-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_town_town_done', 'final_town_dinner_open_invitation'],
        },
      ],
    },
    {
      id: 'end',
      variantSelection: 'authored',
      speaker: 'Оповідач',
      text: 'Анна дочитує уривок із виданого роману. Пані Міллер уже хоче посперечатися про останнє речення, але Мара показує на годинник: «Наступного разу. У вас буде перше слово». Гості складають стільці. Елеонора зачиняє касу, ти перевіряєш замок на дверях. Френк застрибує на прилавок, зіштовхує на підлогу останню закладку й чекає, поки її піднімуть.',
      textWhen: [
        {
          requires: ['final_letter_breach_disclosed'],
          text: 'Айріс забирає конверт і виходить раніше за інших. Вона почула правду, але не обіцяла пробачення. Лео не йде за нею: це не його рішення. Мара збирає чашки, Анна залишає записку про наступну зустріч, а Френк займає тепле місце біля каси. Завтра книгарня знову відчиниться, навіть якщо деякі розмови ще не завершені.',
        },
        {
          requires: ['final_mutual_witnessed'],
          text: 'Анна дочитує уривок, і ніхто не поспішає вставати. Айріс вкладає лист між сторінками альбому, до ескізів, які ще не закінчила. Лео тримає двері, поки Мара шукає рукавиці в його кишенях. «Зелена, — каже вона вже з порога. — Серйозно?» Елеонора зачиняє касу. Синій відбиток пальця на підвіконні ти вирішуєш не витирати.',
        },
        {
          requires: ['final_mutual_interrupted'],
          text: 'Наприкінці читання Айріс і Лео сидять по різні боки столу. Коли ти підходиш із чаєм, обоє замовкають — ввічливо, але замовкають. Мара гасить свічку. Айріс прощається з Анною, з Елеонорою, з Френком, а тобі киває від дверей.',
        },
        {
          requires: ['final_mutual_conversation'],
          text: 'Наприкінці читання Айріс і Лео сидять по різні боки столу. Вони вже поговорили біля вікна. Ніхто не питає, про що. Мара гасить свічку й допомагає Лео знайти рукавиці у його ж кишені. Айріс прощається з Анною. Елеонора зачиняє касу, а Френк вкладається на аркуш із датою наступної зустрічі.',
        },
        {
          requires: ['final_accepted_consequences'],
          text: 'Айріс іде додому з листом, не обіцяючи пробачення. Ти не намагаєшся наздогнати її з поясненнями. Мара гасить свічку, Елеонора зачиняє касу. Книгарня залишиться відкритою завтра, але деякі стосунки відновлюються довше, ніж за п’ять днів.',
        },
        {
          requires: ['final_letter_kept_private'],
          text: 'Айріс забирає лист, не розгортаючи його при гостях. Лео бачить конверт, але питає тільки, чи не забула вона шарф. «Не забула», — відповідає Айріс і кладе папку під пахву. Мара гасить свічку, Елеонора зачиняє касу, а Анна залишає дату наступної зустрічі. Коли всі розходяться, на столі лишаються дві чужі закладки й недоїдений шматок пирога. Френк обнюхує тарілку; Елеонора встигає прибрати її раніше, ніж він вирішує спробувати.',
        },
        {
          requires: ['bookseller_values_consent', 'bookseller_chose_silence'],
          text: 'Нора біля дверей озирається на твій зошит. «То що запишеш про цей вечір?» Ти показуєш їй час наступного читання. Вона всміхається: «Прийду. Тільки стілець мені залиш». Решта розмов побуде між тими, хто їх почав. Ти закриваєш зошит і навшпиньки проходиш повз Френка на підвіконні.',
        },
        {
          requires: ['bookseller_values_agency', 'bookseller_chose_presence'],
          text: 'Френк торкається лапою твоєї долоні й підставляє голову ще раз. Елеонора вже тримає пальто. «Ми його чекаємо?» Ти киваєш. Вона сідає на край столу: «Добре. Усе одно парасолю десь забула». Ви ще трохи сидите біля каси. Коли Френк нарешті зістрибує, можна складати останній стілець.',
        },
        {
          requires: ['bookseller_values_change'],
          text: 'Елеонора береться за край столу. «На старе місце?» Ти пропонуєш поки залишити його біля вікна. Вона обходить стіл, перевіряє прохід і киває: «Тут зручніше читати. Тільки вазон завтра посуньте». Анна забирає книжки до школи, а ти залишаєш на столі чисту скатертину. Френк одразу перевіряє нове місце.',
        },
        {
          requires: ['final_repaired_rumor', 'final_iris_exhibition'],
          text: 'Пані Міллер першою вибачається за чутки, які розносила: зупиняє біля дверей двох гостей і коротко пояснює, що помилилася. Один киває, другий питає, чому вона не перевірила раніше. Міллер не знаходить швидкої відповіді. Айріс тим часом поправляє табличку біля своїх малюнків: на ній лише назва виставки, без чужих пояснень. Елеонора гасить світло, але залишає лампу над вітриною — завтра Айріс прийде забрати свої рамки.',
        },
        {
          requires: ['final_respected_privacy', 'final_supported_iris'],
          text: 'Айріс забирає малюнки додому. Пані Міллер уже відкриває рота, побачивши, як вона складає аркуші, але натомість питає, чи допомогти з важкою папкою. «Ні, дякую, я впораюся», — відповідає Айріс. Міллер киває й повертається до своєї книжки. Елеонора зачиняє касу, а Анна обіцяє принести наступного тижня коробку дитячих закладок. Френк стрибає на стілець біля дверей і спостерігає, як усі намагаються не наступити йому на хвіст.',
        },
      ],
      afterwordWhen: [
        {
          requires: ['final_case_sealed'],
          unless: ['final_case_deferred'],
          text: 'Наступного ранку Нора кладе в шухляду конверт із перевіреними фактами. На ньому немає імені автора: цифра сімнадцять у журналі є, а зв’язку з рукописом ніхто не довів.',
        },
        {
          requires: ['final_case_deferred'],
          unless: ['final_case_sealed'],
          text: 'Наступного ранку Елеонора залишає порожній конверт у шухляді. Нора приносить нові закладки, але не оголошує нерозгадану історію розкритою.',
        },
        {
          requires: ['final_case_iris_boundaries'],
          unless: ['final_case_iris_declined'],
          text: 'Наступного ранку на столі Нори немає копії записів для гостей. Айріс сама вирішуватиме, чи показувати свій конверт і кому саме.',
        },
        {
          requires: ['final_case_iris_declined'],
          unless: ['final_case_iris_boundaries'],
          text: 'Айріс не захотіла обговорювати підсумок цього вечора. Нора залишає конверт у шухляді й не намагається повернути її до столу; дозволу на публікацію ніхто не давав.',
        },
        {
          requires: ['final_saturday_calendar_offered'],
          text: 'Під касою чекає чистий аркуш із написом «Субота». Жодне ім’я на ньому не з’явилося без згоди — лише Елеонорина примітка купити чай.',
        },
        {
          requires: ['final_saturday_plans_separate'],
          text: 'Календар суботи залишається порожнім. Мара й Лео мають власні плани, а Елеонора не записує їх у розклад книгарні замість них.',
        },
        {
          requires: ['final_nora_miller_notes_compared'],
          text: 'Нора залишає спогади Міллер на окремій картці. Поруч лежить непідписана світлина кінотеатру: дату ще не перевірили, а сімейну листівку Міллер забрала додому.',
        },
        {
          requires: ['final_nora_miller_caption_drafted'],
          text: 'Нора зберігає чернетку підпису до світлини кінотеатру. Рік зйомки ще не встановили, а сама світлина не потрапить на виставку без дозволу.',
        },
        {
          requires: ['final_nora_miller_exhibit_deferred'],
          text: 'Світлини старого кінотеатру залишаються в теці Нори. Міллер забирає свою листівку, і ніхто не друкує афішу з неперевіреною датою.',
        },
      ],
      options: [],
    },
    {
      id: 'final-aftercare-anna',
      speaker: 'Оповідач',
      text: 'Анна розкладає на прилавку три книжки для класу. «У мене лише пів години, — каже вона. — А діти сперечаються про кожну обкладинку довше, ніж читають». Мара підсуває тарілку печива: «Вони вчаться у найкращих».',
      options: [
        {
          id: 'final-aftercare-anna-vote',
          label: 'Запропонувати дітям проголосувати',
          next: 'final-aftercare-anna-vote-result',
        },
        {
          id: 'final-aftercare-anna-read',
          label: 'Запропонувати читати перший розділ уголос',
          next: 'final-aftercare-anna-read-result',
        },
        {
          id: 'final-aftercare-anna-lend',
          label: 'Дозволити взяти книжки додому',
          next: 'final-aftercare-anna-lend-result',
        },
      ],
    },
    {
      id: 'final-aftercare-anna-vote-result',
      speaker: 'Оповідач',
      text: '«Тоді переможе книжка з найбільшим драконом», — каже Анна. «І це не найгірший спосіб вибору». Вона вирішує принести кольорові наліпки для голосування.',
      options: [
        {
          id: 'final-aftercare-anna-vote-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_aftercare_anna_done', 'final_anna_reading_vote'],
        },
      ],
    },
    {
      id: 'final-aftercare-anna-read-result',
      speaker: 'Оповідач',
      text: 'Анна киває: «А потім нехай кожен придумає інший фінал». Нора за сусіднім столом бурчить: «Тільки не кажіть авторам».',
      options: [
        {
          id: 'final-aftercare-anna-read-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_aftercare_anna_done', 'final_anna_reading_aloud'],
        },
      ],
    },
    {
      id: 'final-aftercare-anna-lend-result',
      speaker: 'Оповідач',
      text: 'Анна бере стопку обережно, ніби там спить Френк. «Поверну в п’ятницю». — «Якщо Френк не вимагатиме штрафу», — відповідаєш ти.',
      options: [
        {
          id: 'final-aftercare-anna-lend-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_aftercare_anna_done', 'final_anna_class_loan'],
        },
      ],
    },
    {
      id: 'final-aftercare-leo',
      speaker: 'Оповідач',
      text: 'Лео шукає парасолю, а Мара перекладає булочки в коробку. «Ми після читання разом ідемо», — каже він. Вона сміється: «Я знаю. Залишилося знайти, під чим». Парасоля стоїть за його ж пальтом.',
      options: [
        {
          id: 'final-aftercare-leo-wish',
          label: 'Побажати їм гарної прогулянки',
          next: 'final-aftercare-leo-wish-result',
        },
        {
          id: 'final-aftercare-leo-umbrella',
          label: 'Пожартувати про одну парасолю на двох',
          next: 'final-aftercare-leo-umbrella-result',
        },
        {
          id: 'final-aftercare-leo-space',
          label: 'Не втручатися в їхню розмову',
          next: 'final-aftercare-leo-space-result',
        },
      ],
    },
    {
      id: 'final-aftercare-leo-wish-result',
      speaker: 'Оповідач',
      text: '«Дякую», — каже Мара й бере Лео під руку. «Тільки спочатку дослухаємо Анну». Вони повертаються до столу. Лео ставить парасолю так, щоб бачити її зі стільця. Мара пересуває на неї свою коробку: «Тепер точно не забудеш»',
      options: [
        {
          id: 'final-aftercare-leo-wish-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_aftercare_leo_done', 'final_leo_walk_wished'],
        },
      ],
    },
    {
      id: 'final-aftercare-leo-umbrella-result',
      speaker: 'Оповідач',
      text: '«Вона велика», — заперечує Лео. Мара нахиляє парасолю над собою: «Тепер уже не дуже». Ти смієшся й просиш скласти її до кінця читання. Мара залишає її біля пальт: «Потім перевіримо, хто з нас намокне першим»',
      options: [
        {
          id: 'final-aftercare-leo-umbrella-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_aftercare_leo_done', 'final_leo_umbrella_joke'],
        },
      ],
    },
    {
      id: 'final-aftercare-leo-space-result',
      speaker: 'Оповідач',
      text: 'Ти повертаєшся до каси. Мара й Лео знаходять парасолю, лишають коробку з двома булочками для тебе і сідають дослухати читання. Про маршрут вони ще сперечатимуться дорогою.',
      options: [
        {
          id: 'final-aftercare-leo-space-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_aftercare_leo_done', 'final_leo_couple_space'],
        },
      ],
    },
    {
      id: 'final-aftercare-eleanor',
      speaker: 'Оповідач',
      text: 'Елеонора звіряє блокнот із накладними. «У нас знову замовили більше дитячих книжок, ніж детективів. Нора буде розчарована». Нора не піднімає очей: «Я все чую».',
      options: [
        {
          id: 'final-aftercare-eleanor-sort',
          label: 'Розкласти замовлення за датою',
          next: 'final-aftercare-eleanor-sort-result',
        },
        {
          id: 'final-aftercare-eleanor-call',
          label: 'Запропонувати повідомити покупців',
          next: 'final-aftercare-eleanor-call-result',
        },
        {
          id: 'final-aftercare-eleanor-close',
          label: 'Запропонувати залишити решту на ранок',
          next: 'final-aftercare-eleanor-close-result',
        },
      ],
    },
    {
      id: 'final-aftercare-eleanor-sort-result',
      speaker: 'Оповідач',
      text: 'Ти знаходиш два замовлення, які мали приїхати ще вчора. Елеонора телефонує постачальнику. «Ні, книжки не втекли самі. Я перевірила».',
      options: [
        {
          id: 'final-aftercare-eleanor-sort-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_aftercare_eleanor_done', 'final_eleanor_orders_sorted'],
        },
      ],
    },
    {
      id: 'final-aftercare-eleanor-call-result',
      speaker: 'Оповідач',
      text: 'Елеонора диктує короткі повідомлення. «Тільки не пиши “ваша історія скоро почнеться”», — попереджає вона. «Ми продаємо книжки, а не передбачаємо майбутнє».',
      options: [
        {
          id: 'final-aftercare-eleanor-call-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_aftercare_eleanor_done', 'final_eleanor_customers_notified'],
        },
      ],
    },
    {
      id: 'final-aftercare-eleanor-close-result',
      speaker: 'Оповідач',
      text: 'Елеонора закриває блокнот. «Знаєш, сьогодні я згодна». Вона прибирає олівець і вперше за вечір сідає пити чай, поки він гарячий.',
      options: [
        {
          id: 'final-aftercare-eleanor-close-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_aftercare_eleanor_done', 'final_eleanor_work_paused'],
        },
      ],
    },
    {
      id: 'final-aftercare-miller',
      speaker: 'Оповідач',
      text: 'Міллер дивиться на тебе так, ніби їй щойно запропонували стати мером. «Я? Вести?» Нора тихо каже: «Головне, щоб ми говорили про книжку». Міллер замислюється: «Це складна умова».',
      options: [
        {
          id: 'final-aftercare-miller-rules',
          label: 'Домовитися про правило без пліток',
          next: 'final-aftercare-miller-rules-result',
        },
        {
          id: 'final-aftercare-miller-questions',
          label: 'Попросити підготувати три запитання про роман',
          next: 'final-aftercare-miller-questions-result',
        },
        {
          id: 'final-aftercare-miller-cohost',
          label: 'Запропонувати вести зустріч разом із Норою',
          next: 'final-aftercare-miller-cohost-result',
        },
      ],
    },
    {
      id: 'final-aftercare-miller-rules-result',
      speaker: 'Оповідач',
      text: 'Міллер записує на першому аркуші: «Обговорюємо персонажів, а не сусідів». Потім підкреслює двічі. Нора обережно усміхається: «Можна спробувати».',
      options: [
        {
          id: 'final-aftercare-miller-rules-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_aftercare_miller_done', 'final_miller_club_rules_agreed'],
        },
      ],
    },
    {
      id: 'final-aftercare-miller-questions-result',
      speaker: 'Оповідач',
      text: 'Міллер одразу дістає олівець. «А якщо перше буде про те, чому герой усім бреше?» — «Чудово. Лише не порівнюй його з Томасом», — каже Мара.',
      options: [
        {
          id: 'final-aftercare-miller-questions-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_aftercare_miller_done', 'final_miller_book_questions_ready'],
        },
      ],
    },
    {
      id: 'final-aftercare-miller-cohost-result',
      speaker: 'Оповідач',
      text: 'Нора дивиться на тебе, потім на Міллер. «Лише якщо ми чергуватимемося». Міллер киває: «І якщо ти дозволиш мені оголосити початок».',
      options: [
        {
          id: 'final-aftercare-miller-cohost-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_aftercare_miller_done', 'final_miller_nora_cohosts'],
        },
      ],
    },
    {
      id: 'final-aftercare-iris',
      speaker: 'Оповідач',
      text: 'Айріс тримає невеликий роман про приморське містечко. «Я думала, що сьогодні вже нічого не читатиму», — каже вона. «А тепер хочу дізнатися, чи знайшли того собаку».',
      options: [
        {
          id: 'final-aftercare-iris-no-spoiler',
          label: 'Пообіцяти не розповідати фінал',
          next: 'final-aftercare-iris-no-spoiler-result',
        },
        {
          id: 'final-aftercare-iris-return',
          label: 'Запросити обговорити книжку, коли захочеться',
          next: 'final-aftercare-iris-return-result',
        },
        {
          id: 'final-aftercare-iris-quiet',
          label: 'Побажати спокійного вечора',
          next: 'final-aftercare-iris-quiet-result',
        },
      ],
    },
    {
      id: 'final-aftercare-iris-no-spoiler-result',
      speaker: 'Оповідач',
      text: '«Дякую», — каже Айріс. Нора з сусіднього стільця додає: «Я теж не розповім. Хоча дуже хочеться». Айріс усміхається й ховає книжку в торбу.',
      options: [
        {
          id: 'final-aftercare-iris-no-spoiler-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_aftercare_iris_done', 'final_iris_spoilers_respected'],
        },
      ],
    },
    {
      id: 'final-aftercare-iris-return-result',
      speaker: 'Оповідач',
      text: '«Може, зайду», — відповідає Айріс. «Тільки без обов’язкових зустрічей». Ти киваєш. Вона вкладає покупку до торби й сідає ближче до лампи дослухати Анну.',
      options: [
        {
          id: 'final-aftercare-iris-return-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_aftercare_iris_done', 'final_iris_book_chat_optional'],
        },
      ],
    },
    {
      id: 'final-aftercare-iris-quiet-result',
      speaker: 'Оповідач',
      text: 'Айріс поправляє ремінець торби. «І тобі». Вона махає Френкові, який грається шнурком під стільцем. Кіт не відповідає. Айріс сідає скраю — щоб після останнього уривка вийти, нікого не піднімаючи.',
      options: [
        {
          id: 'final-aftercare-iris-quiet-back',
          label: 'Повернутися до гостей',
          next: 'gathering',
          grants: ['final_aftercare_iris_done', 'final_iris_quiet_departure'],
        },
      ],
    },
  ],
};
