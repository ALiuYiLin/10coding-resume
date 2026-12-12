import { mkdir, readFile, writeFile } from 'node:fs/promises'

const classicDir = 'src/templates/classic-single'
const classicFiles = [
  'ClassicSingle.css',
  'ClassicHead.css',
  'ClassicEntry.css',
  'SectionHead.css',
  'SummarySection.css',
  'ObjectiveSection.css',
  'ExperienceSection.css',
  'ProjectsSection.css',
  'EducationSection.css',
  'SkillsSection.css',
  'LanguagesSection.css',
  'AwardsSection.css',
  'CustomSection.css',
]

await mkdir('dist', { recursive: true })
const fullscreen = await readFile('src/fullscreen/TemplateFullscreenPreview.css', 'utf8')
const classic = (
  await Promise.all(classicFiles.map((file) => readFile(`${classicDir}/${file}`, 'utf8')))
).join('\n')
const twoColumn = await readFile(
  'src/templates/classic-two-column/ClassicTwoColumn.css',
  'utf8',
)
await writeFile('dist/style.css', `${fullscreen}\n${classic}\n${twoColumn}`)
