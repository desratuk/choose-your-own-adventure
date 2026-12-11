import { defineConfig } from 'vite';
import { stories } from './stories';

// Keep the picker in sync with the registered packs without shipping their prose.
const catalog = stories.map(({ id, title, subtitle, revision, start, pages }) => ({
  id, title, subtitle, revision, start,
  pages: pages.map(({ id, era, ending }) => ({ id, era, ending: ending ? true : undefined })),
}));

export type StorySummary = typeof catalog[number];
export default defineConfig({ define: { __STORIES__: JSON.stringify(catalog) } });
