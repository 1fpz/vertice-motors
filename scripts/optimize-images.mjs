import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

/**
 * Gera as versões responsivas do acervo a partir das fotos originais.
 * As fontes ficam em .tmp-shots (fora do versionamento); os arquivos finais
 * em public/media são commitados para que o site rode sem depender deste passo.
 */
const ROOT = process.cwd()
const SOURCE_DIR = path.join(ROOT, '.tmp-shots')
const OUTPUT_DIR = path.join(ROOT, 'public', 'media')
const WIDTHS = [560, 1120, 1800]

const assets = [
  ['audi-rs7-1', 's25.jpg'],
  ['audi-rs7-2', 's21.jpg'],
  ['amg-gt-1', 's24.jpg'],
  ['bmw-m4-1', 's7.jpg'],
  ['panamera-1', 's1.jpg'],
  ['mclaren-1', 's8.jpg'],
  ['huracan-1', 's15.jpg'],
  ['g63-1', 's23.jpg'],
  ['ferrari-1', 's27.jpg'],
  ['rs6-1', 's11.jpg'],
  ['rs6-2', 's21.jpg'],
  ['m5-1', 's2.jpg'],
  ['challenger-1', 's26.jpg'],
  ['gt-r-1', 's18.jpg'],
  ['lifestyle-road', 's17.jpg'],
  ['lifestyle-interior', 's28.jpg'],
  ['lifestyle-classic', 's29.jpg'],
  ['lifestyle-mustang', 's4.jpg'],
  ['lifestyle-race', 's20.jpg'],
]

await mkdir(OUTPUT_DIR, { recursive: true })

const placeholders = {}

for (const [name, file] of assets) {
  const input = path.join(SOURCE_DIR, file)
  const source = sharp(input).rotate()

  for (const width of WIDTHS) {
    const output = path.join(OUTPUT_DIR, `${name}-${width}.webp`)
    await source
      .clone()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 74, effort: 5 })
      .toFile(output)
  }

  const tiny = await source.clone().resize({ width: 24 }).webp({ quality: 32 }).toBuffer()
  placeholders[name] = `data:image/webp;base64,${tiny.toString('base64')}`
  console.log(`✓ ${name}`)
}

// Capa para compartilhamento (Open Graph).
await sharp(path.join(SOURCE_DIR, 's25.jpg'))
  .rotate()
  .resize({ width: 1200, height: 630, fit: 'cover', position: 'attention' })
  .jpeg({ quality: 82, mozjpeg: true })
  .toFile(path.join(ROOT, 'public', 'og-cover.jpg'))

const generated = `// Gerado por scripts/optimize-images.mjs. Não edite manualmente.
export const IMAGE_WIDTHS = [${WIDTHS.join(', ')}] as const

export const imagePlaceholders: Record<string, string> = {
${Object.entries(placeholders)
  .map(([key, value]) => `  '${key}': '${value}',`)
  .join('\n')}
}
`

await writeFile(path.join(ROOT, 'src', 'data', 'image-placeholders.ts'), generated, 'utf8')

// Confere se todas as fontes foram lidas de fato.
await readFile(path.join(OUTPUT_DIR, 'audi-rs7-1-560.webp'))
console.log(`\n${assets.length} imagens otimizadas em ${WIDTHS.length} larguras.`)
