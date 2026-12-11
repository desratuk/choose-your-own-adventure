import { choose, evaluate, getPage, initialState, placeholders, startState, visibleChoices } from './engine';
import { DIFFICULTIES, type Cond, type Effects, type Page, type State, type Story, type Value } from './types';

export interface CheckReport {
  errors: string[];
  warnings: string[];
  stats: {
    pages: number;
    endings: number;
    endingsReached: number;
    states: number;
    /** Distinct playthroughs from start to an ending, or null if the state graph has a cycle. */
    paths: number | null;
  };
  /** One reachable state per page, for the story map's preview. */
  samples: Record<string, State>;
  /** The first route to each sample, including the start and destination. */
  sampleRoutes: Record<string, string[]>;
  /** Every value each flag can have on arriving at each page. */
  arrivals: Record<string, Record<string, Value[]>>;
}

const MAX_STATES = 3_000_000;

interface Visit {
  page: Page;
  state: State;
  previous: Visit[];
  remaining: number;
  paths: number;
  canFinish: boolean;
}

export function checkStory(story: Story): CheckReport {
  const errors: string[] = [];
  const warnings: string[] = [];
  checkStatic(story, errors);

  const stats = { pages: story.pages.length, endings: 0, endingsReached: 0, states: 0, paths: null as number | null };
  const samples: Record<string, State> = Object.create(null);
  const sampleRoutes: Record<string, string[]> = Object.create(null);
  const arrivals: Record<string, Record<string, Value[]>> = Object.create(null);
  const report = { errors, warnings, stats, samples, sampleRoutes, arrivals };
  if (errors.length) return report;

  // Keep one visit per (page, state). Effects only update declared flags, so their
  // order is fixed and we don't need a copy of every flag name in every key.
  const flags = Object.keys(story.flags);
  const visits = new Map(story.pages.map(page => [page.id, new Map<string, Visit>()]));
  const queue: Visit[] = [];
  const choiceSeen = new Set<string>();
  const passageSeen = new Set<string>();
  const add = (pageId: string, state: State, parent?: Visit) => {
    const pageVisits = visits.get(pageId)!;
    const key = JSON.stringify(Object.values(state));
    let visit = pageVisits.get(key);
    if (!visit) {
      visit = { page: getPage(story, pageId), state, previous: parent ? [parent] : [], remaining: 0, paths: 0, canFinish: false };
      pageVisits.set(key, visit);
      queue.push(visit);
    } else if (parent) {
      visit.previous.push(parent);
    }
    return visit;
  };
  // Different difficulties can share the same start or merge later.
  const starts = [...new Set((story.difficulties ? DIFFICULTIES : (['medium'] as const)).map((d) => add(story.start, startState(story, d))))];

  for (let head = 0; head < queue.length; head++) {
    if (queue.length > MAX_STATES) {
      errors.push(`State space exceeds ${MAX_STATES}; a flag is probably growing without bound.`);
      stats.states = queue.length;
      return report;
    }
    const node = queue[head];
    const { page } = node;
    if (!samples[page.id]) {
      samples[page.id] = node.state;
      const route = [page.id];
      // The first incoming edge is the discovery edge. Stop at a start even if
      // another path subsequently loops back to it.
      for (let at = node; !starts.includes(at);) {
        at = at.previous[0];
        route.push(at.page.id);
      }
      sampleRoutes[page.id] = route.reverse();
    }
    const seen = (arrivals[page.id] ??= Object.create(null));
    for (const flag of flags) {
      const value = node.state[flag];
      const values = (seen[flag] ??= []);
      if (!values.includes(value)) values.push(value);
    }

    page.text.forEach((p, i) => {
      if (typeof p !== 'string') passageSeen.add(`${page.id}#${i}:${evaluate(p.if, node.state)}`);
    });

    if (story.clock && !page.ending && !story.clock.allowExpiredOn.includes(page.id)) {
      const left = node.state[story.clock.flag] as number;
      if (left <= 0) errors.push(`Clock expired on non-ending page ${page.id} (${fmt(node.state)})`);
    }

    if (page.ending) continue;
    const choices = visibleChoices(page, node.state);
    if (!choices.length) errors.push(`Dead end: no choices on ${page.id} with ${fmt(node.state)}`);
    node.remaining = choices.length;
    for (const choice of choices) {
      choiceSeen.add(`${page.id}#${page.choices!.indexOf(choice)}`);
      add(choice.to, choose(story, node.state, choice), node);
    }
  }
  stats.states = queue.length;
  visits.clear();

  // Coverage.
  for (const page of story.pages) {
    if (page.ending) stats.endings++;
    if (!samples[page.id]) {
      errors.push(`${page.ending ? 'Ending' : 'Page'} ${page.id} is unreachable`);
      continue;
    }
    if (page.ending) stats.endingsReached++;
    page.choices?.forEach((c, i) => {
      if (!choiceSeen.has(`${page.id}#${i}`)) errors.push(`Choice "${c.text}" on ${page.id} is never available`);
    });
    page.text.forEach((p, i) => {
      if (typeof p === 'string') return;
      const shown = passageSeen.has(`${page.id}#${i}:true`);
      const hidden = passageSeen.has(`${page.id}#${i}:false`);
      if (!shown) errors.push(`Conditional passage ${page.id}#${i} never shows ("${p.text.slice(0, 40)}…")`);
      if (!hidden) warnings.push(`Conditional passage ${page.id}#${i} is always shown; its condition is redundant`);
    });
  }

  // Work backwards from endings. A cycle with an exit is finishable, even
  // though it has no finite path count.
  const back: Visit[] = [];
  for (const node of queue) {
    if (node.page.ending) {
      node.canFinish = true;
      back.push(node);
    }
  }
  while (back.length) {
    for (const parent of back.pop()!.previous) {
      if (!parent.canFinish) {
        parent.canFinish = true;
        back.push(parent);
      }
    }
  }

  // Count shared suffixes just once, without recursion. Each choice contributes
  // separately, including two choices leading to the same state.
  for (const node of queue) {
    if (!node.canFinish) errors.push(`Trapped: ${node.page.id} with ${fmt(node.state)} can never reach an ending`);
    if (!node.remaining) {
      node.paths = node.page.ending ? 1 : 0;
      back.push(node);
    }
  }
  let counted = 0;
  while (back.length) {
    const node = back.pop()!;
    counted++;
    for (const parent of node.previous) {
      parent.paths += node.paths;
      if (--parent.remaining === 0) back.push(parent);
    }
  }
  if (counted === queue.length) stats.paths = starts.reduce((sum, node) => sum + node.paths, 0);
  return report;
}

