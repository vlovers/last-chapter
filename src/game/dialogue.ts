import { validateStaging, type StageCommand } from './staging';

export type TopicId = string;
export type SceneId = string;

export interface DialogueOption {
  readonly id: string;
  readonly label: string;
  /** Optional presentation metadata. It has no effect on flags, traversal or saves. */
  readonly delivery?: 'speech' | 'action';
  readonly spokenText?: string;
  /** Alternate phrasings of one topic share visibility, while keeping saved edge IDs. */
  readonly topic?: string;
  readonly next: SceneId;
  readonly requires?: readonly string[];
  /** Hide an option if any of these facts is already true. */
  readonly unless?: readonly string[];
  readonly grants?: readonly string[];
  /** Choices complete on return/exit; reusable interactions opt out explicitly. */
  readonly repeatability?: 'once' | 'repeatable';
  /** A changed set of these story facts opens a fresh version of the topic. */
  readonly reopensWhen?: readonly string[];
  /** Return without completing the active topic (for an explicit deferral). */
  readonly suspend?: boolean;
}

export interface DialogueNode {
  readonly id: SceneId;
  readonly speaker: string;
  readonly text: string;
  /** Most specific matching flag-dependent narration replaces the default text. */
  readonly textWhen?: readonly { readonly requires: readonly string[]; readonly text: string }[];
  /** Independent closing callbacks follow the selected narration without replacing it. */
  readonly afterwordWhen?: readonly {
    readonly requires: readonly string[];
    readonly unless?: readonly string[];
    readonly text: string;
  }[];
  /** Short lines for coming back to a hub, so its opening is not repeated word for word. */
  readonly returnText?: readonly string[];
  readonly mood?: 'quiet' | 'warm' | 'thoughtful' | 'firm' | 'sad' | 'surprised';
  readonly staging?: readonly StageCommand[];
  readonly options: readonly DialogueOption[];
  readonly hub?: boolean;
  /** Some endings have an authored ethical priority independent of flag count. */
  readonly variantSelection?: 'specific' | 'authored';
}

export interface DialogueStory {
  readonly start: SceneId;
  readonly nodes: readonly DialogueNode[];
}

export interface DialogueState {
  readonly node: SceneId;
  readonly flags: readonly string[];
  readonly history: readonly string[];
  readonly completed?: readonly string[];
  readonly pending?: readonly { hub: string; key: string }[];
}

// Authored dialogue graphs are immutable. Share a first-definition index across
// UI reads, selections and legacy-save replay instead of scanning every scene
// for every choice. Weak keys release indexes with their story definitions.
const dialogueNodeIndexes = new WeakMap<DialogueStory, ReadonlyMap<SceneId, DialogueNode>>();

function dialogueNode(story: DialogueStory, id: SceneId): DialogueNode | undefined {
  let index = dialogueNodeIndexes.get(story);
  if (!index) {
    const nodes = new Map<SceneId, DialogueNode>();
    for (const node of story.nodes) {
      // Keep the original Array.find semantics for invalid duplicate IDs.
      if (!nodes.has(node.id)) nodes.set(node.id, node);
    }
    index = nodes;
    dialogueNodeIndexes.set(story, index);
  }
  return index.get(id);
}

function requiredDialogueNode(story: DialogueStory, id: SceneId): DialogueNode {
  const node = dialogueNode(story, id);
  if (!node) throw new Error('Missing dialogue node');
  return node;
}

export function startDialogue(story: DialogueStory): DialogueState {
  if (!dialogueNode(story, story.start)) {
    throw new Error('Missing start node');
  }
  return { node: story.start, flags: [], history: [] };
}

export function currentNode(story: DialogueStory, state: DialogueState): DialogueNode {
  const node = requiredDialogueNode(story, state.node);
  const flags = new Set(state.flags);
  // Prefer the most specific matching narration. A generic one-flag variant
  // must not hide a later two-flag variant when both conditions are true.
  const variant = node.textWhen?.reduce<NonNullable<DialogueNode['textWhen']>[number] | undefined>(
    (best, entry) => {
      if (!entry.requires.every((flag) => flags.has(flag))) return best;
      if (node.variantSelection === 'authored') return best ?? entry;
      return !best || entry.requires.length > best.requires.length ? entry : best;
    },
    undefined,
  );
  const afterwords = (node.afterwordWhen ?? [])
    .filter(
      (entry) =>
        entry.requires.every((flag) => flags.has(flag)) &&
        !(entry.unless ?? []).some((flag) => flags.has(flag)),
    )
    .map((entry) => entry.text);
  const text = variant?.text ?? returningText(story, node, state) ?? node.text;
  return text !== node.text || afterwords.length
    ? { ...node, text: [text, ...afterwords].join('\n\n') }
    : node;
}

