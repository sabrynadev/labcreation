import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { company, pageMetadata } from './src/config/company.js'
import { products, productMetadata } from './src/data/products.js'
import { officialOrigin, shareImage } from './src/utils/seo.js'

const escape = (value) => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const metadataMarker = '<!--site-metadata-->'
const routes = { ...pageMetadata, ...Object.fromEntries(products.map((product) => ['/produtos/' + product.slug, productMetadata(product)])) }

function pageTags(path, origin, indexable) {
  const page = routes[path]
  const url = origin ? origin + path : ''
  const image = origin + shareImage
  const tags = [
    '<title>' + escape(page.title) + '</title>',
    '<meta name="description" content="' + escape(page.description) + '">',
    '<meta name="robots" content="' + (indexable && path !== '/404' ? 'index, follow' : 'noindex, nofollow') + '">',
    '<meta property="og:type" content="website">',
    '<meta property="og:locale" content="pt_BR">',
    '<meta property="og:site_name" content="Lab Creation">',
    '<meta property="og:title" content="' + escape(page.title) + '">',
    '<meta property="og:description" content="' + escape(page.description) + '">',
    '<meta property="og:image" content="' + escape(image) + '">',
    '<meta property="og:image:alt" content="Ilustração macro de um inseto sobre uma folha">',
    '<meta name="twitter:card" content="summary_large_image">',
  ]

  if (url && path !== '/404') {
    tags.push('<link rel="canonical" href="' + escape(url) + '">', '<meta property="og:url" content="' + escape(url) + '">')
  }
  if (url && path === '/') {
    const structured = {
      '@context': 'https://schema.org', '@type': 'Organization', name: company.name, url,
      telephone: company.phone, sameAs: [company.instagram],
      address: { '@type': 'PostalAddress', streetAddress: company.street + ' — ' + company.district, addressLocality: company.city, addressRegion: company.state, postalCode: company.postalCode, addressCountry: 'BR' },
    }
    tags.push('<script type="application/ld+json">' + JSON.stringify(structured).replaceAll('<', '\\u003c') + '</script>')
  }
  return tags.join('\n    ')
}

const deploymentFiles = (origin, indexable) => ({
  'robots.txt': indexable ? 'User-agent: *\nAllow: /\nSitemap: ' + origin + '/sitemap.xml\n' : 'User-agent: *\nDisallow: /\n',
  'sitemap.xml': '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    (indexable ? Object.keys(routes).filter((path) => path !== '/404').map((path) => '\n  <url><loc>' + escape(origin + path) + '</loc></url>').join('') : '') + '\n</urlset>\n',
})

export default defineConfig(({ mode }) => {
  const env = { ...loadEnv(mode, process.cwd(), 'VITE_'), ...process.env }
  const origin = officialOrigin(env)
  const indexable = Boolean(origin && env.VITE_INDEXABLE === 'true')
  const deploy = deploymentFiles(origin, indexable)

  return {
    build: { rollupOptions: { output: { manualChunks: { gsap: ['gsap', 'gsap/ScrollTrigger'] } } } },
    plugins: [
      react(),
      {
        name: 'lab-static-seo',
        transformIndexHtml: {
          order: 'post',
          handler(html, context) {
            if (context.bundle) return html
            const pathname = (context.originalUrl || '/').split('?')[0].replace(/\/$/, '') || '/'
            return html.replace(metadataMarker, pageTags(routes[pathname] ? pathname : '/404', origin, indexable))
          },
        },
        generateBundle: {
          order: 'post',
          handler(_options, bundle) {
            const entry = bundle['index.html']
            if (!entry) return
            const shell = entry.source
            entry.source = shell.replace(metadataMarker, pageTags('/', origin, indexable))
            for (const path of Object.keys(routes).filter((route) => route !== '/')) {
              const source = shell.replace(metadataMarker, pageTags(path, origin, indexable))
              this.emitFile({ type: 'asset', fileName: path.slice(1) + '/index.html', source })
              if (path === '/404') this.emitFile({ type: 'asset', fileName: '404.html', source })
            }
            for (const [fileName, source] of Object.entries(deploy)) this.emitFile({ type: 'asset', fileName, source })
          },
        },
      },
    ],
  }
})
