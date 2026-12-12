import type { StorySummary } from '../../vite.config';
import { placeholders, visibleChoices } from '../engine/engine';
import { DIFFICULTIES, type Difficulty, type Page, type State, type Story } from '../engine/types';

export type { Difficulty };

/** How many choices a player can step back through. */
export const UNDO_LIMIT: Record<Difficulty, number> = { easy: Infinity, medium: 2, hard: 0 };

export interface Snapshot {
  pageId: string;
  state: State;
  era: string;
  time: string;
  lastDeparted: string | null;
}

export interface Run {
  revision?: number;
  savedAt?: number;
  difficulty: Difficulty;
  current: Snapshot;
  history: Snapshot[];
}

// Keep progress available while switching stories even if the browser blocks storage.
const temporary = new Map<string, unknown>();

function readStored<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function read<T>(key: string): T | null {
  return temporary.has(key) ? temporary.get(key) as T | null : readStored<T>(key);
}

function write(key: string, value: unknown) {
  // When storage becomes available, retry the pending entries too. A collection
  // earned in memory may not include endings already stored on this device.
  temporary.set(key, value);
  for (const [name, pending] of temporary) {
    try {
      let data = pending;
      if (name.endsWith(':endings') && Array.isArray(pending)) {
        const stored = readStored<string[]>(name);
        if (Array.isArray(stored)) data = [...new Set([...stored, ...pending])];
      }
      if (data === null) localStorage.removeItem(name);
      else localStorage.setItem(name, JSON.stringify(data));
      temporary.delete(name);
    } catch {
      // Keep this entry in memory. A smaller pending entry may still fit.
    }
  }
}

export const TEXT_SIZES = ['Standard', 'Large', 'Extra large'] as const;
type TextSize = typeof TEXT_SIZES[number];

export function loadTextSize(): TextSize {
  const size = read<TextSize>('cyoa:text-size');
  return size && TEXT_SIZES.includes(size) ? size : 'Standard';
}

export const saveTextSize = (size: TextSize) => write('cyoa:text-size', size);

export const hasTemporaryProgress = (storyId: string) =>
  [...temporary.keys()].some(key => key.startsWith(`cyoa:${storyId}:`));

/** Restore only compatible snapshots. A damaged undo entry must not strand a good save. */
export function loadRun(story: Story | StorySummary): { run: Run | null; notice?: string } {
  const saved = read<Run>(`cyoa:${story.id}:run`);
  if (!saved) return { run: null };
  if ((saved.revision ?? 1) !== (story.revision ?? 1)) {
    return { run: null, notice: 'This adventure has been revised. Start a new run to play the new story. Your collected endings are still here.' };
  }
  const invalid = { run: null, notice: 'This save can’t be resumed. You can start again and keep your collected endings.' };
  if (!DIFFICULTIES.includes(saved.difficulty)) return invalid;

  function restore(snap: Snapshot): Snapshot | null {
    const page = story.pages.find(p => p.id === snap?.pageId);
    if (!page || !snap.state || typeof snap.state !== 'object' || Array.isArray(snap.state)) return null;
    const state: State = {};
    for (const [flag, def] of Object.entries(story.flags)) {
      // Compatible updates may add flags, which start at their declared default.
      const value = Object.hasOwn(snap.state, flag) ? snap.state[flag] : def.default;
      if (typeof value !== typeof def.default || (typeof value === 'number' && !Number.isFinite(value))) return null;
      if (def.values && !def.values.includes(value as string)) return null;
      state[flag] = value;
    }
    if ('choices' in page && !page.ending && !visibleChoices(page, state).length) return null;
    return {
      pageId: page.id, state, era: page.era,
      time: ('time' in page ? page.time : null) ?? (typeof snap.time === 'string' ? snap.time : ''),
      lastDeparted: typeof snap.lastDeparted === 'string' ? snap.lastDeparted : null,
    };
  }

  const limit = UNDO_LIMIT[saved.difficulty];
  const past = limit && Array.isArray(saved.history) ? saved.history.slice(-limit) : [];
  const history: Snapshot[] = [];
  let current = restore(saved.current);
  const recovered = !current;
  while (!current && past.length) current = restore(past.pop()!);
  if (!current) return invalid;
  for (let i = past.length - 1; i >= 0; i--) {
    const previous = restore(past[i]);
    if (!previous) break;
    history.push(previous);
  }
  return {
    run: { ...saved, current, history: history.reverse() },
    notice: recovered ? 'Your last page couldn’t be restored. We reopened your most recent playable page.' : undefined,
  };
}

// Compare the last save this reader saw, not page numbers. A later run can
// deliberately return to an earlier scene with different choices or history.
export function changedRun(story: Story, current: Run | null): Run | null {
  const stored = read<Run>(`cyoa:${story.id}:run`);
  if (!stored || (current && stored.savedAt === current.savedAt)) return null;
  return loadRun(story).run;
}

export function saveRun(storyId: string, run: Run | null) {
  const saved = run ? { ...run, savedAt: Date.now() } : null;
  write(`cyoa:${storyId}:run`, saved);
  return saved;
}
export function loadEndings(storyId: string): string[] {
  const found = read<string[]>(`cyoa:${storyId}:endings`);
  return Array.isArray(found) ? [...new Set(found.filter(id => typeof id === 'string'))] : [];
}
// Older galleries stored IDs alone. Only static prose is safe to reconstruct
// without knowing which route or meter reading the player actually saw.
export function loadEndingText(storyId: string, page: Page): string[] | null {
  const saved = read<string[]>(`cyoa:${storyId}:ending:${page.id}`);
  if (Array.isArray(saved) && saved.length && saved.every(p => typeof p === 'string')) return saved;
  if (page.text.every((p): p is string => typeof p === 'string' && !placeholders(p).length)) return page.text;
  return null;
}

export function recordEnding(storyId: string, pageId: string, paragraphs: string[]) {
  const found = loadEndings(storyId);
  if (!found.includes(pageId)) write(`cyoa:${storyId}:endings`, [...found, pageId]);
  write(`cyoa:${storyId}:ending:${pageId}`, paragraphs);
}
