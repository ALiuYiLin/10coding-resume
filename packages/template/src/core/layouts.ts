import ClassicSingleColumn from '../classic/ClassicSingleColumn.vue'
import ClassicTwoColumn from '../classic/ClassicTwoColumn.vue'
import type { LayoutDefinition } from './types'

export const singleLayout: LayoutDefinition = {
  component: ClassicSingleColumn,
  page: { width: 560, height: 792, padding: 46 },
}

export const twoColumnLayout: LayoutDefinition = {
  component: ClassicTwoColumn,
  page: { width: 560, height: 792, padding: 46 },
}
