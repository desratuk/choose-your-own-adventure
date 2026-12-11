import type { StorySummary } from '../../vite.config';
import { coverFor, imageFor, thumbnailFor } from './images';
import { loadEndings, loadRun } from './storage';
import { esc } from './text';

/** Front page when more than one story is installed: one card per story. */
export function startPicker(root: HTMLElement, stories: StorySummary[], map: boolean, previous?: string) {
  document.title = map ? 'Story maps' : 'Choose your adventure';
  const cards = stories.map(story => {
    const run = map ? null : loadRun(story).run;
    const current = run && story.pages.find(p => p.id === run.current.pageId);
    const page = current ?? story.pages.find((p) => p.id === story.start)!;
    const full = coverFor(story.id, story.start);
    const thumbnail = thumbnailFor(story.id);
    const cover = current ? imageFor(story.id, page.id) : thumbnail ?? full;
    const fallback = current ? thumbnail ?? full : full;
    const endings = story.pages.filter((p) => p.ending);
    const collected = map ? [] : loadEndings(story.id);
    const found = endings.filter((p) => collected.includes(p.id)).length;
    return {
      recent: current && !current.ending ? run?.savedAt ?? 1 : 0,
      html: `<li>
        <a class="story-card" data-route href="?story=${encodeURIComponent(story.id)}${map ? '&amp;map' : ''}"
          data-story="${esc(story.id)}" data-era="${esc(page.era)}">
          <span class="story-cover">
            ${cover ? `<img src="${cover}" ${fallback && fallback !== cover ? `data-fallback="${fallback}"` : ''} width="600" height="400" alt="" loading="lazy" />` : ''}
            ${current ? `<span class="resume">${current.ending ? 'View ending' : 'Continue'}</span>` : ''}
          </span>
          <span class="story-info">
            <strong>${esc(story.title)}</strong>
            <em>${esc(story.subtitle)}</em>
            <small>${story.pages.length} pages<span aria-hidden="true"> · </span>
              ${found ? `${found} of ${endings.length} endings found` : `${endings.length} endings`}</small>
          </span>
        </a>
      </li>`,
    };
  });
  cards.sort((a, b) => b.recent - a.recent);
  root.innerHTML = `
    <main class="picker">
      <h1 class="picker-title" tabindex="-1">${document.title}</h1>
      ${map ? `<p>These maps reveal all scenes and endings. <a data-route href="${esc(location.pathname)}">Back to the library</a></p>` : ''}
      <ul class="picker-list">${cards.map((card) => card.html).join('')}</ul>
    </main>`;
  root.querySelectorAll<HTMLImageElement>('.story-cover img').forEach(image => {
    image.addEventListener('error', () => {
      if (!image.dataset.fallback) return image.remove();
      image.src = image.dataset.fallback;
      delete image.dataset.fallback;
    });
  });
  const card = Array.from(root.querySelectorAll<HTMLAnchorElement>('.story-card')).find(c => c.dataset.story === previous);
  if (card) card.focus();
  else root.querySelector('h1')!.focus({ preventScroll: true });
}
