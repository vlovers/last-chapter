import { thomasBookFlag, thomasBooks, thomasObservations } from '../content/thomas-book';
import { books } from '../content/books';
import { thomasVisitStart } from '../game/playtest-start';
import { encodeSave, SAVE_KEY } from '../game/save';
import type { FiveDayStory } from './five-day-story';

/**
 * Playtest mode, opened with `/?playtest`. It keeps its own save slot, so a
 * tester's real game is untouched, and a short local log for the interview.
 * Nothing is sent anywhere.
 */
const PREFIX = 'last-chapter:';
const OWN = PREFIX + 'playtest:';
const PERSONAL = OWN + 'personal:v1';
const SESSION = OWN + 'session:v1';
const ACTIVE = OWN + 'active:v1';
export const PLAYTEST_LOG = OWN + 'log:v1';

export type PlaytestStart = 'new' | 'thomas';
interface PlaytestLog {
  start: PlaytestStart;
  activeMs: number;
  steps: { ms: number; stage: string; choice: string }[];
}

export const isPlaytest = (search: string) => new URLSearchParams(search).has('playtest');

const gameKeys = (storage: Storage) =>
  Array.from({ length: storage.length }, (_, i) => storage.key(i)!).filter(
    (key) => key.startsWith(PREFIX) && !key.startsWith(OWN),
  );

/**
 * Swap the personal game and the playtest game. The outgoing slot is written
 * and read back before anything is removed, so a full or blocked storage
 * leaves the current game exactly where it was.
 */
export function selectSaveSlot(open: Storage | (() => Storage), playtest: boolean): boolean {
  try {
    // Reading `localStorage` can itself throw when a browser blocks site data.
    const storage = typeof open === 'function' ? open() : open;
    if ((storage.getItem(ACTIVE) === '1') === playtest) return true;
    const outgoing = playtest ? PERSONAL : SESSION;
    const incoming = playtest ? SESSION : PERSONAL;
    const keys = gameKeys(storage);
    const packed = JSON.stringify(
      Object.fromEntries(keys.map((key) => [key, storage.getItem(key) ?? ''])),
    );
    storage.setItem(outgoing, packed);
    if (storage.getItem(outgoing) !== packed) return false;
    const restored: unknown = JSON.parse(storage.getItem(incoming) ?? '{}');
    storage.setItem(ACTIVE, playtest ? '1' : '0');
    for (const key of keys) storage.removeItem(key);
    for (const [key, value] of Object.entries(restored as Record<string, unknown>))
      if (key.startsWith(PREFIX) && !key.startsWith(OWN) && typeof value === 'string')
        storage.setItem(key, value);
    storage.removeItem(incoming);
    return true;
  } catch {
    return false;
  }
}

const readLog = (): PlaytestLog | null => {
  try {
    const log = JSON.parse(localStorage.getItem(PLAYTEST_LOG) ?? 'null') as PlaytestLog | null;
    return log && Array.isArray(log.steps) && Number.isFinite(log.activeMs) ? log : null;
  } catch {
    return null;
  }
};
const writeLog = (log: PlaytestLog) => {
  try {
    localStorage.setItem(PLAYTEST_LOG, JSON.stringify(log));
  } catch {
    /* The game itself reports a blocked storage. */
  }
};

/** Replace the playtest slot with a fresh start. The page reloads into it. */
export function beginPlaytest(start: PlaytestStart, storage: Storage = localStorage) {
  const save = start === 'thomas' ? encodeSave(thomasVisitStart()) : null;
  for (const key of gameKeys(storage)) storage.removeItem(key);
  if (save) storage.setItem(SAVE_KEY, save);
  storage.setItem(PLAYTEST_LOG, JSON.stringify({ start, activeMs: 0, steps: [] }));
}

const minutes = (ms: number) => `${Math.max(1, Math.round(ms / 60000))} хв`;

/** What the interviewer needs, in words a tester can check before sharing. */
export function playtestSummary(log: PlaytestLog, flags: readonly string[], place: string): string {
  const book = thomasBooks.find((id) => flags.includes(thomasBookFlag(id)));
  const opened = log.steps.find((step) => step.choice === 'thomas-order');
  const given = log.steps.find((step) => step.choice.startsWith('thomas-give-'));
  // Only what was on the list when the book was handed over.
  const before = log.steps.slice(0, given ? log.steps.indexOf(given) : undefined);
  const seen = thomasObservations.filter((item) => flags.includes(item.flag)).length;
  return [
    'Last Chapter · плейтест, пілот із книжками',
    `Початок: ${log.start === 'thomas' ? 'сцена Томаса' : 'нова гра'}`,
    `Час у грі: ${minutes(log.activeMs)}`,
    `Відповідей: ${log.steps.length}`,
    `Де зараз: ${place}`,
    `Книжка для Томаса: ${book ? `«${books.find((item) => item.id === book)!.title}»` : 'не обрано'}`,
    ...(book
      ? [
          `Чому саме ця: ${flags.includes('thomas_book_reason_told') ? 'сказано Томасові' : 'без пояснень'}`,
          ...(opened && given
            ? [`Від прохання до вибору: ${Math.round((given.ms - opened.ms) / 1000)} с`]
            : []),
          `Відповідей Томасові до вибору: ${before.filter((step) => step.stage === 'thomas').length}`,
        ]
      : []),
    `Спостережень про Томаса: ${seen} з ${thomasObservations.length}`,
  ].join('\n');
}

