<script setup lang="ts">
import type { TemplateResume } from '../../types'
import type { DocumentBlock } from './blocks'
import { renderInlineMarkdown, stripListMarker } from './markdown'

const props = withDefaults(
  defineProps<{
    block: DocumentBlock
    resume: TemplateResume
    continuation?: boolean
    sectionVariant?: 'line' | 'tag'
  }>(),
  { continuation: false, sectionVariant: 'line' },
)
</script>

<template>
  <div
    :data-block="props.block.id"
    class="ct-doc-block"
    :class="`ct-doc-block--${props.block.kind}`"
  >
    <template v-if="props.block.kind === 'head'">
      <header class="ct-doc-head">
        <h1>{{ props.resume.name }}</h1>
        <p class="ct-doc-headline">{{ props.resume.headline }}</p>
        <p class="ct-doc-contact">{{ props.resume.contact }}</p>
      </header>
      <span class="ct-doc-head-rule" />
    </template>

    <p
      v-else-if="props.block.kind === 'summary'"
      class="ct-doc-summary"
      v-html="renderInlineMarkdown(props.block.text ?? '')"
    />

    <div
      v-else-if="props.block.kind === 'section'"
      class="ct-doc-section-head"
      :class="{ 'ct-doc-section-head--tag': props.sectionVariant === 'tag' }"
    >
      <span class="ct-doc-section-title">{{ props.block.text }}</span>
      <span class="ct-doc-section-rule" />
    </div>

    <div v-else-if="props.block.kind === 'entry-head'" class="ct-doc-entry-head-group">
      <div class="ct-doc-entry-head">
        <strong>{{ props.block.primary }}</strong>
        <span class="ct-doc-period">{{ props.block.meta }}</span>
      </div>
      <p class="ct-doc-role">{{ props.block.secondary }}</p>
    </div>

    <p v-else-if="props.block.kind === 'entry-line'" class="ct-doc-bullet">
      <span class="ct-doc-bullet-dot">·</span>
      <span v-if="props.continuation" class="ct-doc-continuation">（续）</span>
      <span v-html="renderInlineMarkdown(stripListMarker(props.block.text ?? ''))" />
    </p>

    <div v-else-if="props.block.kind === 'plain-group'" class="ct-doc-plain-group">
      <p
        v-for="(line, index) in props.block.lines"
        :key="index"
        class="ct-doc-plain-line"
        v-html="renderInlineMarkdown(stripListMarker(line))"
      />
    </div>

    <p
      v-else
      class="ct-doc-plain-line"
      v-html="renderInlineMarkdown(stripListMarker(props.block.text ?? ''))"
    />
  </div>
</template>
