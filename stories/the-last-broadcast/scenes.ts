import type { Page } from '../../src/engine/types';
export function s(id: string, title: string, era: string, cast: string[], imagePrompt: string, prose: string): Page {
  const endingMoments: Record<string, string> = {
    E01: 'Early November morning after rain', E04: 'Later November morning after rain',
    E10: 'Wet November night after midnight', E12: 'Wet November night before dawn',
    E14: 'November dawn after rain', E16: 'November dawn after rain',
  };
  const moment = endingMoments[id] ?? (id.startsWith('E') ? 'Wet November night' : 'Wet November evening');
  return { id, title, era, cast, time: '6 NOV 1976 · WET EVENING', imagePrompt: `${moment}, northern England, 1976. ${imagePrompt}`, text: prose.trim().split(/\n\s*\n/) };
}
