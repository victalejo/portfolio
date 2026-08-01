import { defineConfig, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

const google = fontProviders.google();

export default defineConfig({
  site: 'https://victorcano.dev',
  integrations: [mdx(), sitemap()],

  // Self-hosted at build time: no render-blocking request to fonts.googleapis.com,
  // automatic size-adjust fallbacks (no layout shift), no third-party tracking.
  fonts: [
    {
      name: 'Bricolage Grotesque',
      cssVariable: '--font-display',
      provider: google,
      weights: [700],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
    {
      name: 'Newsreader',
      cssVariable: '--font-body',
      provider: google,
      weights: [400, 500],
      styles: ['normal', 'italic'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['Georgia', 'serif'],
    },
    {
      name: 'JetBrains Mono',
      cssVariable: '--font-mono',
      provider: google,
      weights: [400, 500],
      styles: ['normal'],
      subsets: ['latin', 'latin-ext'],
      fallbacks: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
    },
  ],

  markdown: {
    // Dual theme: Shiki emits --shiki-dark vars, activated in global.css.
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
