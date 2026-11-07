import type { Choice, Effects, Page, Passage } from '../../src/engine/types';

const times: Record<string, string> = {
  A: 'HOTH · EVACUATION ORDERED', B: 'HOTH · FIRST TRANSPORTS PREPARING',
  C: 'HOTH · WALKERS ON THE NORTH RIDGE', D: 'HOTH · TRANSPORTS DEPARTING',
  E: 'HOTH · THE DEFENCE LINE WITHDRAWS', F: 'HOTH · FINAL GROUND WITHDRAWAL',
  G: 'HOTH · LAST LOCAL LOADING CALL', H: 'HOTH · WAYFARER DEPARTURE',
};

export const is = (flag: string, value: boolean = true) => ({ flag, is: value });
export const ge = (n: number) => ({ flag: 'reserve', gte: n });
export const le = (n: number) => ({ flag: 'reserve', lte: n });
export const cost = (n: number): Effects => ({ add: { reserve: -n } });
export const go = (text: string, to: string, effects: Effects = {}): Choice => ({ text, to, ...effects });
export const paid = (text: string, to: string, n: number, effects: Effects = {}): Choice => ({ text, to, if: ge(n + 1), ...effects, add: { ...effects.add, reserve: -n } });
export const spent = (n: number): Choice => ({ text: 'Hand over the remaining work and take the ordinary departure route', to: 'H12', if: le(n) });
export const paras = (text: string): Passage[] => text.trim().split(/\n\s*\n/);

export function p(id: string, title: string, era: string, cast: string[], scene: string, text: string | Passage[], choices?: Choice[], onEnter?: Effects, ending?: Page['ending']): Page {
  const weather = era === 'surface' ? 'Cold Hoth daylight, blowing powder snow and pale cloud.' : era === 'space' ? 'Beyond Hoth in space, after departure; no atmospheric weather.' : 'During the daylight evacuation of Hoth, icy wind outside; practical amber lights inside.';
  return { id, title, era, time: times[id[0]], cast,
    imagePrompt: `${weather} ${scene} Painted cinematic landscape composition. Show only the listed visible subjects; any player presence is cropped gloved hands and cuffs. All unlisted colleagues, optional equipment and crowds are outside the frame. No readable lettering.`,
    text: typeof text === 'string' ? paras(text) : text, choices, onEnter, ending };
}
