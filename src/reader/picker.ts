import type { StorySummary } from '../../vite.config';
import { coverFor, imageFor } from './images';
import { loadEndings, loadRun } from './storage';
import { esc } from './text';

/** Front page when more than one story is installed: one card per story. */
export function startPicker(root: HTMLElement, stories: StorySummary[], open: (story: StorySummary) => void) {
  delete document.documentElement.dataset.story;
  delete document.documentElement.dataset.era;
  document.title = 'Choose your adventure';
  const cards = stories.map((story, i) => {
    const saved = loadRun(story.id);
    const current = saved && (saved.revision ?? 1) === (story.revision ?? 1)
      ? story.pages.find((p) => p.id === saved.current.pageId)
      : undefined;
    const page = current ?? story.pages.find((p) => p.id === story.start)!;
    const cover = current ? imageFor(story.id, page.id) : coverFor(story.id, story.start);
    const endings = story.pages.filter((p) => p.ending);
    const collected = loadEndings(story.id);
    const found = endings.filter((p) => collected.includes(p.id)).length;
    return {
      inProgress: !!current && !current.ending,
      html: `<li>
        <button class="story-card" data-story="${esc(story.id)}" data-era="${esc(page.era)}" data-i="${i}">
          <span class="story-cover">
            ${cover ? `<img src="${cover}" alt="" loading="lazy" />` : ''}
            ${current ? `<span class="resume">${current.ending ? 'View ending' : 'Continue'}</span>` : ''}
          </span>
          <span class="story-info">
            <strong>${esc(story.title)}</strong>
            <em>${esc(story.subtitle)}</em>
            <small>${story.pages.length} pages · ${found ? `${found} of ${endings.length} endings found` : `${endings.length} endings`}</small>
          </span>
        </button>
      </li>`,
    };
  });
  cards.sort((a, b) => Number(b.inProgress) - Number(a.inProgress));
  root.innerHTML = `
    <main class="picker">
      <h1 class="picker-title">Choose your adventure</h1>
      <ul class="picker-list">${cards.map((card) => card.html).join('')}</ul>
    </main>`;
  window.scrollTo(0, 0);
  root.querySelectorAll<HTMLButtonElement>('.story-card').forEach((card) =>
    card.addEventListener('click', () => open(stories[Number(card.dataset.i)])),
  );
}
