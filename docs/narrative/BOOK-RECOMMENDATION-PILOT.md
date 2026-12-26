# Book recommendation pilot

Status: implemented on `feat/bookshop-pilot-202612`, stacked on PR #47 (`541626a`). Not merged, not released, not playtested by people.

## The question

Can choosing a book be an interesting move in the story, not a quiz with a right answer?

## How it plays

1. **Day 3, Thomas.** He repairs the lamp and asks for "something short, for the van". What he may need shows in how he behaves: a sealed bank envelope under a dragon bookmark, a novel that made him angry, the chairs. The catalog lists only what the bookseller has already noticed (`thomasObservations`); it never draws the conclusion.
2. **The choice.** Five books are accepted. Three others are declined, and each refusal says something about him. Then the player either says why this book or simply wraps it.
3. **Day 4 evening.** Thomas brings the book back. Anna, separately, shows her side of the same event.
4. **Day 5 and epilogue.** One table scene and one closing line depend on the book.

Recommending nothing is a complete route with its own short scene.

| Book                         | What it moves                               | What it costs                                        |
| ---------------------------- | ------------------------------------------- | ---------------------------------------------------- |
| Дім, у якому не гасне світло | Work, pride, the school's wiring            | He misses dinner; Anna eats alone                    |
| Рахунки на холодильнику      | The envelope is opened, together            | If unexplained, he feels ambushed by the player      |
| Черговий на маяку            | He says "не гаразд" on the phone            | He leaves mid-evening; the player carries the chairs |
| Листи до незнайомця          | He writes to Anna on the back of an invoice | An answer that is hard to read                       |
| Мапи незавершених доріг      | A happy evening, reading aloud              | The envelope stays sealed, and both know it          |

Thomas's community-centre visits stay private on every route; a test forbids mentioning them in pilot content.

## Implementation

- Content: `src/content/thomas-book.ts`, `src/content/preparation-evening.ts`; three new books in `src/content/books.ts`.
- Existing systems only: dialogue flags, `customer-orders.ts`, the catalog panel, chapter saves. No scores, money or stock.
- `Fit` gained `open`: the order is not ranked.
- To add another customer: define an order node, receipt flags, observations and a later return scene; `validateOrderDefinition` checks the references.

## Related story changes

- `src/game/ensemble.ts` lists who is in the room for every group scene; `public/phaser-prototype/ensemble.js` draws and moves them. A test requires every speaking character to be present.
- Iris and Leo talk by the window in front of the player (`src/content/window-talk.ts`). Leaving them alone keeps the earlier private ending.
- Counter customers and Frank's evening moved from Day 5 to the new `day4-evening` stage. Saves that reached Day 5 earlier keep them there.
- The finale offers three places in the room instead of one long list (`src/game/gathering-places.ts`). Option ids and saves are unchanged.
- Hubs use short `returnText` lines instead of repeating their opening.
- Pressure on Iris and Leo on Day 2 is remembered on Day 4 and by the window.
- Address: narrator and peers use «ти»; the player says «ви» to пані Міллер and Елеонора; Елеонора says «ти» back, пані Міллер «ви».

## Measured

Simulated random routes through the real story engine, unique story text only, median words:

|                                 | Before |                 After |
| ------------------------------- | -----: | --------------------: |
| Day 5                           |  1,195 |                   892 |
| Day 4 evening                   |      – |                   362 |
| Finale topics available at once |  16–31 |                 14–28 |
| Finale first screen             |  paged | 3 places and "finish" |

These are not reading times and not evidence of enjoyment.

## Check it

`npm run test:browser:book-pilot` plays three routes from Thomas's visit to the epilogue at 1440×900, 390×844 and 844×390, with a mid-evening reload. `QA_VIDEO=1` records them. `tests/book-recommendation-pilot.test.ts` plays three whole seasons, reloading after every answer.

## Screens

| Same evening, another book                                             | Everyone at the finale                               | Iris and Leo                                        |
| ---------------------------------------------------------------------- | ---------------------------------------------------- | --------------------------------------------------- |
| ![Thomas returns the book](pilot-2026-12/evening-kitchen-returned.png) | ![Finale](pilot-2026-12/finale-everyone-present.png) | ![By the window](pilot-2026-12/iris-leo-window.png) |

Phones: [portrait](pilot-2026-12/mobile-lighthouse-finale.png), [landscape](pilot-2026-12/landscape-roads-anna.png).

## Open

- The prose needs an independent Ukrainian editor.
- The bookseller is gender-neutral in narration, replies and epilogues; `tests/player-neutral-address.test.ts` guards it.
- Playtest: [guide](../playtest/GUIDE.md), [questionnaire](../playtest/QUESTIONNAIRE.md), [what comes next](../design/BOOK-SYSTEM-DESIGN.md).
- Main question: after the season, can players say why they chose that book, and what they would try instead?