const el = <K extends keyof HTMLElementTagNameMap>(tag: K, text = '', className = '') => {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
};
const button = (label: string, action: () => void) => {
  const node = el('button', label);
  node.type = 'button';
  node.addEventListener('click', action);
  return node;
};

const recap = [
  'Книгарня в Беллвіку тепер твоя. Її передала Елеонора; кіт Френк додається.',
  'Пані Міллер бачила електрика Томаса з якоюсь жінкою й уже має теорію. Доказів немає.',
  'Анна, його дружина, вчителька. Їй бракує книжок для класу й, здається, сну.',
  'Сьогодні третій день. Над прилавком блимає лампа, і Томас прийшов її полагодити.',
];

/** Adds the start screen, the log and the summary. Returns a disposer. */
export function mountPlaytest(story: FiveDayStory): () => void {
  const welcome = document.querySelector<HTMLElement>('.welcome');
  const masthead = document.querySelector<HTMLElement>('.masthead');
  if (!welcome || !masthead) return () => {};
  const log = readLog();
  document.body.classList.toggle('playtest-choose', !log);
  const start = (mode: PlaytestStart) => {
    beginPlaytest(mode);
    location.reload();
  };
  const panel = el('div', '', 'playtest-start');
  if (!log) {
    panel.append(
      el('p', 'Плейтест. Твоя звичайна гра збережена окремо й не зміниться.'),
      button('Одразу до сцени з Томасом', () => start('thomas')),
      button('Нова гра з першого дня', () => start('new')),
    );
  } else {
    if (log.start === 'thomas' && !log.steps.length) {
      const list = el('ul');
      for (const line of recap) list.append(el('li', line));
      panel.append(el('strong', 'Що було раніше'), list);
    }
    const again = button('Почати плейтест заново', () => {
      document.body.classList.add('playtest-choose');
      panel.replaceChildren(
        el('p', 'Поточний плейтест буде стерто.'),
        button('Одразу до сцени з Томасом', () => start('thomas')),
        button('Нова гра з першого дня', () => start('new')),
      );
    });
    again.className = 'playtest-again';
    panel.append(again);
  }
  // The recap is read before the door opens, so it stands above the button.
  welcome.insertBefore(panel, log?.steps.length === 0 ? welcome.querySelector('#enter') : null);
  if (!log) return () => panel.remove();

  // Time counts only while the game is visible.
  let since = document.hidden ? null : performance.now();
  const tick = () => {
    const now = performance.now();
    if (since !== null) log.activeMs += now - since;
    since = document.hidden ? null : now;
  };
  const save = () => {
    tick();
    writeLog(log);
  };
  const choose = story.choose.bind(story);
  story.choose = (id: string) => {
    const stage = story.stage;
    const result = choose(id);
    tick();
    if (!id.startsWith('__more') && !id.startsWith('__place') && log.steps.length < 2000)
      log.steps.push({ ms: Math.round(log.activeMs), stage, choice: id });
    writeLog(log);
    return result;
  };
  document.addEventListener('visibilitychange', save);

  const dialog = el('dialog', '', 'playtest-summary');
  dialog.setAttribute('aria-labelledby', 'playtest-title');
  const title = el('h2', 'Підсумок плейтесту');
  title.id = 'playtest-title';
  const output = el('textarea');
  output.readOnly = true;
  output.rows = 11;
  output.setAttribute('aria-label', 'Підсумок для анкети');
  const status = el('p', 'Скопіюй це в анкету. Гра нічого не надсилає сама.');
  status.setAttribute('role', 'status');
  dialog.append(
    title,
    status,
    output,
    button('Скопіювати', () => {
      output.select();
      void navigator.clipboard?.writeText(output.value).then(
        () => (status.textContent = 'Скопійовано.'),
        () => (status.textContent = 'Не вдалося скопіювати. Текст виділено: скопіюй його вручну.'),
      );
    }),
    button('Повернутися до гри', () => dialog.close()),
  );
  document.body.append(dialog);
  const open = button('Підсумок плейтесту', () => {
    save();
    output.value = playtestSummary(
      log,
      story.flags,
      story.stage === 'season-complete'
        ? 'історію завершено'
        : `день ${story.day}, ${story.visitor}`,
    );
    dialog.showModal();
  });
  open.className = 'playtest-open';
  document.body.classList.add('playtest-running');
  masthead.append(open);
  return () => {
    document.removeEventListener('visibilitychange', save);
    story.choose = choose;
    dialog.remove();
    open.remove();
    panel.remove();
  };
}
