<script setup lang="ts">
import { computed } from 'vue'

import { descriptionLines, sectionLabel } from '../../shared/sections'
import type { TemplateResume } from '../../types'
import ClassicEntry from './ClassicEntry.vue'

const props = withDefaults(
  defineProps<{
    resume: TemplateResume
    sectionKey: string
    variant?: 'line' | 'tag'
    compact?: boolean
    start?: number
    end?: number
    showHeading?: boolean
  }>(),
  { variant: 'line', compact: false, start: 0, end: Number.POSITIVE_INFINITY, showHeading: true },
)

const label = computed(() => sectionLabel(props.resume, props.sectionKey))
const custom = computed(() => {
  if (!props.sectionKey.startsWith('custom:')) return null
  const id = props.sectionKey.slice('custom:'.length)
  return props.resume.customSections.find((section) => section.id === id) ?? null
})
const hasHeading = computed(() => !['summary', 'objective'].includes(props.sectionKey))
const visibleEntries = <T>(items: T[]): T[] => items.slice(props.start, props.end)
const skills = computed(() =>
  props.resume.skills
    .split('·')
    .map((item) => item.trim())
    .filter(Boolean),
)
</script>

<template>
  <section class="classic-section" :class="`classic-section--${sectionKey}`">
    <div
      v-if="hasHeading && props.showHeading"
      class="classic-section-head"
      :class="{ 'classic-section-head--tag': variant === 'tag' }"
    >
      <span class="classic-section-title">{{ label }}</span>
      <span class="classic-section-rule" />
    </div>

    <p v-if="sectionKey === 'summary'" class="classic-summary">{{ resume.summary }}</p>

    <p v-else-if="sectionKey === 'objective'" class="classic-summary">
      求职意向：{{ resume.targetRole }} · {{ resume.targetCompanies }}
    </p>

    <template v-else-if="sectionKey === 'experience'">
      <ClassicEntry
        v-for="item in visibleEntries(resume.experiences)"
        :key="item.id"
        :primary="item.company"
        :secondary="item.role"
        :meta="item.period"
        :lines="descriptionLines(item.description)"
      />
    </template>

    <template v-else-if="sectionKey === 'projects'">
      <ClassicEntry
        v-for="item in visibleEntries(resume.projects)"
        :key="item.name"
        :primary="item.name"
        :secondary="item.role"
        :meta="item.year"
        :lines="descriptionLines(item.description)"
      />
    </template>

    <template v-else-if="sectionKey === 'education'">
      <ClassicEntry
        v-for="item in visibleEntries(resume.education)"
        :key="item.school"
        :primary="item.school"
        :secondary="item.degree"
        :meta="item.period"
        compact
      />
    </template>

    <template v-else-if="sectionKey === 'awards'">
      <ClassicEntry
        v-for="item in visibleEntries(resume.awards)"
        :key="item.title"
        :primary="item.title"
        :secondary="item.source"
        :meta="item.year"
        :lines="item.description ? descriptionLines(item.description) : []"
      />
    </template>

    <template v-else-if="sectionKey === 'skills'">
      <div v-if="compact" class="classic-skill-list">
        <span v-for="item in skills" :key="item">{{ item }}</span>
      </div>
      <p v-else class="classic-plain">{{ resume.skills }}</p>
    </template>

    <p v-else-if="sectionKey === 'languages'" class="classic-plain">{{ resume.languages }}</p>

    <template v-else-if="custom">
      <p v-for="(line, index) in descriptionLines(custom.content)" :key="index" class="classic-plain">
        {{ line }}
      </p>
    </template>
  </section>
</template>
