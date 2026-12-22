import { defineConfig } from 'vite';
// Only the game is built. The other pages (bench, sounds, sheet, celebrations) run from the dev server.
export default defineConfig({ base: './' });
