import { mkdir, readFile, writeFile } from 'node:fs/promises'

await mkdir('dist', { recursive: true })
const base = await readFile('src/style.css', 'utf8')
const fullscreen = await readFile('src/fullscreen/style.css', 'utf8')
const document = await readFile('src/core/document/style.css', 'utf8')
const documentPage = await readFile('src/core/document/document.css', 'utf8')
const twoColumn = await readFile('src/templates/classic-two-column/style.css', 'utf8')
await writeFile(
  'dist/style.css',
  `${base}\n${fullscreen}\n${document}\n${documentPage}\n${twoColumn}`,
)
