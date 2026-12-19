import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Resolve the repository name dynamically for GitHub Pages deployments.
// GITHUB_REPOSITORY is "username/repo-name", base becomes "/repo-name/"
// Locally without this env var, base defaults to '/' for proper relative paths
const getBase = () => {
  if (process.env.GITHUB_REPOSITORY) {
    const parts = process.env.GITHUB_REPOSITORY.split('/');
    const repo = parts[1];
    // Check if it's a user/org repo (username/repo-name format)
    if (repo && parts.length === 2 && !repo.includes('.')) {
      return `/${repo}/`;
    }
  }
  return '/';
};

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: getBase(),
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
});
