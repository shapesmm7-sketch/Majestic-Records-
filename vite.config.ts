import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

const DEFAULT_SITE_URL = 'https://majesticrecords.briivu.com';

function resolveSiteUrl(rootDir: string): string {
  const envUrl = process.env.SITE_URL?.trim().replace(/\/+$/, '');
  if (envUrl && /^https?:\/\//i.test(envUrl)) {
    return envUrl;
  }

  const cnamePath = path.resolve(rootDir, 'CNAME');
  if (fs.existsSync(cnamePath)) {
    const rawCname = fs
      .readFileSync(cnamePath, 'utf-8')
      .split(/\r?\n/)
      .map((line) => line.trim())
      .find((line) => line.length > 0 && !line.startsWith('#'));

    if (rawCname) {
      const normalized = /^https?:\/\//i.test(rawCname)
        ? rawCname
        : `https://${rawCname}`;
      return normalized.replace(/\/+$/, '');
    }
  }

  return DEFAULT_SITE_URL;
}

export default defineConfig(() => {
  const rootDir = import.meta.dirname;
  const siteUrl = resolveSiteUrl(rootDir);

  return {
    base: './',
    plugins: [
      react(),
      tailwindcss(),
      // Synchronizes index.html, robots.txt, and sitemap.xml with the active custom domain
      // from SITE_URL or CNAME during build.
      {
        name: 'dynamic-seo-files',
        transformIndexHtml(html: string): string {
          return html.replaceAll(DEFAULT_SITE_URL, siteUrl);
        },
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          if (!fs.existsSync(distDir)) {
            return;
          }

          const robotsTxt = [
            'User-agent: *',
            'Allow: /',
            '',
            'User-agent: Googlebot',
            'Allow: /',
            '',
            `Sitemap: ${siteUrl}/sitemap.xml`,
            '',
          ].join('\n');

          const today = new Date().toISOString().slice(0, 10);
          const sitemapXml = [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
            '  <url>',
            `    <loc>${siteUrl}/</loc>`,
            `    <lastmod>${today}</lastmod>`,
            '    <changefreq>weekly</changefreq>',
            '    <priority>1.0</priority>',
            '  </url>',
            '</urlset>',
            '',
          ].join('\n');

          fs.writeFileSync(path.resolve(distDir, 'robots.txt'), robotsTxt, 'utf-8');
          fs.writeFileSync(path.resolve(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(rootDir, 'dist');
          const srcAssets = path.resolve(rootDir, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    // Pre-bundle pre-installed React hook libraries at boot so lazy discovery
    // with HMR disabled cannot split React across mismatched .vite/deps hashes.
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'lucide-react'],
    },
    resolve: {
      dedupe: ['react', 'react-dom'],
      alias: {
        '@': path.resolve(rootDir, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
