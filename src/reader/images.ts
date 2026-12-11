import { coverPages } from './covers';

// Illustrations are picked up by filename: stories/<story-id>/images/<PAGE_ID>.(webp|png|jpg|jpeg)
const files = import.meta.glob('../../stories/*/images/*.{webp,png,jpg,jpeg}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const byPage = new Map<string, string>();
for (const [path, url] of Object.entries(files)) {
  const m = path.match(/stories\/([^/]+)\/images\/([^/.]+)\./);
  if (m) byPage.set(`${m[1]}/${m[2]}`, url);
}

export const imageFor = (storyId: string, pageId: string) => byPage.get(`${storyId}/${pageId}`);

// Cover art is separate from the first scene. Saved games always show the actual page.
const artwork = import.meta.glob<string>('../../stories/*/{cover,library}.webp', {
  eager: true, query: '?url', import: 'default',
});
export const coverFor = (id: string, start: string) =>
  artwork[`../../stories/${id}/cover.webp`] ?? imageFor(id, coverPages[id] ?? start);

export const thumbnailFor = (id: string) => artwork[`../../stories/${id}/library.webp`];
