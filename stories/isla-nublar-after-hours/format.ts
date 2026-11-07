import type { Choice, Cond, Effects, Page, Passage } from '../../src/engine/types';
export const is = (flag: string, value: string | boolean = true): Cond => ({ flag, is: value });
export const ge = (n: number): Cond => ({ flag: 'margin', gte: n });
export const le = (n: number): Cond => ({ flag: 'margin', lte: n });
export const all = (...conds: Cond[]): Cond => ({ all: conds });
export const cost = (n: number): Effects => ({ add: { margin: -n } });
export const next = (text: string, to: string, effects: Effects = {}, condition?: Cond): Choice => ({ text, to, ...effects, ...(condition ? { if: condition } : {}) });
export const action = (text: string, to: string, quick = false): Choice => next(text, to, { set: { local: quick ? 'quick' : 'careful' }, ...(quick ? cost(5) : {}) });
export const after = (careful: string, quick: string): Passage => ({ if: is('local', 'careful'), text: careful, else: quick });
export function page(id: string, title: string, era: string, time: string, cast: string[], imagePrompt: string, text: Passage[], choices: Choice[]): Page {
  return { id, title, era, time, cast, imagePrompt, text, choices };
}