/** Finished topics of this hub are already in the save ledger; nothing new is stored. */
function returningText(
  story: DialogueStory,
  node: DialogueNode,
  state: DialogueState,
): string | undefined {
  if (!node.returnText?.length) return undefined;
  const prefix = `[${JSON.stringify(node.id)},`;
  const visits = (restoreDialogueProgress(story, state).completed ?? []).filter((key) =>
    key.startsWith(prefix),
  ).length;
  return visits ? node.returnText[(visits - 1) % node.returnText.length] : undefined;
}

function completionKey(node: DialogueNode, option: DialogueOption, flags: ReadonlySet<string>) {
  return JSON.stringify([
    node.id,
    option.id,
    (option.reopensWhen ?? []).filter((f) => flags.has(f)),
  ]);
}

// Legacy histories can contain thousands of edges. A single immutable dialogue
// snapshot is queried repeatedly by the journal, guidance and dialogue UI, so
// replay its history only once per graph. Weak keys avoid retaining old scenes.
const legacyReplayCache = new WeakMap<DialogueState, WeakMap<DialogueStory, DialogueState>>();

/** Reconstruct legacy progress from its recorded edges, never from flags alone. */
export function restoreDialogueProgress(story: DialogueStory, state: DialogueState): DialogueState {
  if (state.completed !== undefined) return state;
  const cached = legacyReplayCache.get(state)?.get(story);
  if (cached) return cached;
  // Reconstruct legacy completion without copying the growing pending ledger
  // on every historical edge. Ordinary long routes are linear in history size.
  const flags = new Set<string>();
  const completed = new Set<string>();
  const pendingKeys = new Set<string>();
  const pendingHubs = new Set<string>();
  let pending: { hub: string; key: string }[] = [];
  let nodeId = story.start;
  for (const id of state.history) {
    const node = requiredDialogueNode(story, nodeId);
    const option = node.options.find((item) => item.id === id);
    if (!option) break;
    const destination = dialogueNode(story, option.next);
    if (!destination) break;
    const returning = pendingHubs.has(option.next);
    if (option.suspend) {
      const index = pending.findIndex((item) => item.hub === option.next);
      if (index >= 0) {
        pending = pending.slice(0, index);
        pendingKeys.clear();
        pendingHubs.clear();
        for (const item of pending) {
          pendingKeys.add(item.key);
          pendingHubs.add(item.hub);
        }
      }
    }
    if (option.repeatability !== 'repeatable' && !option.suspend && !returning) {
      const key = completionKey(node, option, flags);
      if (!pendingKeys.has(key)) {
        pending.push({ hub: node.id, key });
        pendingKeys.add(key);
        pendingHubs.add(node.id);
      }
    }
    if (!option.suspend) {
      if (!destination.options.length || (option.repeatability === 'repeatable' && node.hub)) {
        for (const item of pending) completed.add(item.key);
        pending = [];
        pendingKeys.clear();
        pendingHubs.clear();
      } else if (pendingHubs.has(option.next)) {
        pending = pending.filter((item) => {
          if (item.hub !== option.next) return true;
          completed.add(item.key);
          pendingKeys.delete(item.key);
          return false;
        });
        pendingHubs.delete(option.next);
      }
    }
    for (const flag of option.grants ?? []) flags.add(flag);
    nodeId = option.next;
  }
  const restored = { ...state, completed: [...completed], pending };
  let byStory = legacyReplayCache.get(state);
  if (!byStory) {
    byStory = new WeakMap<DialogueStory, DialogueState>();
    legacyReplayCache.set(state, byStory);
  }
  byStory.set(story, restored);
  return restored;
}

