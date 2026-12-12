import type { CheckReport } from '../engine/check';
import { getPage, imagePrompt } from '../engine/engine';
import { describeCond as cond, describeEffects as effects } from '../engine/describe';
import type { Page, Story } from '../engine/types';
import { startReader } from './app';
import { syncThemeColor } from './chrome';
import { imageFor } from './images';
import { esc } from './text';

// Author view (?map): every page laid out by depth from the start, links between them,
// the checker's report, and each page's logic. Contains spoilers by design.

const W = 156;
const H = 46;
const GX = 64;
const GY = 18;

type MapReport = Omit<CheckReport, 'arrivals'>;
const reports = import.meta.glob<MapReport>('../../stories/*/story.ts', { import: 'default', query: '?map-report' });

export async function loadMap(story: Story) {
  const report = await reports[`../../stories/${story.id}/story.ts`]();
  return (root: HTMLElement) => startMap(root, story, report);
}

function startMap(root: HTMLElement, story: Story, report: MapReport) {
  const backLink = `<a data-route href="?story=${encodeURIComponent(story.id)}">Back to the game</a> · <a data-route href="?map">Story maps</a>`;
  if (report.errors.length && !report.stats.states) {
    root.innerHTML = `<main class="map-head"><h1>${esc(story.title)}: map unavailable</h1>
      ${backLink}<ul>${report.errors.map(e => `<li>${esc(e)}</li>`).join('')}</ul></main>`;
    return;
  }

  // Depth = shortest distance from the start page.
  const depth = new Map<string, number>([[story.start, 0]]);
  const queue = [story.start];
  while (queue.length) {
    const id = queue.shift()!;
    for (const c of getPage(story, id).choices ?? []) {
      if (!depth.has(c.to)) {
        depth.set(c.to, depth.get(id)! + 1);
        queue.push(c.to);
      }
    }
  }
  const columns: Page[][] = [];
  for (const p of story.pages) (columns[depth.get(p.id) ?? columns.length] ??= []).push(p);
  const pos = new Map<string, { x: number; y: number; column: number; row: number }>();
  columns.forEach((pages, column) => pages.forEach((p, row) => pos.set(p.id, {
    x: 20 + column * (W + GX), y: 20 + row * (H + GY), column, row,
  })));
  const width = 40 + columns.length * (W + GX);
  const height = 40 + Math.max(...columns.map((c) => c.length)) * (H + GY);

  const edges = story.pages.flatMap((p) =>
    (p.choices ?? []).map((c) => {
      const a = pos.get(p.id)!;
      const b = pos.get(c.to)!;
      const x1 = a.x + W;
      const y1 = a.y + H / 2;
      const x2 = b.x;
      const y2 = b.y + H / 2;
      const back = x2 <= x1;
      const d = back
        ? `M${x1},${y1} C${x1 + 60},${y1 - 80} ${x2 - 60},${y2 - 80} ${x2},${y2}`
        : `M${x1},${y1} C${(x1 + x2) / 2},${y1} ${(x1 + x2) / 2},${y2} ${x2},${y2}`;
      return `<path data-from="${esc(p.id)}" d="${d}" class="${c.if ? 'cond' : ''}${back ? ' back' : ''}" />`;
    }),
  );
  const nodes = story.pages.map((p) => {
    const { x, y } = pos.get(p.id)!;
    const cls = p.ending ? `ending ${p.ending.kind}` : '';
    return `<g class="node ${cls}" data-era="${esc(p.era)}" data-id="${esc(p.id)}" role="button"
              aria-label="${esc(p.id)} ${esc(p.title)}" aria-pressed="false" tabindex="-1" transform="translate(${x},${y})">
      <title>${esc(p.title)}</title>
      <rect width="${W}" height="${H}" rx="6" />
      <text x="10" y="18" class="id">${esc(p.id)}</text>
      <text x="10" y="35">${esc(p.title.length > 17 ? p.title.slice(0, 16) + '…' : p.title)}</text>
    </g>`;
  });

  const { stats } = report;
  root.innerHTML = `
    <div class="map">
      <header class="map-head">
        <label class="map-jump">Jump to page
          <select>
            ${story.pages.map(p => `<option value="${esc(p.id)}">${esc(p.id)} · ${esc(p.title)}</option>`).join('')}
          </select>
        </label>
        <h1 tabindex="-1">${esc(story.title)}: story map</h1>
        <p>${stats.pages} pages, ${stats.endingsReached} of ${stats.endings} endings reachable, ${stats.states.toLocaleString()} page/state combinations, ${
          stats.paths?.toLocaleString() ?? 'cyclic'
        } playthroughs.
        ${report.errors.length ? `<strong class="bad">${report.errors.length} errors</strong>` : '<strong class="good">Every reachable state has a route to an ending.</strong>'}
        Dashed links are conditional. <span class="map-keys">Use the arrow keys on a scene to move around.</span> ${backLink}</p>
        ${report.errors.length || report.warnings.length ? `<ul class="issues">${[...report.errors, ...report.warnings].slice(0, 50).map((e) => `<li>${esc(e)}</li>`).join('')}</ul>` : ''}
      </header>
      <div class="map-body">
        <div class="map-canvas"><svg width="${width}" height="${height}">${edges.join('')}${nodes.join('')}</svg></div>
        <aside class="map-detail" aria-label="Page details"></aside>
      </div>
    </div>`;

  const map = root.querySelector<HTMLElement>('.map')!;
  const canvas = map.querySelector<HTMLElement>('.map-canvas')!;
  const paths = canvas.querySelectorAll<SVGPathElement>('path');
  const detail = map.querySelector<HTMLElement>('.map-detail')!;
  const jump = map.querySelector('select')!;
  const nodesById = new Map(Array.from(map.querySelectorAll<SVGGElement>('.node'), node => [node.dataset.id!, node]));
  let selected: SVGGElement | undefined;
  // Keep the scene in view when rotating a phone, without scrolling the document.
  function revealSelection() {
    if (!selected || !canvas.isConnected) return;
    const { x, y } = pos.get(selected.dataset.id!)!;
    canvas.scrollLeft = x + (W - canvas.clientWidth) / 2;
    canvas.scrollTop = y + (H - canvas.clientHeight) / 2;
  }
  new ResizeObserver(revealSelection).observe(canvas);
  const select = (id: string) => {
    const page = getPage(story, id);
    const img = imageFor(story.id, id);
    const route = report.sampleRoutes[id];
    jump.value = id;
    if (selected) {
      selected.setAttribute('aria-pressed', 'false');
      selected.tabIndex = -1;
    }
    selected = nodesById.get(id)!;
    selected.setAttribute('aria-pressed', 'true');
    selected.tabIndex = 0;
    paths.forEach(path => path.classList.toggle('outgoing', path.dataset.from === id));
    revealSelection();
    detail.scrollTop = 0;
    detail.innerHTML = `
      <h2 tabindex="-1">${esc(page.id)} · ${esc(page.title)}</h2>
      <div class="map-preview">
        ${img ? `<img class="map-art" src="${img}" alt="" />` : ''}
        ${report.samples[id] ? '<button class="btn primary" data-play>Preview from here</button>' : ''}
      </div>
      <p class="muted">Era ${esc(page.era)}${page.time ? `, ${esc(page.time)}` : ''}${page.ending ? `, ${page.ending.best ? 'best' : page.ending.kind} ending` : ''}</p>
      ${route ? `<details><summary>Example route</summary><p>${route.map(esc).join(' → ')}</p></details>` : ''}
      ${page.onEnter ? `<p><strong>On enter:</strong> ${esc(effects(page.onEnter))}</p>` : ''}
      ${page.choices ? `<h3>Choices</h3><ol>${page.choices.map((c) => `<li><a href="#" data-go="${esc(c.to)}">${esc(c.to)}</a> ${esc(c.text)}${c.if ? `<br><code>if ${esc(cond(c.if))}</code>` : ''}${c.set || c.add ? `<br><code>${esc(effects(c))}</code>` : ''}</li>`).join('')}</ol>` : ''}
      <h3>Text</h3>
      ${page.text.map((t) => (typeof t === 'string' ? `<p>${esc(t)}</p>` : `<p><code>if ${esc(cond(t.if))}</code><br>${esc(t.text)}${t.else ? `<br><code>else</code><br>${esc(t.else)}` : ''}</p>`)).join('')}
      <details><summary>Image prompt</summary><pre>${esc(imagePrompt(story, page))}</pre></details>`;
    const artwork = detail.querySelector('.map-art');
    artwork?.addEventListener('error', () => artwork.remove());
    detail.querySelectorAll<HTMLAnchorElement>('[data-go]').forEach((a) =>
      a.addEventListener('click', (e) => {
        e.preventDefault();
        select(a.dataset.go!);
        detail.querySelector('h2')!.focus({ preventScroll: true });
      }),
    );
    const play = detail.querySelector<HTMLButtonElement>('[data-play]');
    play?.addEventListener('click', () => {
      let time = '';
      let lastDeparted: string | null = null;
      let era = getPage(story, story.start).era;
      for (const step of route) {
        const scene = getPage(story, step);
        if (scene.era !== era) lastDeparted = time;
        time = scene.time ?? time;
        era = scene.era;
      }
      startReader(root, story, undefined, {
        snapshot: { pageId: id, state: report.samples[id], era, time, lastDeparted },
        exit: () => {
          delete root.dataset.era;
          delete document.documentElement.dataset.era;
          syncThemeColor();
          root.replaceChildren(map);
          revealSelection();
          play.focus();
        },
      });
    });
  };
  jump.addEventListener('change', () => select(jump.value));
  for (const [id, node] of nodesById) {
    node.addEventListener('click', () => select(id));
    node.addEventListener('keydown', (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        return select(id);
      }
      let { column, row } = pos.get(id)!;
      if (event.key === 'ArrowLeft') column--;
      else if (event.key === 'ArrowRight') column++;
      else if (event.key === 'ArrowUp') row--;
      else if (event.key === 'ArrowDown') row++;
      else return;
      event.preventDefault();
      const pages = columns[column];
      if (!pages || row < 0) return;
      const next = pages[Math.min(row, pages.length - 1)];
      if (next.id === id) return;
      select(next.id);
      selected!.focus({ preventScroll: true });
    });
  }
  select(story.start);
  map.querySelector('h1')!.focus({ preventScroll: true });
}
