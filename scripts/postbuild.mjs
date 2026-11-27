import { copyFile, readFile, writeFile, access } from 'node:fs/promises'
import path from 'node:path'
import { loadEnv } from 'vite'

const ROOT = process.cwd()
const DIST = path.join(ROOT, 'dist')
const env = loadEnv('production', ROOT, '')
const SITE_URL = (
  process.env.SITE_URL ??
  process.env.VITE_SITE_URL ??
  env.VITE_SITE_URL ??
  'https://verticemotors.com.br'
).replace(/\/$/, '')

const vehicles = JSON.parse(await readFile(path.join(ROOT, 'src', 'data', 'vehicles.json'), 'utf8'))

// Garante que nenhum carro aponte para uma imagem inexistente.
const seen = new Set()
for (const vehicle of vehicles) {
  if (seen.has(vehicle.slug)) {
    throw new Error(`Slug duplicado no acervo: ${vehicle.slug}`)
  }
  seen.add(vehicle.slug)

  for (const image of vehicle.images) {
    const file = path.join(ROOT, 'public', 'media', `${image.base}-1120.webp`)
    try {
      await access(file)
    } catch {
      throw new Error(`Imagem ausente para ${vehicle.slug}: ${path.relative(ROOT, file)}`)
    }
  }
}

const staticRoutes = [
  { path: '/', priority: '1.0' },
  { path: '/estoque', priority: '0.9' },
  { path: '/financiamento', priority: '0.8' },
  { path: '/venda-seu-carro', priority: '0.8' },
  { path: '/sobre', priority: '0.6' },
  { path: '/contato', priority: '0.7' },
]

const today = new Date().toISOString().slice(0, 10)
const urls = [
  ...staticRoutes.map(
    (route) => `  <url>
    <loc>${SITE_URL}${route.path}</loc>
    <lastmod>${today}</lastmod>
    <priority>${route.priority}</priority>
  </url>`,
  ),
  ...vehicles.map(
    (vehicle) => `  <url>
    <loc>${SITE_URL}/estoque/${vehicle.slug}</loc>
    <lastmod>${today}</lastmod>
    <priority>0.7</priority>
  </url>`,
  ),
]

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>
`

await writeFile(path.join(DIST, 'sitemap.xml'), sitemap, 'utf8')
await writeFile(
  path.join(DIST, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
  'utf8',
)

// GitHub Pages e Netlify precisam de um fallback para as rotas do SPA.
await copyFile(path.join(DIST, 'index.html'), path.join(DIST, '404.html'))
await writeFile(path.join(DIST, '_redirects'), '/* /index.html 200\n', 'utf8')

console.log(`Sitemap com ${urls.length} rotas, fallback e redirects gerados.`)
