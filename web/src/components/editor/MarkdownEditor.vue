<script setup lang="ts">
import { computed, ref } from 'vue'

import { Field, Textarea } from '@10coding-resume/components'

import { markdownLines, renderInlineMarkdown, stripListMarker } from '@/lib/markdown'

const props = defineProps<{
  id: string
  label: string
}>()

const model = defineModel<string>({ default: '' })
const preview = ref(false)

const lines = computed(() => markdownLines(model.value))
const charCount = computed(() => Array.from(model.value).length)
</script>

<template>
  <Field :label="props.label" :for="props.id">
    <div class="editor">
      <div class="toolbar">
        <button type="button" class="toggle" @click="preview = !preview">
          {{ preview ? '编辑' : '预览' }}
        </button>
        <span class="mono">{{ charCount }} 字</span>
      </div>

      <Textarea v-if="!preview" :id="props.id" v-model="model" class="auto-grow" />

      <div v-else class="preview">
        <p v-for="(line, index) in lines" :key="index" class="preview-line">
          <span class="dot">·</span>
          <span v-html="renderInlineMarkdown(stripListMarker(line))" />
        </p>
        <p v-if="lines.length === 0" class="empty">暂无内容</p>
      </div>
    </div>
  </Field>
</template>

<style scoped>
.editor {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.toggle {
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--color-accent);
  font-size: 10px;
  cursor: pointer;
}

.toolbar .mono {
  font-size: 8.5px;
}

.auto-grow {
  field-sizing: content;
  min-height: 88px;
  max-height: 320px;
}

.preview {
  min-height: 88px;
  padding: 9px 11px;
  border: 1px solid var(--color-line);
  border-radius: 8px;
  background: var(--color-panel);
}

.preview-line {
  display: flex;
  gap: 4px;
  margin: 0 0 3px;
  font-size: 12px;
  line-height: 1.5;
}

.dot {
  color: var(--color-ink-3);
}

.empty {
  margin: 0;
  color: var(--color-ink-3);
  font-size: 11.5px;
}
</style>
