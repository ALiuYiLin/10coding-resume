<script setup lang="ts">
import { computed, ref } from 'vue'

import { GitCompare, Eye, X } from '@lucide/vue'
import { Button } from '@10coding-resume/components'

import ResumeBlockView from '@/components/editor/ResumeBlockView.vue'
import { useFocusTrap } from '@/composables/useFocusTrap'
import { buildPlainText } from '@/lib/export-document'
import { buildResumeBlocks } from '@/lib/resume-pagination'
import { useResumeStore, type ResumeVersion } from '@/stores'

const props = defineProps<{
  open: boolean
  version: ResumeVersion | null
  mode: 'preview' | 'compare'
}>()

const emit = defineEmits<{
  close: []
  restore: [id: string]
}>()

const store = useResumeStore()
const dialogEl = ref<HTMLElement>()

useFocusTrap(
  computed(() => props.open && props.version !== null),
  dialogEl,
)

const blocks = computed(() =>
  props.version ? buildResumeBlocks(props.version.resume, props.version.layout) : [],
)

const diffRows = computed(() => {
  if (!props.version) return []
  const options = { fonts: true, links: true, compress: false }
  const oldLines = buildPlainText(props.version.resume, options, props.version.layout).split('\n')
  const newLines = buildPlainText(store.resume, options, {
    order: store.sectionOrder,
    hidden: store.hiddenSections,
  }).split('\n')

  const oldSet = new Set(oldLines)
  const newSet = new Set(newLines)
  const rows: { type: 'add' | 'remove'; text: string }[] = []

  for (const line of oldLines) {
    if (!newSet.has(line) && line.trim()) rows.push({ type: 'remove', text: line })
  }
  for (const line of newLines) {
    if (!oldSet.has(line) && line.trim()) rows.push({ type: 'add', text: line })
  }

  return rows.slice(0, 120)
})

function restore(): void {
  if (!props.version) return
  emit('restore', props.version.id)
}
</script>

<template>
  <Teleport to="body">
    <Transition name="dialog">
      <div v-if="open && version" class="overlay" @click.self="emit('close')">
        <div ref="dialogEl" class="dialog" role="dialog" aria-modal="true">
          <header class="dialog-head">
            <div>
              <h2>
                <Eye v-if="mode === 'preview'" :size="14" />
                <GitCompare v-else :size="14" />
                {{ mode === 'preview' ? `预览 ${version.name}` : `对比 ${version.name} · 当前` }}
              </h2>
              <p>{{ new Date(version.createdAt).toLocaleString('zh-CN') }}</p>
            </div>
            <button type="button" class="close" aria-label="关闭" @click="emit('close')">
              <X :size="14" />
            </button>
          </header>

          <div v-if="mode === 'preview'" class="paper-scroll">
            <div class="paper-view">
              <ResumeBlockView
                v-for="block in blocks"
                :key="block.id"
                :block="block"
                :resume="version.resume"
              />
            </div>
          </div>

          <div v-else class="diff-view">
            <p v-if="diffRows.length === 0" class="diff-empty">两个版本内容一致。</p>
            <div
              v-for="(row, index) in diffRows"
              :key="index"
              class="diff-row"
              :class="`diff-${row.type}`"
            >
              <span class="sign">{{ row.type === 'add' ? '+' : '−' }}</span>
              <span>{{ row.text }}</span>
            </div>
          </div>

          <footer class="dialog-foot">
            <span class="mono">{{ mode === 'compare' ? `${diffRows.length} 处差异` : `${blocks.length} 个内容块` }}</span>
            <div class="foot-actions">
              <Button variant="secondary" @click="emit('close')">关闭</Button>
              <Button @click="restore">恢复此版本</Button>
            </div>
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.overlay {
  position: fixed;
  inset: 0;
  z-index: 60;
  display: grid;
  place-items: center;
  background: rgb(20 23 26 / 35%);
  backdrop-filter: blur(2px);
}

.dialog {
  display: flex;
  width: 560px;
  max-width: calc(100vw - 32px);
  max-height: calc(100vh - 64px);
  flex-direction: column;
  gap: 12px;
  padding: 18px;
  border-radius: 14px;
  background: var(--color-panel);
  box-shadow: 0 24px 80px rgb(20 23 26 / 25%);
}

.dialog-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}

.dialog-head h2 {
  display: flex;
  gap: 6px;
  align-items: center;
  margin: 0;
  font-size: 14px;
}

.dialog-head p {
  margin: 3px 0 0;
  color: var(--color-ink-3);
  font-size: 10px;
}

.close {
  display: grid;
  width: 24px;
  height: 24px;
  place-items: center;
  border: 1px solid var(--color-line);
  border-radius: 6px;
  background: transparent;
  color: var(--color-ink-3);
  cursor: pointer;
}

.paper-scroll {
  overflow-y: auto;
  padding: 14px;
  border-radius: 10px;
  background: var(--color-panel-soft);
}

.paper-view {
  display: flex;
  flex-direction: column;
  padding: 28px 30px;
  border: 1px solid var(--color-line);
  border-radius: 4px;
  background: #fff;
}

.diff-view {
  display: flex;
  max-height: 420px;
  flex-direction: column;
  gap: 3px;
  overflow-y: auto;
  padding: 10px;
  border-radius: 10px;
  background: var(--color-panel-soft);
}

.diff-row {
  display: flex;
  gap: 6px;
  padding: 5px 8px;
  border-radius: 5px;
  font-size: 10.5px;
  line-height: 1.5;
}

.diff-add {
  background: var(--color-accent-soft);
  color: var(--color-accent);
}

.diff-remove {
  background: #fdf0ee;
  color: #a5453a;
}

.sign {
  font-family: var(--font-mono);
  font-weight: 700;
}

.diff-empty {
  margin: 0;
  padding: 16px;
  color: var(--color-ink-3);
  font-size: 11px;
  text-align: center;
}

.dialog-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.dialog-foot .mono {
  color: var(--color-ink-3);
  font-size: 9px;
}

.foot-actions {
  display: flex;
  gap: 8px;
}

.dialog-enter-active,
.dialog-leave-active {
  transition: opacity 0.18s ease;
}

.dialog-enter-from,
.dialog-leave-to {
  opacity: 0;
}
</style>
