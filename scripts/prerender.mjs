// Turns the client build into static HTML with meta tags, plus sitemap, robots.txt and 404.html.
import { readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'

const { render, seo, brand, faq } = await import(pathToFileURL('dist-ssr/entry-server.js').href)
const base = process.env.BASE_PATH ?? '/'
const origin = (process.env.SITE_URL ?? brand.siteUrl).replace(/\/$/, '')
const url = origin + base
const assets = await readdir('dist/assets')
const template = await readFile('dist/index.html', 'utf8')

// Inline the stylesheet: it is small and would otherwise delay the first paint.
const css = await readFile(`dist/assets/${assets.find((f) => f.startsWith('index') && f.endsWith('.css'))}`, 'utf8')
const shell = template.replace(/<link rel="stylesheet"[^>]*>/, () => `<style>${css}</style>`)
if (shell === template) throw new Error('Stylesheet link not found in dist/index.html')

const font = assets.find((f) => f.startsWith('archivo') && f.endsWith('.woff2'))
if (!font) throw new Error('Font not found')
const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const questions = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.items.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) }
const head = `<title>${escape(seo.title)}</title>
    <meta name="description" content="${escape(seo.description)}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content="${escape(seo.title)}" />
    <meta property="og:description" content="${escape(seo.description)}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:image" content="${url}og.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <link rel="preload" href="${base}assets/${font}" as="font" type="font/woff2" crossorigin />
    <script type="application/ld+json">${JSON.stringify(questions).replace(/</g, '\\u003c')}</script>`
await writeFile('dist/index.html', shell.replace('<!--head-->', () => head).replace('<!--app-->', render))
await writeFile('dist/404.html', `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>Page not found | ${escape(brand.name)}</title><body style="font:18px/1.5 system-ui;margin:15vh auto;max-width:32rem;padding:0 1.5rem;background:${brand.colors.paper};color:${brand.colors.ink}"><h1>This wire leads nowhere.</h1><p>The page you asked for does not exist.</p><p><a style="color:${brand.colors.current}" href="${base}">Go to the demo</a></p>`)
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${url}</loc></url>\n</urlset>\n`)
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${url}sitemap.xml\n`)
await writeFile('dist/.nojekyll', '')
await rm('dist-ssr', { recursive: true })
console.log('Prerendered index.html and 404.html')
