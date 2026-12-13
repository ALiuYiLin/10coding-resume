import { mkdir, readFile, writeFile } from 'node:fs/promises'

await mkdir('dist', { recursive: true })
const components = await readFile('dist/sfc.css', 'utf8')
await writeFile('dist/style.css', components)
