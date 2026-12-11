// Vite can serve these files directly in development. Enumerating keys avoids
// fetching one JS module for each illustration just to discover its URL.
const paths = Object.keys(import.meta.glob(
  ['/stories/*/images/*.{webp,png,jpg,jpeg}', '/stories/*/{cover,library}.webp'],
));
export const files = Object.fromEntries(paths.map(path => [path, import.meta.env.BASE_URL + path.slice(1)]));
