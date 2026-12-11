<script setup lang="ts">
import type { EditorResume } from '@/data/mock'
import { renderInlineMarkdown, stripListMarker } from '@/lib/markdown'
import type { ResumeBlock } from '@/lib/resume-pagination'

const props = withDefaults(
  defineProps<{
    block: ResumeBlock
    resume: EditorResume
    continuation?: boolean
  }>(),
  { continuation: false },
)
</script>

<template>
  <div :data-block="props.block.id" class="blk" :class="`blk--${props.block.kind}`">
    <template v-if="props.block.kind === 'head'">
      <header class="resume-head">
        <h1>{{ props.resume.name }}</h1>
        <p class="headline">{{ props.resume.headline }}</p>
        <p class="contact">{{ props.resume.contact }}</p>
      </header>
      <span class="head-rule" />
    </template>

    <p
      v-else-if="props.block.kind === 'summary'"
      class="summary"
      v-html="renderInlineMarkdown(props.block.text ?? '')"
    />

    <h2 v-else-if="props.block.kind === 'section'" class="section-title">{{ props.block.text }}</h2>

    <div v-else-if="props.block.kind === 'entry-head'" class="entry-head-group">
      <div class="entry-head">
        <strong>{{ props.block.primary }}</strong>
        <span class="period">{{ props.block.meta }}</span>
      </div>
      <p class="role">{{ props.block.secondary }}</p>
    </div>

    <p v-else-if="props.block.kind === 'entry-line'" class="bullet">
      <span class="bullet-dot">·</span>
      <span v-if="props.continuation" class="continuation">（续）</span>
      <span v-html="renderInlineMarkdown(stripListMarker(props.block.text ?? ''))" />
    </p>

    <div v-else-if="props.block.kind === 'plain-group'" class="plain-group">
      <p
        v-for="(line, index) in props.block.lines"
        :key="index"
        class="plain-line"
        v-html="renderInlineMarkdown(stripListMarker(line))"
      />
    </div>

    <p
      v-else
      class="plain-line"
      v-html="renderInlineMarkdown(stripListMarker(props.block.text ?? ''))"
    />
  </div>
</template>

<style scoped>
.blk {
  width: 100%;
}

.blk--summary {
  padding-top: calc(8px * var(--paper-scale, 1));
}

.blk--section {
  padding-top: calc(14px * var(--paper-scale, 1));
}

.blk--entry-head {
  padding-top: calc(6px * var(--paper-scale, 1));
}

.blk--entry-line {
  padding-top: calc(2px * var(--paper-scale, 1));
}

.blk--plain {
  padding-top: calc(3px * var(--paper-scale, 1));
}

.resume-head h1 {
  margin: 0;
  font-family: var(--font-display);
  font-size: calc(27px * var(--paper-scale, 1));
  font-weight: 700;
  line-height: 1.1;
}

.headline {
  margin: 3px 0 0;
  color: var(--color-ink-2);
  font-size: calc(10.25px * var(--paper-scale, 1));
}

.contact {
  margin: 2px 0 0;
  color: var(--color-ink-3);
  font-size: calc(8.5px * var(--paper-scale, 1));
}

.head-rule {
  display: block;
  height: 1.5px;
  margin-top: 10px;
  background: var(--color-ink);
}

.summary {
  margin: 0;
  color: var(--color-ink-2);
  font-size: calc(9.5px * var(--paper-scale, 1));
  line-height: 1.65;
}

.section-title {
  margin: 0;
  color: var(--paper-accent, var(--color-accent));
  font-size: calc(9.75px * var(--paper-scale, 1));
  font-weight: 700;
}

.entry-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.entry-head strong {
  font-size: calc(10.25px * var(--paper-scale, 1));
  font-weight: 600;
}

.period {
  color: var(--color-ink-3);
  font-family: var(--font-mono);
  font-size: calc(8.5px * var(--paper-scale, 1));
  white-space: nowrap;
}

.role {
  margin: 1px 0 0;
  color: var(--color-ink-2);
  font-size: calc(9.75px * var(--paper-scale, 1));
}

.bullet,
.plain-line {
  margin: 0;
  color: var(--color-ink-2);
  font-size: calc(9.5px * var(--paper-scale, 1));
  line-height: 1.55;
}

.plain-group {
  columns: 2;
  column-gap: 18px;
}

.plain-group .plain-line {
  break-inside: avoid;
  margin-bottom: 2px;
}

.continuation,
.bullet-dot {
  color: var(--color-ink-3);
}

.bullet :deep(a),
.plain-line :deep(a) {
  color: var(--paper-accent, var(--color-accent));
  text-decoration: underline;
}
</style>
