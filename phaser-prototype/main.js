import Phaser from 'phaser';
import './style.css';
import { FiveDayStory } from '../src/phaser/five-day-story';
import { mountStoryPanels } from '../src/phaser/story-panels';
import { isPlaytest, mountPlaytest, selectSaveSlot } from '../src/phaser/playtest';

// Only the canonical route uses the shared five-day narrative.
if (location.pathname === '/') {
  // Choose the save slot before the story reads it.
  const playtest = isPlaytest(location.search);
  const slotReady = selectSaveSlot(() => localStorage, playtest);
  const story = new FiveDayStory();
  window.__lastChapterStory = story;
  const disposePanels = mountStoryPanels(story);
  const disposePlaytest = playtest && slotReady ? mountPlaytest(story) : () => {};
  if (import.meta.hot)
    import.meta.hot.dispose(() => {
      disposePlaytest();
      disposePanels();
    });
}

// Bundle the engine locally; keep the isolated public modules free of production state.
window.Phaser = Phaser;
const entry = document.createElement('script');
entry.type = 'module';
entry.src = '/phaser-prototype/scene.js';
entry.addEventListener('error', (error) => {
  console.error('Bookshop initialization failed', error);
  document.querySelector('#loading').hidden = false;
  document.querySelector('#loading-message').textContent =
    'Не вдалося відчинити книгарню. Оновіть сторінку, будь ласка.';
  document.querySelector('#enter').hidden = true;
});
document.head.append(entry);
