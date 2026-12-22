import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://sakurarainn.github.io',
  base: '/nayotake',
  output: 'static',
  build: { format: 'file' },
  devToolbar: { enabled: false },
})
