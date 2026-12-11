import { coverPages } from './covers';
import { files } from './image-files';

const byPage = new Map<string, string>();
for (const [path, url] of Object.entries(files)) {
  const m = path.match(/stories\/([^/]+)\/images\/([^/.]+)\./);
  if (m) byPage.set(`${m[1]}/${m[2]}`, url);
}

export const imageFor = (storyId: string, pageId: string) => byPage.get(`${storyId}/${pageId}`);

// Cover art is separate from the first scene. Saved games always show the actual page.
export const coverFor = (id: string, start: string) =>
  files[`/stories/${id}/cover.webp`] ?? imageFor(id, coverPages[id] ?? start);

export const thumbnailFor = (id: string) => files[`/stories/${id}/library.webp`];
