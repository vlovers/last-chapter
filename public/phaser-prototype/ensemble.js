import { updateCharacter } from './characters.js';
import { distance, findPath } from './world.js';
import { facingToward } from './visitor-reactions.js';

const DOOR = Object.freeze({ x: 590, y: 221 });
const WALK = 105;

/** One step along a precomputed path. Paths already avoid furniture. */
export function stepAlong(actor, amount) {
  let left = amount;
  const next = { x: actor.x, y: actor.y };
  while (left > 0 && actor.path.length) {
    const goal = actor.path[0];
    const gap = distance(next, goal);
    if (gap <= left) {
      next.x = goal.x;
      next.y = goal.y;
      left -= gap;
      actor.path.shift();
    } else {
      next.x += ((goal.x - next.x) / gap) * left;
      next.y += ((goal.y - next.y) / gap) * left;
      left = 0;
    }
  }
  return next;
}

/** Everyone present at a group scene. Visual objects only: no story state, no timers. */
export function createEnsemble(scene) {
  const actors = new Map();
  let settled = false;
  const remove = (actor) => {
    actor.sprite.destroy();
    actor.shadow.destroy();
    actors.delete(actor.name);
  };
  const place = (actor, point) => {
    actor.path = [];
    actor.delay = 0;
    updateCharacter(actor, point, true);
  };
  const spawn = (seat, order, immediate) => {
    const from = immediate ? seat : DOOR;
    const actor = {
      name: seat.id,
      x: from.x,
      y: from.y,
      direction: immediate ? seat.facing : 'left',
      seat,
      path: [],
      delay: immediate ? 0 : order * 260,
      leaving: false,
      shadow: scene.add.ellipse(from.x, from.y - 1, 23, 7, 0x201b27, 0.32),
      sprite: scene.add.sprite(from.x, from.y + 1, seat.id, 0).setOrigin(0.5, 1),
    };
    actors.set(seat.id, actor);
    updateCharacter(actor, actor, true);
    if (!immediate) actor.path = findPath(actor, seat);
    if (!immediate && !actor.path.length) place(actor, seat);
    return actor;
  };
  return {
    get size() {
      return actors.size;
    },
    get(id) {
      return actors.get(id) ?? null;
    },
    list() {
      return [...actors.values()];
    },
    /** A restored save shows people already in place; live transitions walk through the door. */
    sync(seats, reduced = false) {
      const immediate = reduced || !settled;
      settled = true;
      const wanted = new Set(seats.map((seat) => seat.id));
      for (const actor of [...actors.values()]) {
        if (wanted.has(actor.name)) continue;
        if (immediate) remove(actor);
        else if (!actor.leaving) {
          actor.leaving = true;
          actor.delay = 0;
          actor.path = findPath(actor, DOOR);
          if (!actor.path.length) remove(actor);
        }
      }
      let order = 0;
      for (const seat of seats) {
        const actor = actors.get(seat.id);
        if (!actor) {
          spawn(seat, order++, immediate);
          continue;
        }
        const same = !actor.leaving && actor.seat.x === seat.x && actor.seat.y === seat.y;
        actor.seat = seat;
        actor.leaving = false;
        if (same) continue;
        if (immediate) place(actor, seat);
        else {
          actor.path = findPath(actor, seat);
          if (!actor.path.length) place(actor, seat);
        }
      }
    },
    update(delta, time, reduced, speakerId = null) {
      const list = [...actors.values()];
      const speaker = speakerId ? actors.get(speakerId) : null;
      const amount = (WALK * Math.min(delta, 50)) / 1000;
      list.forEach((actor, index) => {
        if (actor.path.length) {
          if (reduced) place(actor, actor.path.at(-1));
          else if (actor.delay > 0) {
            actor.delay -= delta;
            updateCharacter(actor, actor, reduced);
          } else updateCharacter(actor, stepAlong(actor, amount), reduced);
          if (actor.leaving && !actor.path.length) remove(actor);
          return;
        }
        if (actor.leaving) {
          remove(actor);
          return;
        }
        // Listeners turn to whoever speaks. In a pause, neighbours glance at each other.
        const beat = Math.floor(time / 2600) % Math.max(1, list.length * 2);
        const neighbour = !reduced && beat === index ? list[(index + 1) % list.length] : null;
        const target = speaker && speaker !== actor ? speaker : speaker ? null : neighbour;
        actor.direction = target
          ? facingToward(actor, target, actor.seat.facing)
          : actor.seat.facing;
        updateCharacter(actor, actor, reduced);
      });
    },
    /** The person under a tap, if any. */
    at(point) {
      return (
        [...actors.values()].find(
          (actor) =>
            !actor.leaving &&
            Math.abs(point.x - actor.x) <= 14 &&
            point.y <= actor.y + 4 &&
            point.y >= actor.y - 46,
        ) ?? null
      );
    },
    destroy() {
      for (const actor of [...actors.values()]) remove(actor);
    },
  };
}
