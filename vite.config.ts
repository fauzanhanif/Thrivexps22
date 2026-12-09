import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig, type Plugin } from 'vite';

const SECURITY_HEADERS: Record<string, string> = {
  'X-Content-Type-Options': 'nosniff',
  'X-DNS-Prefetch-Control': 'off',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy':
    'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()',
  'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
  'Cross-Origin-Resource-Policy': 'same-origin',
};

const PRODUCTION_CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data: blob:",
  "media-src 'none'",
  "worker-src 'none'",
  "manifest-src 'self'",
  'frame-src https://drive.google.com https://docs.google.com',
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  'upgrade-insecure-requests',
].join('; ');

function productionSecurityCspPlugin(): Plugin {
  return {
    name: 'thrive-production-security-csp',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html) {
        return {
          html,
          tags: [
            {
              tag: 'meta',
              attrs: {
                'http-equiv': 'Content-Security-Policy',
                content: PRODUCTION_CSP,
              },
              injectTo: 'head-prepend',
            },
          ],
        };
      },
    },
    closeBundle() {
      const chatAttachmentDir = path.resolve(import.meta.dirname ?? '.', 'dist', 'assets', 'aistudio');
      if (fs.existsSync(chatAttachmentDir)) {
        fs.rmSync(chatAttachmentDir, { recursive: true, force: true });
      }
    },
  };
}

export default defineConfig(() => {
  // If building in GitHub Actions, automatically set base to repository subpath e.g. /Thrivexps-New/
  // Otherwise fallback to relative './' for local builds or Hostinger public_html root
  const repoName = process.env.GITHUB_REPOSITORY ? process.env.GITHUB_REPOSITORY.split('/')[1] : null;
  const base = repoName ? `/${repoName}/` : './';

  return {
    base,
    plugins: [react(), tailwindcss(), productionSecurityCspPlugin()],
    build: {
      sourcemap: false,
    },
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname ?? '.', '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
      fs: {
        strict: true,
        deny: ['.env', '.env.*', '*.{pem,crt,key}'],
      },
      headers: SECURITY_HEADERS,
    },
    preview: {
      headers: {
        ...SECURITY_HEADERS,
        'Content-Security-Policy': PRODUCTION_CSP,
      },
    },
  };
});
