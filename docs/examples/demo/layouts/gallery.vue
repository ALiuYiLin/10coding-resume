<script setup lang="ts">
import type { Component } from 'vue'

import {
  BandLayout,
  ClassicSingleColumn,
  ClassicTwoColumn,
  HeroLayout,
  SidebarLayout,
  type TemplateConfig,
  type TemplateResume,
} from '@10coding-resume/template'

import { demoResume } from '../sample-resume'

const portrait =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="84" height="104" viewBox="0 0 84 104"><rect width="84" height="104" fill="#DCE8E4"/><circle cx="42" cy="38" r="18" fill="#8FB3A7"/><path d="M12 104c2-25 16-38 30-38s28 13 30 38" fill="#5F8C7E"/></svg>',
  )

const resume: TemplateResume = {
  ...demoResume,
  photo: portrait,
  photoAlt: '陈墨头像',
}

interface GalleryCard {
  id: string
  name: string
  component: Component
  config: TemplateConfig
}

const stack = (id: string, name: string, config: TemplateConfig): GalleryCard => ({
  id,
  name,
  component: ClassicSingleColumn,
  config,
})

const twoColumn = (id: string, name: string, config: TemplateConfig): GalleryCard => ({
  id,
  name,
  component: ClassicTwoColumn,
  config,
})

const sidebar = (id: string, name: string, config: TemplateConfig): GalleryCard => ({
  id,
  name,
  component: SidebarLayout,
  config,
})

const band = (id: string, name: string, config: TemplateConfig): GalleryCard => ({
  id,
  name,
  component: BandLayout,
  config,
})

const hero = (id: string, name: string, config: TemplateConfig): GalleryCard => ({
  id,
  name,
  component: HeroLayout,
  config,
})