export function availableOptions(
  story: DialogueStory,
  state: DialogueState,
): readonly DialogueOption[] {
  const progress = restoreDialogueProgress(story, state);
  // Only the authored choices are needed here: resolving conditional narration
  // for each UI options read would repeatedly scan every afterword callback.
  const node = requiredDialogueNode(story, state.node);
  // The final gathering may expose dozens of callbacks backed by a long save
  // ledger. Build membership indexes once rather than scanning for each option.
  const flags = new Set(state.flags);
  const completed = new Set(progress.completed ?? []);
  const completedTopics = new Set(
    node.options
      .filter((option) => option.topic && completed.has(completionKey(node, option, flags)))
      .map((option) => option.topic),
  );
  return node.options.filter(
    (option) =>
      (option.requires ?? []).every((flag) => flags.has(flag)) &&
      !(option.unless ?? []).some((flag) => flags.has(flag)) &&
      (option.repeatability === 'repeatable' ||
        (!completed.has(completionKey(node, option, flags)) &&
          (!option.topic || !completedTopics.has(option.topic)))),
  );
}

export function selectOption(
  story: DialogueStory,
  state: DialogueState,
  optionId: string,
): DialogueState {
  const option = availableOptions(story, state).find((item) => item.id === optionId);
  if (!option) throw new Error('Option unavailable');
  if (!dialogueNode(story, option.next)) {
    throw new Error('Missing destination node');
  }
  return applyOption(
    story,
    restoreDialogueProgress(story, state),
    requiredDialogueNode(story, state.node),
    option,
  );
}

function applyOption(
  story: DialogueStory,
  state: DialogueState,
  node: DialogueNode,
  option: DialogueOption,
  recordHistory = true,
): DialogueState {
  let pending = [...(state.pending ?? [])];
  const returning = pending.some((p) => p.hub === option.next);
  if (option.suspend) {
    const index = pending.findIndex((p) => p.hub === option.next);
    if (index >= 0) pending = pending.slice(0, index);
  }
  const completed = new Set(state.completed ?? []);
  const flags = new Set(state.flags);
  if (option.repeatability !== 'repeatable' && !option.suspend && !returning) {
    const key = completionKey(node, option, flags);
    if (!pending.some((p) => p.key === key)) pending.push({ hub: node.id, key });
  }
  const destination = dialogueNode(story, option.next)!;
  // Merely opening or suspending a topic does not consume it. Returning to its
  // hub, reaching a terminal or explicitly leaving the hub region does.
  const remaining = pending.filter((p) => {
    const finishes =
      !option.suspend &&
      (p.hub === option.next ||
        !destination.options.length ||
        (option.repeatability === 'repeatable' && node.hub));
    if (finishes) completed.add(p.key);
    return !finishes;
  });
  for (const flag of option.grants ?? []) flags.add(flag);
  return {
    node: option.next,
    flags: [...flags],
    history: recordHistory ? [...state.history, option.id] : state.history,
    completed: [...completed],
    pending: remaining,
  };
}

