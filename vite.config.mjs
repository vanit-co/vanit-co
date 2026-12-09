import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

const root = path.dirname(new URL(import.meta.url).pathname)

// Every index.html under apps/ (written by embryonic-mobile-apps' pnpm site:export), keyed by
// its folder: apps/tijolo/privacy/index.html becomes "apps/tijolo/privacy".
const pages = (dir) =>
  fs.existsSync(dir)
    ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const full = path.join(dir, entry.name)
        if (entry.isDirectory()) return pages(full)
        return entry.name === 'index.html' ? [[path.relative(root, dir), full]] : []
      })
    : []

export default defineConfig({
  plugins: [
    tailwindcss()
  ],
  build: {
    rollupOptions: {
      input: {
        main: path.join(root, 'index.html'),
        'pt-br': path.join(root, 'pt-br/index.html'),
        ...Object.fromEntries(pages(path.join(root, 'apps')))
      }
    }
  }
})
