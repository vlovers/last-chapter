import { describe, expect, it } from 'vitest';
import { stageStory } from '../src/game/chapter';
import { actorForSpeaker, ensembleFocus, ensembleFor } from '../src/game/ensemble';
import { canStand, distance, findPath } from '../public/phaser-prototype/world.js';

const groups = ['book-club', 'quiet-evening', 'day4-evening', 'day5-reading'];
const scenes = groups.flatMap((stage) =>
  stageStory(stage).nodes.map((node) => ({ stage, node, scene: ensembleFor(stage, node.id) })),
);

describe('group scenes show the people they describe', () => {
  it('puts every speaking character in the room', () => {
    const missing = scenes.flatMap(({ stage, node, scene }) => {
      const id = actorForSpeaker(node.speaker);
      return id && !scene.seats.some((seat) => seat.id === id)
        ? [`${stage}/${node.id}: ${node.speaker}`]
        : [];
    });
    expect(missing).toEqual([]);
  });

  it('never leaves the club or the final evening empty', () => {
    expect(ensembleFor('book-club', 'arrival').seats.length).toBeGreaterThanOrEqual(5);
    expect(ensembleFor('day5-reading', 'gathering').seats).toHaveLength(8);
    expect(ensembleFor('day5-reading', 'end').seats).toHaveLength(8);
  });

  it('uses reachable floor, without stacking people', () => {
    for (const { scene } of scenes) {
      const spots = [...scene.seats, ...(scene.player ? [scene.player] : [])];
      for (const spot of spots) {
        expect(canStand(spot), JSON.stringify(spot)).toBe(true);
        expect(findPath({ x: 590, y: 221 }, spot).length).toBeGreaterThan(0);
      }
      for (const [i, a] of spots.entries())
        for (const b of spots.slice(i + 1)) expect(distance(a, b)).toBeGreaterThan(20);
      expect(new Set(scene.seats.map((seat) => seat.id)).size).toBe(scene.seats.length);
    }
  });

  it('keeps one-to-one visits free of a crowd', () => {
    expect(ensembleFor('thomas', 'greet').seats).toEqual([]);
    expect(ensembleFor('quiet-evening', 'window').seats).toEqual([]);
  });

  it('follows the speaker, then the first person the narrator names', () => {
    const scene = ensembleFor('day5-reading', 'gathering');
    expect(ensembleFocus(scene, 'Анна', 'Мара сміється.')).toBe('anna');
    expect(ensembleFocus(scene, 'Оповідач', 'Біля вікна Лео сміється з Мари.')).toBe('leo');
    expect(ensembleFocus(scene, 'Оповідач', 'Тихо.')).toBeNull();
  });
});
