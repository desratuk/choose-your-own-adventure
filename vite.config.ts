import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import { stories } from './stories';
import { checkStories } from './scripts/check-story';
import { checkStory } from './src/engine/check';

// Keep the picker in sync with the registered packs without shipping their prose.
const catalog = stories.map(({ id, title, subtitle, revision, start, flags, pages }) => ({
  id, title, subtitle, revision, start, flags,
  pages: pages.map(({ id, era, ending }) => ({ id, era, ending: ending ? true : undefined })),
}));

export type StorySummary = typeof catalog[number];
export default defineConfig(({ command }) => {
  // Run the same checks as the CLI once per build. In development only check a
  // story when its map is requested. Neither path builds a graph in the browser.
  const reports = command === 'build' ? checkStories() : undefined;
  return {
    base: './',
    resolve: command === 'serve' ? { alias: { './image-files': resolve(import.meta.dirname, 'src/reader/image-files.dev.ts') } } : {},
    define: { __STORIES__: JSON.stringify(catalog) },
    plugins: [{
      name: 'story-map-reports',
      load(id: string) {
        const match = id.match(/\/stories\/([^/]+)\/story\.ts\?map-report(?:&|$)/);
        if (!match) return;
        const story = stories.find(s => s.id === match[1]);
        if (!story) return 'export default null';
        const { errors, warnings, stats, samples, sampleRoutes } = reports?.get(story.id) ?? checkStory(story);
        return `export default ${JSON.stringify({ errors, warnings, stats, samples, sampleRoutes })}`;
      },
    }],
  };
});
