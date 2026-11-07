import type { Story } from '../../src/engine/types';
import { art } from './art';
import { A } from './act-a';
import { B } from './act-b';
import { C } from './act-c';
import { D } from './act-d';
import { E } from './act-e';
import { F } from './act-f';
import { G } from './act-g';
import { H } from './act-h';

const story: Story = {
  id: 'echoes-of-hoth', revision: 1, title: 'Echoes of Hoth',
  subtitle: 'A Star Wars evacuation adventure',
  blurb: 'Echo Base is lost. Its people are not. Follow a missing work shift through the ice, unravel a reassuring green signal and help one Rebel transport carry a complete account of the living into the stars.',
  start: 'A01',
  eras: { base: { label: 'Echo Base' }, surface: { label: 'The western ice' }, transport: { label: 'Transport Wayfarer' }, space: { label: 'Beyond Hoth' } },
  flags: { reserve: { default: 85 }, aboard: { default: false }, recovery: { default: 'none', values: ['none', 'tone', 'latch', 'load'] }, ledger: { default: false }, pulse: { default: false }, survey: { default: false }, cargo: { default: false }, relay: { default: false }, crew: { default: false }, tested: { default: false } },
  difficulties: { easy: { set: { reserve: 100 } }, medium: { set: { reserve: 85 } }, hard: { set: { reserve: 75 } } },
  difficultyNotes: { easy: 'A generous support allocation and unlimited undo.', medium: 'A careful complete route allows one corrected electrical mistake. Undo two steps.', hard: 'The complete rescue needs a clean electrical procedure. No undo.' },
  clock: { flag: 'reserve', label: 'SUPPORT RESERVE', format: 'number', unit: '%', visibleWhen: { flag: 'reserve', gte: 0 }, allowExpiredOn: [] },
  ui: { header: 'basic', transition: 'fade', eraBadges: true }, art,
  pages: [...A, ...B, ...C, ...D, ...E, ...F, ...G, ...H],
};

export default story;
