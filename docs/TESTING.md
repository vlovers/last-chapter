# Testing

`npm run check` runs Prettier, ESLint, TypeScript, Vitest and the Vite production build.
The narrative suite covers deterministic knowledge, trust, dialogue, five-day scenarios,
book recommendations, endings and save migrations. It must continue to pass when changing
the independent Phaser slice.

`npm run test:narrative` runs the deterministic consequence matrix, graph diagnostics,
existing ten five-day journeys and ending-dimension regressions. The reusable harness
restores production saves after every choice, exercises legacy saves without completion
ledgers, verifies every paginated screen has at most four choices, and distinguishes
bounded exploration from proven dead ends and closed loops. See the
[executed audit, coverage matrix and limits](narrative/FIVE-DAY-CONSEQUENCE-INTEGRITY-20261105.md).

The narrative command also includes the release save-route matrix (80 deterministic
current/legacy routes), seven complete consequence journeys, and rejected-save
preservation tests. See the [combined integration audit and QA matrix](integration/RELEASE-READINESS-20261105.md).
`test:browser:save-recovery` verifies seven scenarios: missing/corrupt/future
chapters, blocked storage, and transient read denial for notes, an active optional
conversation and a completed optional conversation. It also checks the exact
downloaded archive, small-phone controls, retry behavior and retained progress.

`tests/phaser-slice.test.js` tests every Mara branch, state isolation/immutability,
interaction proximity and arrival gates, nonoverlapping hit areas, movement boundaries,
substepped collision and sliding, safe navigation segments, reachable approach points,
manifest/provenance validation, generated frame bounds, failed sprite allocation,
portrait fallback metadata and unsupported audio. Runtime JavaScript is linted and tested;
`npm run typecheck` covers the existing TypeScript code, not the public JS modules.

## Optional browser smoke tests

CI runs quality/security and browser suites in `.github/workflows/ci.yml`.
The former separate Browser QA workflow's polish and stabilization suites remain
in that matrix; its duplicate V5 run and obsolete branch-formatting workflows
have been removed.

`npm run test:browser:ux` checks the production UI at 320×568, 360×780, 375×667,
375×812, 390×844, 430×932, 768×1024, 1440×900 and 844×390. It covers transient
spoken player turns before NPC replies, action labels, rapid Enter/touch guards,
reload without replay, long Ukrainian prose, offscreen Frank navigation, local
cover loading, search/filtering, notebook knowledge boundaries and notes. It can
run against Vite preview by setting `BASE_URL`; screenshots and JSON go to
`QA_OUTPUT`. See [the UX/UI record](qa/ux-ui-production/README.md).

The repository does not add a browser automation library to game dependencies. Install
Playwright in a temporary directory and use installed Google Chrome, or configure another
available Chromium channel. With Vite running:

```sh
npm install --prefix /tmp/last-chapter-browser --no-save --package-lock=false playwright@1.56.0
PLAYWRIGHT_MODULE=/tmp/last-chapter-browser/node_modules/playwright/index.mjs npm run test:browser
```

`BASE_URL` defaults to `http://127.0.0.1:5173`; set it to `http://127.0.0.1:4173` for
`vite preview`. `QA_OUTPUT` selects the artifact directory (default
`/private/tmp/last-chapter-qa` on the development Mac). `BROWSER_CHANNEL` defaults to
`chrome`. Browser installation/system prerequisites may be needed on other machines.

`scripts/qa-phaser.mjs` uses actual keyboard, pointer and semantic UI interactions.
Read-only scene snapshots verify collision, animation/state and audio settings. It checks
four objects, both gift endings, confidentiality response, conversation resume, rapid-key
guard, desktop/tablet layout, reduced motion, silent/portrait fallbacks, initialization
failure and production save isolation. It writes screenshots and a JSON result file.
A passing browser smoke is not a full accessibility audit or an audio listening review.
The runner owns its Chrome server and allows five seconds for graceful shutdown,
then terminates only that fixture if the installed browser stalls during cleanup.

See [V1 QA record](qa/PHASER-VERTICAL-SLICE-V1.md) for the checks actually executed.

## Playtest mode

