import { mkdir, readFile, writeFile } from 'node:fs/promises'

await mkdir('dist', { recursive: true })
const fullscreen = await readFile('src/fullscreen/style.css', 'utf8')
const classic = await readFile('src/templates/classic-single/style.css', 'utf8')
const twoColumn = await readFile('src/templates/classic-two-column/style.css', 'utf8')
await writeFile('dist/style.css', `${fullscreen}\n${classic}\n${twoColumn}`)
