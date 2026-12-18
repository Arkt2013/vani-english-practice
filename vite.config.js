import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Resolve the repository name dynamically for GitHub Pages deployments.
// If GITHUB_REPOSITORY is "username/repo", base becomes "/repo/". Locally or
// without that variable, base falls back to './' so assets always resolve.
const getBase = () => {
  if (process.env.GITHUB_REPOSITORY) {
    const repo = process.env.GITHUB_REPOSITORY.split('/')[1];
    if (repo && !repo.endsWith('.github.io')) {
      return `/${repo}/`;
    }
  }
  return './';
};

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: getBase(),
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
});
