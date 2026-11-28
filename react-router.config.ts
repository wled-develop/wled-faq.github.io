import type { Config } from '@react-router/dev/config';
import { prerenderPaths } from './src/core/paths';
import { basePath } from './src/shared/basePath';

/**
 * Static site (FAQ-01, E1): every page is prerendered to HTML at build time, no runtime server.
 * scripts/flatten-html.mjs then turns "de/x.html/index.html" into "de/x.html" (old URLs).
 */
export default {
  appDirectory: 'src/app',
  buildDirectory: 'build',
  ssr: false,
  // same base path as vite.config.ts (G-39): "/" in production, "/<repo>/" in a preview
  basename: basePath(process.env.BASE_PATH),
  prerender: { paths: prerenderPaths(), concurrency: 4 },
} satisfies Config;
