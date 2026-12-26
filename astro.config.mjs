import { defineConfig } from 'astro/config';
import { offlineFiles } from './scripts/offline-files.mjs';

// The deploy workflow passes --site and --base, so no GitHub username is hard-coded here.
export default defineConfig({
  // Without the toolbar, the site looks the same while you develop as it does for visitors.
  devToolbar: { enabled: false },
  integrations: [offlineFiles()],
});
