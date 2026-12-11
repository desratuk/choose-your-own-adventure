import { DIFFICULTIES, type Difficulty, type State } from '../engine/types';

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
  difficulty: Difficulty;
  current: Snapshot;
  history: Snapshot[];
}

// Keep progress available while switching stories even if the browser blocks storage.
const temporary = new Map<string, unknown>();

function read<T>(key: string): T | null {
  if (temporary.has(key)) return temporary.get(key) as T | null;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function write(key: string, value: unknown) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(value));
    temporary.delete(key);
  } catch {
    temporary.set(key, value);
  }
}

export const hasTemporaryProgress = (storyId: string) =>
  temporary.has(`cyoa:${storyId}:run`) || temporary.has(`cyoa:${storyId}:endings`);

export function loadRun(storyId: string) {
  const run = read<Run>(`cyoa:${storyId}:run`);
  if (!run?.current?.pageId || !run.current.state || !DIFFICULTIES.includes(run.difficulty) || !Array.isArray(run.history)) return null;
  return run;
}

export const saveRun = (storyId: string, run: Run | null) => write(`cyoa:${storyId}:run`, run);
export function loadEndings(storyId: string): string[] {
  const found = read<string[]>(`cyoa:${storyId}:endings`);
  return Array.isArray(found) ? [...new Set(found)] : [];
}
export function recordEnding(storyId: string, pageId: string) {
  const found = loadEndings(storyId);
  if (!found.includes(pageId)) write(`cyoa:${storyId}:endings`, [...found, pageId]);
}
