import { choose, evaluate, getPage, renderText, startState, visibleChoices } from '../engine/engine';
import type { Choice, Page, Story } from '../engine/types';
import { pageHeader, playTransition, previewDestination, syncThemeColor, titleHeader } from './chrome';
import { coverFor, imageFor } from './images';
import { formatText, esc } from './text';
import {
  TEXT_SIZES,
  UNDO_LIMIT,
  changedRun,
  hasTemporaryProgress,
  loadEndings,
  loadEndingText,
  loadRun,
  loadTextSize,
  recordEnding,
  saveRun,
  saveTextSize,
  type Difficulty,
  type Run,
  type Snapshot,
} from './storage';

const DIFFICULTIES: { id: Difficulty; name: string; note: string }[] = [
  { id: 'easy', name: 'Easy', note: 'Undo as many choices as you like.' },
  { id: 'medium', name: 'Medium', note: 'Undo up to your last two choices.' },
  { id: 'hard', name: 'Hard', note: 'No undo. Every choice is final.' },
];

// A partially visible first choice can hide the other options below the bar.
// Only hide the shortcut when the entire group fits on the opening screen.
function updateChoiceJump() {
  const jump = document.querySelector<HTMLButtonElement>('.reader [data-act="jump"]');
  if (!jump) return;
  const choices = document.querySelector('.reader .choices')!.getBoundingClientRect();
  const bar = jump.parentElement!.getBoundingClientRect();
  const showTop = choices.top < bar.top && window.scrollY > 0;
  jump.hidden = choices.bottom <= bar.top && window.scrollY <= 0;
  jump.dataset.target = showTop ? 'top' : 'choices';
  jump.textContent = showTop ? 'Top ↑' : 'Choices ↓';
  jump.setAttribute('aria-label', showTop ? 'Back to top' : 'Jump to choices');
}
const choicePosition = new IntersectionObserver(updateChoiceJump, { rootMargin: '0px 0px -80px', threshold: [0, 1] });
window.addEventListener('resize', updateChoiceJump);

