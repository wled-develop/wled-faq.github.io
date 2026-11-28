import { index, route, type RouteConfig } from '@react-router/dev/routes';

/** URL scheme: see src/core/paths.ts */
export default [
  index('routes/start.tsx'),
  route('404.html', 'routes/not-found.tsx'),
  route('sitemap.xml', 'routes/sitemap.ts'),
  route('robots.txt', 'routes/robots.ts'),
  route('search/:file', 'routes/search-index.ts'),
  route(':alias', 'routes/root-alias.tsx'),
  route(':lang/:page', 'routes/page.tsx'),
] satisfies RouteConfig;
