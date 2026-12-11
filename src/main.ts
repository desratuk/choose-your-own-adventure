import './styles.css';
import type { StorySummary } from '../vite.config';
import type { Story } from './engine/types';
import { startReader } from './reader/app';
import { syncThemeColor } from './reader/chrome';
import { startPicker } from './reader/picker';
import { esc } from './reader/text';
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
const app = document.getElementById('app')!;

function navigate(url: string) {
  history.pushState(null, '', url);
  render();
}

// Let modified clicks open a separate tab. Normal navigation keeps temporary
// saves alive, including when the browser's Back or Forward button is used.
app.addEventListener('click', event => {
  if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target instanceof Element && event.target.closest<HTMLAnchorElement>('a[data-route]');
  if (!link) return;
  event.preventDefault();
  if (link.dataset.story) history.replaceState({ story: link.dataset.story }, '');
  navigate(link.href);
});

async function render() {
  // A late import or transition can only finish in its own view.
  const root = document.createElement('div');
  app.replaceChildren(root);
  window.scrollTo(0, 0);
  delete document.documentElement.dataset.era;
  delete document.documentElement.dataset.story;
  syncThemeColor();

  const params = new URLSearchParams(location.search);
  const map = params.has('map');
  const summary = stories.length === 1 ? stories[0] : stories.find(s => s.id === params.get('story'));
  if (!summary) return startPicker(root, stories, map, history.state?.story);

  document.title = map ? `${summary.title} · Story map` : summary.title;
  const library = map ? '?map' : location.pathname;
  const back = stories.length > 1 ? `<a class="btn" data-route href="${esc(library)}">Choose another story</a>` : '';
  root.innerHTML = `<main class="route-message"><p role="status">Opening ${esc(summary.title)}${map ? ' story map' : ''}…</p>${back}</main>`;
  let story: Story;
  let showMap: ((root: HTMLElement) => void) | undefined;
  try {
    story = await packs[`../stories/${summary.id}/story.ts`]();
    if (!root.isConnected) return;
    if (map) showMap = await (await import('./reader/map')).loadMap(story);
  } catch {
    if (!root.isConnected) return;
    root.innerHTML = `<main class="route-message">
      <p role="alert">${map ? 'The story map' : 'The adventure'} couldn’t load. Check your connection and try again.</p>
      <button class="btn primary">Try again</button>${back}
    </main>`;
    const retry = root.querySelector('button')!;
    retry.onclick = render;
    retry.focus();
    return;
  }
  if (!root.isConnected) return;
  document.documentElement.dataset.story = story.id;
  if (showMap) {
    syncThemeColor();
    return showMap(root);
  }
  startReader(root, story, stories.length > 1 ? () => navigate(library) : undefined);
}

history.scrollRestoration = 'manual';
addEventListener('popstate', render);
render();
