// Vite emits the full content-hashed URLs into the production bundle.
export const files = import.meta.glob<string>(
  ['/stories/*/images/*.{webp,png,jpg,jpeg}', '/stories/*/{cover,library}.webp'],
  { eager: true, query: '?url', import: 'default' },
);