`npm run playtest` builds the game and opens `/?playtest`: a new game or Thomas's scene,
with its own save slot and a summary to copy. See the [guide](playtest/GUIDE.md).
`npm run test:browser:playtest` checks the tester's path at four sizes and that a
personal save returns unchanged.

## Suite selection

| Area                                              | Command                              |
| ------------------------------------------------- | ------------------------------------ |
| Canonical five-day progression                    | `npm run test:browser:v5`            |
| Save/load, rejected saves and storage denial      | `npm run test:browser:save-recovery` |
| Dialogue, touch, focus and viewport stability     | `npm run test:browser:mobile`        |
| Long text, journal, catalog and keyboard          | `npm run test:browser:ux`            |
| Complete narrative journeys at both mobile widths | `node scripts/qa-narrative-v2.mjs`   |
| Ending combinations and finale navigation         | `node scripts/qa-finale-matrix.mjs`  |
| Staged actions, dialogue pages and time/weather   | `node scripts/qa-living-story.mjs`   |
| Frank actions and saved activity                  | `node scripts/qa-frank-overhaul.mjs` |
| Frame/object budget                               | `npm run test:browser:performance`   |

CI shards all ten narrative journeys across 360/390 widths and core,
investigation and daily groups. To reproduce one shard use
`QA_WIDTH=360 QA_GROUP=core node scripts/qa-narrative-v2.mjs`.
The dedicated Living Story suite is a separate local check; shared behaviors
also have coverage in the CI suites.

Record the tested SHA, command, environment and result. Compare failures with
the unchanged baseline before attributing them to a refactor. Dated reports are
historical evidence; physical-device, editorial and release gates remain in #42.

## Gameplay polish V1

`npm run test:browser:polish` (`QA_DEVICE=desktop|tablet|mobile|compact` for one device, as CI
does) runs the canonical five-day UI at desktop, compact
desktop, tablet and mobile sizes. It verifies optional completion across reload,
Frank's real movement and petting, pause behavior, no document scrolling, canvas
alignment and all 20 story stages. See [the QA record](qa/polish-v1/README.md).
Unit regressions cover nested completion, legacy saves, suspended letter returns,
conditional reopening and ten minutes of collision-checked cat movement.

## Mobile bookshop overhaul

`npm run test:browser:mobile` checks all five requested screen sizes plus phone
landscape, touch and keyboard movement, viewport stability under all overlays,
search, journal privacy, focus restoration, live orientation changes and the
five-day story with three saved catalog purchases.
`node scripts/qa-frank-overhaul.mjs` exercises the cat and reading-chair UI.
`node scripts/qa-bookshop-performance.mjs` samples scene FPS and object counts at
normal speed and 4× CPU throttling. These runners use the same optional Playwright
setup and environment variables as the browser smoke tests. See the
[implementation, screenshots and limitations](qa/mobile-overhaul/README.md).

## Stabilization and integration readiness

`npm run test:browser:stabilization` covers first-use guidance, all fifteen real
customer/book pairs, reload and receipt idempotence, actual journal provenance,
120 overlay cycles with listener/object counts, long-text scrolling, rotation,
reduced motion and a larger compatible save. Cat waits observe simulated time
with a separate wall watchdog; cleanup tests prove assertions retain a failing
exit code even when the browser transport never closes.

See the [executed test/UX report](qa/stabilization/README.md) and
[narrative integration plan](integration/NARRATIVE-READINESS.md). Future content
proposals are not counted as implemented scenes.

## Consolidated release candidate

`npm run test:browser:consolidation` exercises Oliver's Day 1/Day 2/Day 3 availability, all completion/decline semantics, same-page dismissal/resume, save reload, keyboard focus trapping and 320/360/390/430/tablet/desktop/956px landscape layouts. Set `QA_ENGINE=firefox` or `QA_ENGINE=webkit` to use those installed Playwright engines; the default is Chromium. This is automated engine testing, not physical Safari/iPhone acceptance or a full accessibility audit.

The existing CI workflow runs the three engine cases alongside the full regression matrix. The `ux-ui` entry also runs `qa-living-story.mjs`; its separate `living-story/` output folder preserves both suites' artifacts. No CI workflow or governance enforcement was added.