/** Map previews use the normal reader and undo stack, but never read or write a player's run. */
export function startReader(
  root: HTMLElement,
  story: Story,
  chooseAnother?: () => void,
  preview?: { snapshot: Snapshot; exit: () => void },
) {
  root.dataset.textSize = loadTextSize();
  const difficulties = DIFFICULTIES.map((d) => ({ ...d, note: story.difficultyNotes?.[d.id] ?? d.note }));
  const saved = preview ? null : loadRun(story);
  let run: Run | null = preview ? { difficulty: 'easy', current: preview.snapshot, history: [] } : saved?.run ?? null;
  let notice = saved?.notice;
  let busy = false;

  const endings = story.pages.filter((p) => p.ending);
  // Keep historical records in storage, but count only endings in this revision.
  const foundEndings = () => loadEndings(story.id).filter((id) => endings.some((p) => p.id === id));

  function persist() {
    notice = undefined;
    if (!preview) run = saveRun(story.id, run);
  }

  function resumeIfChanged() {
    if (preview) return false;
    const latest = changedRun(story, run);
    if (!latest) return false;
    run = latest;
    notice = 'This adventure changed in another tab. We opened the latest save without applying your last action.';
    showPage();
    return true;
  }

  function firstSnapshot(difficulty: Difficulty): Snapshot {
    const page = getPage(story, story.start);
    return { pageId: page.id, state: startState(story, difficulty), era: page.era, time: page.time ?? '', lastDeparted: null };
  }

  function startRun(difficulty: Difficulty) {
    const start = () => {
      if (resumeIfChanged()) return;
      run = { revision: story.revision ?? 1, difficulty, current: firstSnapshot(difficulty), history: [] };
      persist();
      showPage();
    };
    if (!run || getPage(story, run.current.pageId).ending) return start();

    const dialog = document.createElement('dialog');
    dialog.className = 'sheet';
    dialog.setAttribute('aria-labelledby', 'restart-title');
    dialog.innerHTML = `
      <h2 id="restart-title">Start over?</h2>
      <p>This will replace your progress in <strong>${esc(story.title)}</strong>. You’ll keep the endings you’ve found.</p>
      <button class="btn primary" data-act="cancel">Cancel</button>
      <button class="btn danger" data-act="confirm">Start over</button>`;
    root.append(dialog);
    dialog.querySelector('[data-act="cancel"]')!.addEventListener('click', () => dialog.close());
    dialog.querySelector('[data-act="confirm"]')!.addEventListener('click', () => {
      dialog.close();
      start();
    });
    dialog.addEventListener('close', () => dialog.remove());
    dialog.showModal();
  }

  // ── Title screen ────────────────────────────────────────────
  function showTitle() {
    choicePosition.disconnect();
    delete root.dataset.era;
    document.documentElement.dataset.era = getPage(story, story.start).era;
    syncThemeColor();
    const found = foundEndings().length;
    const finished = run && getPage(story, run.current.pageId).ending;
    const startPage = getPage(story, story.start);
    const cover = coverFor(story.id, startPage.id);
    const header = titleHeader(story, startPage.time);
    window.scrollTo(0, 0);
    root.innerHTML = `
      <div class="title-screen">
        <div class="title-intro">
          ${header || (cover ? `<img class="title-cover" src="${cover}" alt="" loading="lazy" />` : '')}
          <h1 class="title-mark" tabindex="-1">${esc(story.title)}</h1>
          <p class="title-sub">${esc(story.subtitle)}</p>
          <p class="title-blurb">${esc(story.blurb)}</p>
        </div>
        <div class="title-body">
          ${notice ? `<p class="muted" role="status">${esc(notice)}</p>` : ''}
          ${run ? `<button class="btn ${finished ? '' : 'primary'}" data-act="continue">${finished ? 'View your last ending' : 'Continue your adventure'}</button>` : ''}
          <fieldset class="difficulty">
            <legend>${run ? 'Or start again' : 'Choose a difficulty'}</legend>
            ${difficulties.map(
              (d) => `
              <label class="diff">
                <input type="radio" name="difficulty" value="${d.id}" ${d.id === (run?.difficulty ?? 'medium') ? 'checked' : ''} />
                <span><strong>${d.name}</strong> ${esc(d.note)}</span>
              </label>`,
            ).join('')}
          </fieldset>
          <button class="btn ${run && !finished ? '' : 'primary'}" data-act="new">Start a new adventure</button>
          <button class="btn ghost" data-act="endings">Endings found: ${found} of ${endings.length}</button>
          ${chooseAnother ? `<button class="btn ghost" data-act="stories">Choose another story</button>` : ''}
        </div>
      </div>`;
    root.querySelector<HTMLElement>('.title-mark')!.focus({ preventScroll: true });
    const artwork = root.querySelector('.title-cover');
    artwork?.addEventListener('error', () => artwork.remove());
    root.querySelector('[data-act="stories"]')?.addEventListener('click', () => chooseAnother!());
    root.querySelector('[data-act="continue"]')?.addEventListener('click', () => {
      if (!resumeIfChanged()) showPage();
    });
    root.querySelector('[data-act="new"]')!.addEventListener('click', () => {
      const difficulty = (root.querySelector('input[name="difficulty"]:checked') as HTMLInputElement).value as Difficulty;
      startRun(difficulty);
    });
    root.querySelector('[data-act="endings"]')!.addEventListener('click', showEndings);
  }

  function bindIllustration(button: HTMLButtonElement) {
    const image = button.querySelector('img')!;
    const label = button.getAttribute('aria-label')!;
    image.addEventListener('error', () => {
      button.dataset.retry = 'Retry image';
      button.setAttribute('aria-label', `Retry image for ${image.alt}`);
    });
    image.addEventListener('load', () => {
      delete button.dataset.retry;
      button.setAttribute('aria-label', label);
    });
    button.addEventListener('click', () => {
      if (!image.complete) return;
      if (!image.naturalWidth) {
        button.dataset.retry = 'Loading…';
        image.loading = 'eager';
        image.src = image.src;
      } else {
        showIllustration(image.src, image.alt);
      }
    });
  }

  function showIllustration(url: string, title: string) {
    const dialog = document.createElement('dialog');
    dialog.className = 'illustration';
    dialog.setAttribute('aria-label', title);
    dialog.innerHTML = `
      <div class="viewport"><img src="${url}" alt="${esc(title)}" /></div>
      <div class="art-controls">
        <button class="btn small" data-act="zoom" hidden>Full size</button>
        <button class="btn small" data-act="close" autofocus>Close</button>
      </div>`;
    const viewport = dialog.querySelector<HTMLElement>('.viewport')!;
    const zoom = dialog.querySelector<HTMLButtonElement>('[data-act="zoom"]')!;
    const image = viewport.querySelector('img')!;
    function toggleZoom() {
      const full = viewport.classList.toggle('full');
      zoom.textContent = full ? 'Fit to screen' : 'Full size';
      viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2;
      viewport.scrollTop = (viewport.scrollHeight - viewport.clientHeight) / 2;
    }
    zoom.addEventListener('click', toggleZoom);
    dialog.querySelector('[data-act="close"]')!.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
      if (event.target === dialog || event.target === viewport) dialog.close();
    });
    const size = new ResizeObserver(() => {
      zoom.hidden = viewport.clientWidth >= image.naturalWidth && viewport.clientHeight >= image.naturalHeight;
    });
    dialog.addEventListener('close', () => {
      size.disconnect();
      dialog.remove();
    });
    root.append(dialog);
    dialog.showModal();
    image.addEventListener('load', () => {
      if (viewport.clientWidth <= 560 && image.clientWidth < image.naturalWidth) toggleZoom();
      size.observe(viewport);
    }, { once: true });
  }

  // ── Endings gallery ─────────────────────────────────────────
  function showEndings() {
    const found = new Set(foundEndings());
    const dialog = document.createElement('dialog');
    dialog.className = 'sheet gallery-sheet';
    dialog.setAttribute('aria-labelledby', 'gallery-title');
    dialog.innerHTML = `
      <h2 id="gallery-title">Endings found: ${found.size} of ${endings.length}</h2>
      ${found.size ? '' : '<p>Reach an ending to collect its story and illustration here.</p>'}
      <ul class="gallery">
        ${endings.filter((p) => found.has(p.id))
          .map((p) => {
            const img = imageFor(story.id, p.id);
            const caption = `<strong>${esc(p.title)}</strong><em>${endingLabel(p)}</em>`;
            return `<li class="${p.ending!.best ? 'best' : p.ending!.kind}">
              ${img ? `<button class="thumb" data-era="${esc(p.era)}" aria-label="Enlarge ${esc(p.title)}"><img src="${img}" alt="${esc(p.title)}" loading="lazy" /></button>` : ''}
              ${loadEndingText(story.id, p)
                ? `<button class="read-ending" data-read="${esc(p.id)}">${caption}<span>Read ending →</span></button>`
                : `<span>${caption}<small>Reach this ending again to save its text.</small></span>`}
            </li>`;
          })
          .join('')}
      </ul>
      <button class="btn" data-act="close">Close</button>`;
    root.append(dialog);
    dialog.querySelectorAll<HTMLButtonElement>('[data-read]').forEach(button => {
      button.addEventListener('click', () => {
        const page = getPage(story, button.dataset.read!);
        const text = loadEndingText(story.id, page);
        if (text) showCollectedEnding(page, text);
      });
    });
    dialog.querySelectorAll<HTMLButtonElement>('.thumb').forEach(bindIllustration);
    dialog.querySelector('[data-act="close"]')!.addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => dialog.remove());
    dialog.showModal();
  }

  function showCollectedEnding(page: Page, text: string[]) {
    const dialog = document.createElement('dialog');
    dialog.className = 'sheet ending-sheet';
    dialog.setAttribute('aria-labelledby', 'collected-title');
    dialog.innerHTML = `
      <article class="story" tabindex="0" autofocus>
        <h2 id="collected-title">${esc(page.title)}</h2>
        <p class="ending-kind">${endingLabel(page)}</p>
        ${text.map(t => `<p>${formatText(t)}</p>`).join('')}
      </article>
      <button class="btn" data-act="close">Back to endings</button>`;
    root.append(dialog);
    dialog.querySelector('button')!.addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => dialog.remove());
    dialog.showModal();
  }

  // ── Menu ────────────────────────────────────────────────────
  function showMenu() {
    const dialog = document.createElement('dialog');
    dialog.className = 'sheet';
    dialog.setAttribute('aria-labelledby', 'menu-title');
    const saveNote = hasTemporaryProgress(story.id) ? 'Progress is temporary and will be lost on reload.' : 'Your progress saves automatically.';
    const diff = difficulties.find((d) => d.id === run!.difficulty)!;
    dialog.innerHTML = `
      <h2 id="menu-title">Paused</h2>
      <p class="muted">Difficulty: <strong>${diff.name}</strong>. ${esc(diff.note)} ${saveNote}</p>
      <fieldset class="text-size">
        <legend>Text size</legend>
        ${TEXT_SIZES.map(size => `<label><input type="radio" name="text-size" value="${size}" ${size === root.dataset.textSize ? 'checked' : ''} />${size}</label>`).join('')}
      </fieldset>
      <button class="btn primary" data-act="resume" autofocus>Keep playing</button>
      <button class="btn" data-act="endings">Endings found: ${foundEndings().length} of ${endings.length}</button>
      <button class="btn" data-act="title">Back to the title screen</button>
      ${chooseAnother ? '<button class="btn" data-act="stories">Choose another story</button>' : ''}
      <button class="btn danger" data-act="restart">Restart from the beginning</button>`;
    root.append(dialog);
    dialog.querySelectorAll<HTMLInputElement>('[name="text-size"]').forEach((input, i) => {
      input.addEventListener('change', () => {
        const atEnd = window.scrollY > 0 && window.scrollY + innerHeight >= document.documentElement.scrollHeight - 1;
        const anchor = Array.from(root.querySelectorAll('.story > p, .choice')).find(el => el.getBoundingClientRect().bottom > 0);
        const before = anchor?.getBoundingClientRect().top;
        root.dataset.textSize = TEXT_SIZES[i];
        saveTextSize(TEXT_SIZES[i]);
        if (atEnd) window.scrollTo(0, document.documentElement.scrollHeight);
        else if (anchor && before !== undefined) window.scrollBy(0, anchor.getBoundingClientRect().top - before);
      });
    });
    const on = (act: string, fn: () => void) =>
      dialog.querySelector(`[data-act="${act}"]`)!.addEventListener('click', () => {
        dialog.close();
        fn();
      });
    on('resume', () => {});
    on('endings', showEndings);
    on('title', showTitle);
    if (chooseAnother) on('stories', chooseAnother);
    on('restart', () => startRun(run!.difficulty));
    dialog.addEventListener('close', () => dialog.remove());
    dialog.showModal();
  }

  // ── Page ────────────────────────────────────────────────────
  function showPage() {
    choicePosition.disconnect();
    const snap = run!.current;
    const page = getPage(story, snap.pageId);
    root.dataset.era = page.era;
    document.documentElement.dataset.era = page.era;
    syncThemeColor();
    const text = renderText(story, page, snap.state);
    if (page.ending && !preview) recordEnding(story.id, page.id, text);

    const paragraphs = text.map(t => `<p>${formatText(t)}</p>`).join('');
    const choices = visibleChoices(page, snap.state);
    const clock = story.clock && evaluate(story.clock.visibleWhen, snap.state) ? story.clock : null;
    const undoLeft = Math.min(run!.history.length, UNDO_LIMIT[run!.difficulty]);
    const img = imageFor(story.id, page.id);

    window.scrollTo(0, 0);
    root.innerHTML = `
      <div class="reader${story.ui?.header === 'time-circuits' ? ' time-circuits' : ''}">
        <div class="side">
          <header class="dash">
            ${pageHeader(story, snap, clock ? (snap.state[clock.flag] as number) : null)}
          </header>
          <figure class="art" data-page="${esc(page.id)}" data-era="${esc(page.era)}">
            ${img ? `<button class="enlarge" aria-label="Enlarge illustration for ${esc(page.title)}">
              <img src="${img}" alt="${esc(page.title)}" /><span>Enlarge</span>
            </button>` : placeholder(page)}
          </figure>
        </div>
        <main class="page" id="page">
          <article class="story">
            <h1 class="page-title" tabindex="-1">${esc(page.title)}</h1>
            ${notice ? `<p class="muted" role="status">${esc(notice)}</p>` : ''}
            ${paragraphs}
            ${page.ending ? endingCard(page) : choiceList(choices, snap.era)}
          </article>
        </main>
        <nav class="bar" aria-label="Reading controls">
          ${
            UNDO_LIMIT[run!.difficulty] > 0
              ? `<button class="btn small" data-act="undo" ${undoLeft ? '' : 'disabled'}>Undo${
                  run!.difficulty === 'medium' ? ` (${undoLeft} left)` : ''
                }</button>`
              : `<span class="muted small">Hard mode: no undo</span>`
          }
          ${preview ? '<span class="muted small">Preview</span>' :
            hasTemporaryProgress(story.id) ? '<span class="save-warning" role="status">Unsaved · lost on reload</span>' :
            page.ending ? '' : '<button class="btn small jump" data-act="jump" hidden></button>'}
          <button class="btn small" data-act="menu">${preview ? 'Back to map' : 'Menu'}</button>
        </nav>
      </div>`;

    root.querySelector<HTMLElement>('.page-title')!.focus({ preventScroll: true });
    if (img) bindIllustration(root.querySelector<HTMLButtonElement>('.enlarge')!);
    root.querySelectorAll<HTMLButtonElement>('.choice').forEach((btn, i) => {
      const choice = choices[i];
      const target = getPage(story, choice.to);
      if (target.era !== snap.era) {
        const preview = () => previewDestination(story, root, target.time ?? null);
        const clear = () => previewDestination(story, root, null);
        btn.addEventListener('pointerenter', preview);
        btn.addEventListener('focus', preview);
        btn.addEventListener('pointerleave', clear);
        btn.addEventListener('blur', clear);
      }
      btn.addEventListener('click', () => pick(choice));
    });
    const jump = root.querySelector<HTMLButtonElement>('[data-act="jump"]');
    if (jump) {
      const group = root.querySelector<HTMLElement>('.choices')!;
      choicePosition.observe(group);
      jump.addEventListener('click', () => {
        if (jump.dataset.target === 'top') {
          window.scrollTo(0, 0);
          root.querySelector<HTMLElement>('.page-title')!.focus({ preventScroll: true });
        } else {
          group.scrollIntoView({ block: 'start' });
          group.focus({ preventScroll: true });
        }
      });
    }
    root.querySelector('[data-act="undo"]')?.addEventListener('click', undo);
    root.querySelector('[data-act="menu"]')!.addEventListener('click', preview?.exit ?? showMenu);
    root.querySelector('[data-act="again"]')?.addEventListener('click', showTitle);
    root.querySelector('[data-act="gallery"]')?.addEventListener('click', showEndings);
  }

  async function pick(choice: Choice) {
    if (busy || resumeIfChanged()) return;
    busy = true;
    const prev = run!.current;
    const target = getPage(story, choice.to);
    const travelling = target.era !== prev.era;
    const time = target.time ?? prev.time;
    const next: Snapshot = {
      pageId: target.id,
      state: choose(story, prev.state, choice),
      era: target.era,
      time,
      lastDeparted: travelling ? prev.time : prev.lastDeparted,
    };
    const limit = UNDO_LIMIT[run!.difficulty];
    run!.history = limit ? [...run!.history, prev].slice(-limit) : [];
    run!.current = next;
    persist();
    if (travelling) {
      // Only request the destination the player actually chose.
      const art = imageFor(story.id, target.id);
      if (art) new Image().src = art;
      root.inert = true;
      await playTransition(story, root, time);
      if (!root.isConnected) return;
      root.inert = false;
    }
    busy = false;
    showPage();
  }

  function undo() {
    if (busy || !run!.history.length || resumeIfChanged()) return;
    run!.current = run!.history[run!.history.length - 1];
    run!.history = run!.history.slice(0, -1);
    persist();
    showPage();
  }

  function choiceList(choices: Choice[], era: string) {
    return `<div class="choices" role="group" aria-label="Choices" tabindex="-1">${choices
      .map((c) => {
        const target = getPage(story, c.to);
        const travel = target.era !== era;
        const destination = story.ui?.header === 'time-circuits' ? target.era : story.eras[target.era].label;
        return `<button class="choice${travel ? ' travel' : ''}">
          ${travel && story.ui?.eraBadges ? `<span class="to-era">${esc(destination)}</span>` : ''}
          <span>${esc(c.text)}</span>
        </button>`;
      })
      .join('')}</div>`;
  }

  function endingCard(page: Page) {
    return `
      <section class="ending-card ${page.ending!.kind}${page.ending!.best ? ' best' : ''}">
        <p class="stamp">${endingLabel(page)}</p>
        <p class="the-end">The end</p>
        ${preview ? '<p class="muted">Previews don’t count towards your collection.</p>' : `
        <p class="muted">You’ve found ${foundEndings().length} of ${endings.length} endings.</p>
        <button class="btn primary" data-act="again">Play again</button>
        <button class="btn" data-act="gallery">See your endings</button>`}
      </section>`;
  }

  if (run) showPage();
  else showTitle();
}

function endingLabel(page: Page) {
  if (page.ending!.best) return 'Best ending';
  return page.ending!.kind === 'good' ? 'Good ending' : 'Bad ending';
}

function placeholder(page: Page) {
  // Drawn stand-in until real art lands in stories/<id>/images/<PAGE_ID>.webp
  return `<div class="placeholder" role="img" aria-label="Illustration to come">
    <svg viewBox="0 0 120 90" aria-hidden="true">
      <rect x="6" y="6" width="108" height="78" rx="6" />
      <circle class="hand" cx="84" cy="30" r="9" />
      <path d="M14 76 L44 42 L62 62 L76 50 L106 76" />
    </svg>
    <span>${esc(page.title)}</span>
  </div>`;
}
