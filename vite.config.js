import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// For GitHub Pages: base should be /vani-english-practice/
// For local development: use ./ for relative paths
const getBase = () => {
  const repoName = 'vani-english-practice';
  if (process.env.GITHUB_PAGES || process.env.VITE_DEPLOYMENT === 'github') {
    return `/${repoName}/`;
  }
  // Check if GITHUB_REPOSITORY is set (GitHub Actions environment)
  if (process.env.GITHUB_REPOSITORY) {
    const parts = process.env.GITHUB_REPOSITORY.split('/');
    const repo = parts[1];
    // Check if it's a user/org repo (username/repo-name format)
    if (repo && parts.length === 2 && !repo.includes('.')) {
      return `/${repo}/`;
    }
  }
  // Default to repository name for GitHub Pages
  return `/${repoName}/`;
};

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: getBase(),
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
});
