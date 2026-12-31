import { defineConfig } from 'vite';

// Using Vite's built-in esbuild automatic JSX transform because the pre-existing
// @vitejs/plugin-react@6.4.0 targets Vite 7+/8+ (./internal export mismatch with Vite 6).
// Replace with @vitejs/plugin-react@^4.3.4 if React Fast Refresh HMR is desired.
export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  esbuild: {
    jsx: 'automatic',
  },
  build: {
    target: 'es2020',
    sourcemap: false,
  },
});
