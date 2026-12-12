import type { LayoutDefinition } from '../../core/types'
import BandLayout from './BandLayout.vue'
import HeroLayout from './HeroLayout.vue'
import SidebarLayout from './SidebarLayout.vue'
import StackLayout from './StackLayout.vue'
import TwoColumnLayout from './TwoColumnLayout.vue'

export const stackLayout: LayoutDefinition = {
  component: StackLayout,
  page: { width: 560, height: 792, padding: 46 },
}

export const singleLayout = stackLayout

export const twoColumnLayout: LayoutDefinition = {
  component: TwoColumnLayout,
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
