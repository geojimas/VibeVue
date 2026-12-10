import { mergeConfig, defineConfig, configDefaults } from 'vitest/config'
import viteConfig from './vite.config.js'
import { VITE_MODES } from './src/constants/index.js'

export default mergeConfig(
  viteConfig({
    mode: VITE_MODES.TEST,
    command: 'serve',
    isSsrBuild: false,
    isPreview: false,
  }),
  defineConfig({
    test: {
      environment: 'jsdom',
      exclude: [...configDefaults.exclude, 'e2e/**'],
    },
  }),
)