function checkStatic(story: Story, errors: string[]) {
  const ids = new Set<string>();
  for (const page of story.pages) {
    if (ids.has(page.id)) errors.push(`Duplicate page id ${page.id}`);
    ids.add(page.id);
  }
  if (!ids.has(story.start)) errors.push(`Start page ${story.start} does not exist`);

  const defaults = initialState(story);
  const checkFlag = (where: string, flag: string, value?: Value) => {
    const def = story.flags[flag];
    if (!def) return errors.push(`${where}: unknown flag "${flag}"`);
    if (value === undefined) return;
    if (typeof value !== typeof defaults[flag]) errors.push(`${where}: "${flag}" expects a ${typeof defaults[flag]}`);
    if (def.values && !def.values.includes(value as string)) errors.push(`${where}: "${value}" is not a valid value of "${flag}"`);
  };
  const checkCond = (where: string, cond: Cond) => {
    if ('all' in cond) return cond.all.forEach((c) => checkCond(where, c));
    if ('any' in cond) return cond.any.forEach((c) => checkCond(where, c));
    if ('not' in cond) return checkCond(where, cond.not);
    if ('gte' in cond || 'lte' in cond) return checkFlag(where, cond.flag, 0);
    checkFlag(where, cond.flag, cond.is ?? true);
  };
  const checkEffects = (where: string, effects?: Effects) => {
    for (const [f, v] of Object.entries(effects?.set ?? {})) checkFlag(where, f, v);
    for (const f of Object.keys(effects?.add ?? {})) checkFlag(where, f, 0);
  };

  for (const [flag, def] of Object.entries(story.flags)) {
    if (def.values && !def.values.includes(def.default as string)) errors.push(`Flag ${flag}: default not in values`);
  }
  for (const [d, effects] of Object.entries(story.difficulties ?? {})) checkEffects(`difficulty ${d}`, effects);
  if (story.clock) {
    checkFlag('clock', story.clock.flag, 0);
    checkCond('clock', story.clock.visibleWhen);
  }

  for (const page of story.pages) {
    const at = `Page ${page.id}`;
    if (!story.eras[page.era]) errors.push(`${at}: unknown era "${page.era}"`);
    if (!page.imagePrompt.trim()) errors.push(`${at}: missing imagePrompt`);
    for (const c of page.cast ?? []) if (!story.art.cast[c]) errors.push(`${at}: unknown cast "${c}"`);
    checkEffects(at, page.onEnter);
    page.text.forEach((p) => {
      if (typeof p !== 'string') checkCond(at, p.if);
      const texts = typeof p === 'string' ? [p] : [p.text, p.else ?? ''];
      for (const name of texts.flatMap(placeholders)) {
        if (name === 'clock' ? !story.clock : !story.flags[name]) errors.push(`${at}: unknown placeholder {{${name}}}`);
      }
    });
    if (page.ending && page.choices?.length) errors.push(`${at}: endings cannot have choices`);
    if (!page.ending && !page.choices?.length) errors.push(`${at}: has no choices and is not an ending`);
    for (const c of page.choices ?? []) {
      if (!ids.has(c.to)) errors.push(`${at}: choice "${c.text}" goes to missing page ${c.to}`);
      if (c.if) checkCond(at, c.if);
      checkEffects(at, c);
    }
  }
}

function fmt(state: State): string {
  return JSON.stringify(state);
}