const groups: { title: string; items: GalleryCard[] }[] = [
  {
    title: '单栏 · Stack',
    items: [
      stack('01', '单栏经典', { theme: 'classic' }),
      stack('02', '单栏衬线', { theme: 'classic', accent: '#2F3437' }),
      stack('03', '单栏色块', { theme: 'brick' }),
      stack('04', '单栏等宽', { theme: 'classic', accent: '#2F3437' }),
      stack('05', '单栏留白', { theme: 'classic', tokens: { sectionPaddingTop: '14px' } }),
      stack('06', '居中衬线', { theme: 'classic', header: { variant: 'centered' } }),
      stack('07', '居中双线', { theme: 'classic', header: { variant: 'centered' } }),
      stack('21', '右上肖像', { theme: 'classic', header: { variant: 'photo', photo: 'right' } }),
      stack('22', '圆形头像', { theme: 'classic', header: { variant: 'photo', photo: 'circle' } }),
      stack('30', '衬线肖像', { theme: 'classic', accent: '#1E3A5F', header: { variant: 'photo', photo: 'circle' } }),
    ],
  },
  {
    title: '页眉带 · Band',
    items: [
      band('08', '深墨页眉', { theme: 'classic', accent: '#2F3437' }),
      band('09', '砖红色带', { theme: 'brick' }),
      band('10', '深蓝页眉', { theme: 'classic', accent: '#1E3A5F' }),
      band('25', '页眉带肖像', { theme: 'brick' }),
    ],
  },
  {
    title: '左侧栏 · Sidebar',
    items: [
      sidebar('11', '左侧栏·绿', { theme: 'classic', sidebar: { tone: 'light', width: 186 } }),
      sidebar('12', '左侧栏·蓝', { theme: 'classic', accent: '#1E3A5F', sidebar: { tone: 'light', width: 186 } }),
      sidebar('13', '左侧深栏·绿', { theme: 'classic', sidebar: { tone: 'dark', width: 186 } }),
      sidebar('14', '左侧深栏·墨', { theme: 'classic', accent: '#2F3437', sidebar: { tone: 'dark', width: 186 } }),
      sidebar('23', '深栏肖像', { theme: 'classic', sidebar: { tone: 'dark', width: 196 } }),
      sidebar('24', '浅栏肖像', { theme: 'classic', accent: '#1E3A5F', sidebar: { tone: 'light', width: 196 } }),
      sidebar('29', '色块肖像', { theme: 'classic', sidebar: { tone: 'light', width: 200 } }),
    ],
  },
  {
    title: '时间轴 · Stack + Experience.timeline',
    items: [
      stack('15', '时间轴·绿', {
        theme: 'classic',
        sections: {
          experience: { presentation: 'timeline', head: 'number' },
          projects: { head: 'number' },
          education: { head: 'number' },
          skills: { head: 'number' },
          languages: { head: 'number' },
          awards: { head: 'number' },
        },
      }),
      stack('16', '时间轴·砖红', {
        theme: 'brick',
        sections: {
          experience: { presentation: 'timeline', head: 'number' },
          projects: { head: 'number' },
          education: { head: 'number' },
          skills: { head: 'number' },
          languages: { head: 'number' },
          awards: { head: 'number' },
        },
      }),
      stack('28', '时间轴肖像', {
        theme: 'classic',
        header: { variant: 'photo', photo: 'right' },
        sections: {
          experience: { presentation: 'timeline', head: 'number' },
          projects: { head: 'number' },
          education: { head: 'number' },
          skills: { head: 'number' },
          languages: { head: 'number' },
          awards: { head: 'number' },
        },
      }),
    ],
  },
  {
    title: '双栏 · TwoColumn',
    items: [
      twoColumn('17', '双栏·砖红', { theme: 'brick' }),
      twoColumn('18', '双栏·墨', { theme: 'classic', accent: '#2F3437' }),
      twoColumn('19', '双栏·衬线', { theme: 'classic', accent: '#1E3A5F' }),
      twoColumn('20', '双栏·绿窄', { theme: 'classic', tokens: { sectionPaddingTop: '6px' } }),
      twoColumn('26', '右栏肖像', { theme: 'brick', header: { variant: 'photo', photo: 'right' } }),
    ],
  },
  {
    title: '大图 · Hero',
    items: [hero('27', '大图页眉', { theme: 'classic' })],
  },
]
</script>

<template>
  <div class="layout-gallery">
    <section v-for="group in groups" :key="group.title" class="layout-gallery__group">
      <h3 class="layout-gallery__title">{{ group.title }}</h3>
      <div class="layout-gallery__grid">
        <article v-for="card in group.items" :key="card.id" class="layout-gallery__card">
          <div class="layout-gallery__paper">
            <component :is="card.component" :resume="resume" :config="card.config" :page="0" />
          </div>
          <p class="layout-gallery__name">
            <span>{{ card.id }}</span>
            {{ card.name }}
          </p>
        </article>
      </div>
    </section>
  </div>
</template>

<style scoped>
.layout-gallery {
  display: flex;
  flex-direction: column;
  gap: 28px;
  padding: 20px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-alt);
}

.layout-gallery__title {
  margin: 0 0 12px;
  color: var(--vp-c-text-1);
  font-size: 14px;
  font-weight: 600;
}

.layout-gallery__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 16px;
}

.layout-gallery__card {
  min-width: 0;
}

.layout-gallery__paper {
  width: 100%;
  aspect-ratio: 560 / 792;
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  border-radius: 4px;
  background: #fff;
}

.layout-gallery__paper :deep(.classic-root),
.layout-gallery__paper :deep(.ct-two-col),
.layout-gallery__paper :deep(.classic-sidebar) {
  transform: scale(0.3);
  transform-origin: top left;
}

.layout-gallery__name {
  display: flex;
  gap: 6px;
  margin: 8px 0 0;
  color: var(--vp-c-text-2);
  font-size: 11px;
}

.layout-gallery__name span {
  color: var(--vp-c-text-3);
  font-family: var(--vp-font-family-mono);
}
</style>
