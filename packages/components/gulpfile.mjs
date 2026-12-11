import { rm } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import gulp from 'gulp'
import postcss from 'gulp-postcss'
import tailwindcss from '@tailwindcss/postcss'

const root = path.dirname(fileURLToPath(import.meta.url))
const dist = path.join(root, 'dist')

/** 清空构建产物（由 build 脚本统一调用，样式任务自身不做清理） */
export const clean = () => rm(dist, { recursive: true, force: true })

/**
 * Tailwind v4：编译 src/styles/style.css（tokens + @theme inline + 组件用到的 utilities）。
 * 不单独输出 CSS 之外的东西，JS/类型由 rollup 负责。
 */
export const styles = () =>
  gulp
    .src(path.join(root, 'src/styles/style.css'))
    .pipe(postcss([tailwindcss({ base: root })]))
    .pipe(gulp.dest(dist))

/** 原样发布设计令牌，供宿主自己接入 Tailwind 时使用 */
export const tokens = () =>
  gulp.src(path.join(root, 'src/styles/tokens.css')).pipe(gulp.dest(dist))

/** gulp 的完整样式构建（不清空 dist，避免和 rollup 产物相互覆盖） */
export const css = gulp.parallel(styles, tokens)

/** 监听样式变更，单独跑样式构建 */
export const watch = () =>
  gulp.watch(
    [path.join(root, 'src/styles/**/*.css'), path.join(root, 'src/**/*.vue')],
    css,
  )

export default css
