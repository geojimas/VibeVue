import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'
import { analyzer } from 'vite-bundle-analyzer'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'
import Sitemap from 'vite-plugin-sitemap'
import { VITE_MODES } from './src/constants/index.js'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const isVitest = mode === VITE_MODES.TEST
  // Build-only plugins (analyzer, PWA, sitemap) must not run under Vitest:
  // e.g. vite-plugin-sitemap writes to `dist/` on closeBundle and crashes
  // when no production build has produced that directory.
  const shouldSkipBuildPlugins = isVitest

  return {
    base: '/',
    server: {
      port: 5173,
      open: true,
      strictPort: true,
    },
    plugins: [
      vue(),
      ...(shouldSkipBuildPlugins ? [] : [
        tailwindcss(),
        VitePWA({
          registerType: 'autoUpdate',
          mode: 'production',
          injectRegister: 'inline',
          workbox: {
            cleanupOutdatedCaches: false,
            globPatterns: ['**/*.{js,css,html,ico,png,svg}']
          },
          devOptions: {
            enabled: true,
            suppressWarnings: true,
          },
          includeAssets: ['icon.svg'],
          manifest: {
            name: 'Vibe Vue',
            short_name: 'VibeVue',
            description: 'vue 3 Template',
            theme_color: '#ffffff',
            icons: [
              {
                src: 'icon.svg',
                sizes: '192x192',
                type: 'image/png'
              },
              {
                src: 'icon.svg',
                sizes: '512x512',
                type: 'image/png'
              }
            ]
          },
        }),
        Sitemap({ hostname: 'https://vibe-vue.vercel.app' }),
        // fileName '../stats' writes the static report outside dist/, so the PWA never precaches it
        analyzer({ analyzerMode: 'static', openAnalyzer: !process.env.CI, fileName: '../stats' }),
      ]),
    ],
  }
})
