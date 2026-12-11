import './styles.css';
import type { StorySummary } from '../vite.config';
import type { Story } from './engine/types';
import { startReader } from './reader/app';
import { syncThemeColor } from './reader/chrome';
import { startPicker } from './reader/picker';
import seg14 from 'dseg/fonts/DSEG14-Classic/DSEG14Classic-Bold.woff2?url';
import seg7 from 'dseg/fonts/DSEG7-Classic/DSEG7Classic-Bold.woff2?url';

// Segment-display fonts used by the time-circuits header.
for (const [family, url] of [
  ['DSEG14', seg14],
  ['DSEG7', seg7],
]) {
  const face = new FontFace(family, `url(${url})`, { weight: '700' });
  document.fonts.add(face);
  face.load().catch(() => {});
}

// Each story pack may ship a theme.css; load them all (they're scoped by data-story).
import.meta.glob('../stories/*/theme.css', { eager: true });

declare const __STORIES__: StorySummary[];
const stories = __STORIES__;
const packs = import.meta.glob<Story>('../stories/*/story.ts', { import: 'default' });
const root = document.getElementById('app')!;
const params = new URLSearchParams(location.search);
const requested = stories.find((s) => s.id === params.get('story'));

async function open(summary: StorySummary) {
  root.inert = true;
  root.setAttribute('aria-busy', 'true');
  const current = new URLSearchParams(location.search);
  let story: Story;
  let map: ((root: HTMLElement) => void) | undefined;
  try {
    story = await packs[`../stories/${summary.id}/story.ts`]();
    if (current.has('map')) map = await (await import('./reader/map')).loadMap(story);
  } catch {
    root.innerHTML = `<main class="picker">
      <p role="alert">The adventure couldn’t load. Check your connection and try again.</p>
      <button class="btn primary">Try again</button>
      <button class="btn">Choose another story</button>
    </main>`;
    const [retry, back] = root.querySelectorAll('button');
    retry.onclick = () => open(summary);
    back.onclick = showPicker;
    return;
  } finally {
    root.inert = false;
    root.removeAttribute('aria-busy');
  }
  document.documentElement.dataset.story = story.id;
  document.title = story.title;
  if (map) return map(root);
  // With several stories, the address records which one is open so reloads and "back" work.
  if (stories.length > 1 && current.get('story') !== story.id) history.pushState(null, '', `?story=${story.id}`);
  startReader(root, story, stories.length > 1 ? showPicker : undefined);
}

function showPicker() {
  if (location.search && !params.has('map')) history.pushState(null, '', location.pathname);
  startPicker(root, stories, open);
  syncThemeColor();
}

// Browser back/forward between the picker and a story.
addEventListener('popstate', () => location.reload());

if (requested) open(requested);
else if (stories.length === 1) open(stories[0]);
else showPicker();
