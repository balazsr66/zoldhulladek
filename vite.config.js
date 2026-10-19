import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

const asyncCssPlugin = () => ({
  name: 'async-css-plugin',
  transformIndexHtml(html) {
    return html.replace(/<link\b[^>]*>/gi, (tag) => {
      const isStylesheet = /\brel=(['"])stylesheet\1/i.test(tag)
      const hrefMatch = tag.match(/\bhref=(['"])([^'"]+\.css(?:\?[^'"]*)?)\1/i)

      if (!isStylesheet || !hrefMatch) {
        return tag
      }

      const href = hrefMatch[2]
      return `<link rel="preload" href="${href}" as="style" onload="this.onload=null;this.rel='stylesheet'">\n<noscript><link rel="stylesheet" href="${href}"></noscript>`
    })
  },
})

const privacyRouteMetadataPlugin = () => ({
  name: 'privacy-route-metadata',
  apply: 'build',
  enforce: 'post',
  generateBundle(_options, bundle) {
    const indexHtml = bundle['index.html']
    if (!indexHtml || indexHtml.type !== 'asset') return

    let html = String(indexHtml.source)
    html = html
      .replace(/<title>[\s\S]*?<\/title>/i, '<title>Adatvédelmi tájékoztató | ÖkoRendszer</title>')
      .replace(/(<meta\s+name="description"\s+content=")[^"]*(">)/i, '$1Tájékoztató az ÖkoRendszer weboldalán történő kapcsolatfelvétel és ajánlatkérés során kezelt személyes adatokról.$2')
      .replace(/(<link\s+rel="canonical"\s+href=")[^"]*("\s*\/?\s*>)/i, '$1https://zoldhulladek.com/adatvedelmi-tajekoztato$2')
      .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(">)/i, '$1Adatvédelmi tájékoztató | ÖkoRendszer$2')
      .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(">)/i, '$1Tájékoztató az ÖkoRendszer weboldalán történő kapcsolatfelvétel és ajánlatkérés során kezelt személyes adatokról.$2')
      .replace(/(<meta\s+property="og:url"\s+content=")[^"]*(">)/i, '$1https://zoldhulladek.com/adatvedelmi-tajekoztato$2')
      .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(">)/i, '$1Adatvédelmi tájékoztató | ÖkoRendszer$2')
      .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(">)/i, '$1Tájékoztató az ÖkoRendszer weboldalán történő kapcsolatfelvétel és ajánlatkérés során kezelt személyes adatokról.$2')

    this.emitFile({
      type: 'asset',
      fileName: 'adatvedelmi-tajekoztato.html',
      source: html,
    })
  },
})

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  plugins: [
    vue(),
    ...(mode === 'development' ? [vueDevTools()] : []),
    ...(mode !== 'development' ? [asyncCssPlugin()] : []),
    tailwindcss(),
    ...(mode !== 'development' ? [privacyRouteMetadataPlugin()] : []),
  ],
  build: {
    cssCodeSplit: true,
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@assets': fileURLToPath(new URL('./src/assets', import.meta.url)),
      '@components': fileURLToPath(new URL('./src/components', import.meta.url)),
      '@pages': fileURLToPath(new URL('./src/pages', import.meta.url)),
      '@public': fileURLToPath(new URL('./public', import.meta.url)),
    },
  },
}))
