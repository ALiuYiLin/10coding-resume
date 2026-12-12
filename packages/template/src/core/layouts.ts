import ClassicSingleColumn from '../classic/ClassicSingleColumn.vue'
import ClassicTwoColumn from '../classic/ClassicTwoColumn.vue'
import BandLayout from '../classic/layouts/BandLayout.vue'
import HeroLayout from '../classic/layouts/HeroLayout.vue'
import SidebarLayout from '../classic/layouts/SidebarLayout.vue'
import type { LayoutDefinition } from './types'

export const stackLayout: LayoutDefinition = {
  component: ClassicSingleColumn,
  page: { width: 560, height: 792, padding: 46 },
}

export const singleLayout = stackLayout

export const twoColumnLayout: LayoutDefinition = {
  component: ClassicTwoColumn,
  page: { width: 560, height: 792, padding: 46 },
}

export const sidebarLayout: LayoutDefinition = {
  component: SidebarLayout,
  page: { width: 560, height: 792, padding: 0 },
}

export const bandLayout: LayoutDefinition = {
  component: BandLayout,
  page: { width: 560, height: 792, padding: 46 },
}

export const heroLayout: LayoutDefinition = {
  component: HeroLayout,
  page: { width: 560, height: 792, padding: 0 },
}