export function validateDialogue(story: DialogueStory): readonly string[] {
  const errors: string[] = [];
  const ids = new Set<string>();
  for (const node of story.nodes) {
    if (ids.has(node.id)) errors.push(`Duplicate node: ${node.id}`);
    ids.add(node.id);
    if (!node.id.trim()) errors.push('Empty node id');
    if (!node.speaker.trim()) errors.push(`Empty speaker: ${node.id}`);
    if (!node.text.trim()) errors.push(`Empty text: ${node.id}`);
    if (node.returnText?.some((text) => !text.trim())) errors.push(`Empty return text: ${node.id}`);
    for (const error of validateStaging(node.staging ?? [])) errors.push(`${node.id}: ${error}`);
    const conditionalFlagSets = new Set<string>();
    const earlierAuthoredConditions: string[][] = [];
    for (const variant of node.textWhen ?? []) {
      // The engine chooses only one narration. A later variant with the same
      // prerequisites (even reordered) can never be displayed.
      const condition = JSON.stringify([...variant.requires].sort());
      const duplicate = conditionalFlagSets.has(condition);
      if (duplicate) errors.push(`Duplicate conditional variant: ${node.id}`);
      if (
        !duplicate &&
        node.variantSelection === 'authored' &&
        earlierAuthoredConditions.some((earlier) =>
          earlier.every((flag) => variant.requires.includes(flag)),
        )
      ) {
        errors.push(`Shadowed authored variant: ${node.id}`);
      }
      conditionalFlagSets.add(condition);
      earlierAuthoredConditions.push([...variant.requires]);
      if (!variant.text.trim()) errors.push(`Empty conditional text: ${node.id}`);
      if (variant.requires.length === 0) errors.push(`Unconditional text variant: ${node.id}`);
      if (variant.requires.some((flag) => !flag.trim())) {
        errors.push(`Blank conditional flag: ${node.id}`);
      }
      if (new Set(variant.requires).size !== variant.requires.length) {
        errors.push(`Duplicate conditional flag: ${node.id}`);
      }
    }
    const afterwordConditions = new Set<string>();
    for (const entry of node.afterwordWhen ?? []) {
      // Each matching callback is appended to the ending. Duplicate gates
      // would repeat a consequence even when authors reorder the flag lists.
      const condition = JSON.stringify([
        [...entry.requires].sort(),
        [...(entry.unless ?? [])].sort(),
      ]);
      if (afterwordConditions.has(condition)) {
        errors.push(`Duplicate afterword condition: ${node.id}`);
      }
      afterwordConditions.add(condition);
      if (!entry.text.trim()) errors.push(`Empty afterword: ${node.id}`);
      if (entry.requires.length === 0) errors.push(`Unconditional afterword: ${node.id}`);
      for (const field of ['requires', 'unless'] as const) {
        const flags = entry[field] ?? [];
        if (flags.some((flag) => !flag.trim())) {
          errors.push(`Blank afterword ${field}: ${node.id}`);
        }
        if (new Set(flags).size !== flags.length) {
          errors.push(`Duplicate afterword ${field}: ${node.id}`);
        }
      }
      if (entry.requires.some((flag) => (entry.unless ?? []).includes(flag))) {
        errors.push(`Impossible afterword condition: ${node.id}`);
      }
    }
    const options = new Set<string>();
    for (const option of node.options) {
      if (options.has(option.id)) errors.push(`Duplicate option: ${node.id}/${option.id}`);
      options.add(option.id);
      if (!option.id.trim()) errors.push(`Empty option id: ${node.id}`);
      if (option.id.startsWith('__')) errors.push(`Reserved option id: ${node.id}/${option.id}`);
      if (!option.next.trim()) errors.push(`Empty destination: ${node.id}/${option.id}`);
      if (!option.label.trim()) errors.push(`Empty option label: ${node.id}/${option.id}`);
      for (const field of ['requires', 'unless', 'grants'] as const) {
        if ((option[field] ?? []).some((flag) => !flag.trim())) {
          errors.push(`Blank ${field} flag: ${node.id}/${option.id}`);
        }
      }
      if (new Set(option.requires ?? []).size !== (option.requires ?? []).length) {
        errors.push(`Duplicate required flag: ${node.id}/${option.id}`);
      }
      if (new Set(option.unless ?? []).size !== (option.unless ?? []).length) {
        errors.push(`Duplicate excluded flag: ${node.id}/${option.id}`);
      }
      if (new Set(option.grants ?? []).size !== (option.grants ?? []).length) {
        errors.push(`Duplicate granted flag: ${node.id}/${option.id}`);
      }
      if ((option.reopensWhen ?? []).some((flag) => !flag.trim())) {
        errors.push(`Blank reopensWhen flag: ${node.id}/${option.id}`);
      }
      if (new Set(option.reopensWhen ?? []).size !== (option.reopensWhen ?? []).length) {
        errors.push(`Duplicate reopensWhen flag: ${node.id}/${option.id}`);
      }
      if ((option.requires ?? []).some((flag) => (option.unless ?? []).includes(flag))) {
        errors.push(`Impossible option condition: ${node.id}/${option.id}`);
      }
    }
  }
  if (!ids.has(story.start)) errors.push('Missing start');
  for (const node of story.nodes) {
    for (const option of node.options) {
      if (!ids.has(option.next)) errors.push(`Missing destination: ${option.next}`);
    }
  }
  // Index the first definition of each node, matching the original lookup
  // semantics even when duplicate IDs are reported above. A cursor-based queue
  // keeps validation linear for long authored routes and large final gatherings.
  const nodesById = new Map<string, DialogueNode>();
  for (const node of story.nodes) {
    if (!nodesById.has(node.id)) nodesById.set(node.id, node);
  }
  const reachable = new Set<string>();
  const queue = [story.start];
  for (let cursor = 0; cursor < queue.length; cursor++) {
    const id = queue[cursor]!;
    if (!id || reachable.has(id)) continue;
    reachable.add(id);
    const node = nodesById.get(id);
    for (const option of node?.options ?? []) {
      if (ids.has(option.next) && !reachable.has(option.next)) queue.push(option.next);
    }
  }
  for (const id of ids) {
    if (!reachable.has(id)) errors.push(`Unreachable node: ${id}`);
  }
  return errors;
}
