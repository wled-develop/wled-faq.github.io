import { reactRouter } from '@react-router/dev/vite';
import { defineConfig } from 'vite';
import { basePath } from './src/shared/basePath';

/** "/" in production, "/<repo>/" for previews (G-39, BASE_PATH from the deploy workflow). */
const BASE = basePath(process.env.BASE_PATH);

export default defineConfig({
  plugins: [reactRouter()],
  base: BASE,
  build: { target: 'es2022' },
  css: {
    preprocessorOptions: { scss: { quietDeps: true, silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'if-function'] } },
  },
});
