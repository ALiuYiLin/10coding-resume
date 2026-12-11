<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

import { Download, ShieldCheck, X } from '@lucide/vue'
import { Button, Field, Input } from '@10coding-resume/components'

import ExportFormatPicker from '@/components/export/ExportFormatPicker.vue'
import ExportOptions from '@/components/export/ExportOptions.vue'
import { useResumeStore } from '@/stores'

const props = withDefaults(
  defineProps<{
    open: boolean
    filename?: string
  }>(),
  {
    filename: '陈墨-高级前端工程师-2025',
  },
)

const emit = defineEmits<{
  close: []
  export: [payload: { format: string; filename: string }]
}>()

const fileName = ref(props.filename)
const format = ref('PDF')
const store = useResumeStore()
const issues = computed(() => store.issues)

const options = ref([
  { id: 'fonts', label: '嵌入字体（思源黑体 + Inter）', note: '保证排版一致', value: true },
  { id: 'links', label: '保留可点击链接与邮箱', note: '招聘系统可识别', value: true },
  { id: 'compress', label: '单页压缩排版', note: '自动收紧行距与字号', value: false },
])

function toggle(id: string): void {
  const option = options.value.find((item) => item.id === id)
  if (option) option.value = !option.value
}

function close(): void {
  emit('close')
}

function confirm(): void {
  emit('export', { format: format.value, filename: fileName.value })
}

function onKeydown(event: KeyboardEvent): void {
  if (props.open && event.key === 'Escape') close()
}

onMounted(() => window.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))
</script>

<template>
  <Teleport to="body">
    <Transition name="dialog">
      <div v-if="open" class="overlay" @click.self="close">
        <div class="dialog" role="dialog" aria-modal="true" aria-labelledby="export-title">
          <header class="dialog-head">
            <div class="dialog-title-group">
              <h2 id="export-title">导出简历</h2>
              <p>导出后仍可继续编辑，随时重新生成。</p>
            </div>
            <button type="button" class="close" aria-label="关闭" @click="close">
              <X :size="13" />
            </button>
          </header>

          <Field label="文件名" for="export-filename">
            <Input id="export-filename" v-model="fileName" />
          </Field>

          <p class="label">格式</p>
          <ExportFormatPicker v-model="format" />

          <p class="label">选项</p>
          <ExportOptions :options="options" @toggle="toggle" />

          <div v-if="issues.length > 0" class="issues">
            <strong>导出前请修复 {{ issues.length }} 项问题</strong>
            <ul>
              <li v-for="issue in issues.slice(0, 5)" :key="issue.id">{{ issue.message }}</li>
            </ul>
          </div>

          <div v-else class="hint">
            <ShieldCheck :size="14" />
            <span>已通过 ATS 结构检查：标题层级、联系方式与 18 个关键词均可被解析。</span>
          </div>

          <footer class="dialog-foot">
            <span class="mono">A4 · 210 × 297 MM · 预计 1 页 · 214 KB</span>
            <div class="foot-actions">
              <Button variant="secondary" @click="close">取消</Button>
              <Button :disabled="issues.length > 0" @click="confirm">
                <Download />
                导出 {{ format }}
              </Button>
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
  z-index: 50;
  display: grid;
  place-items: center;
  padding: 24px;
  background: rgb(14 17 19 / 65%);
}

.dialog {
  display: flex;
  width: min(520px, 100%);
  max-height: 90vh;
  flex-direction: column;
  gap: 14px;
  overflow: auto;
  padding: 22px;
  border-radius: 16px;
  background: var(--color-panel);
  box-shadow: 0 24px 64px rgb(14 17 19 / 35%);
}

.dialog-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
}

.dialog-title-group h2 {
  margin: 0;
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 700;
}

.dialog-title-group p {
  margin: 4px 0 0;
  color: var(--color-ink-2);
  font-size: 11.5px;
}

.close {
  display: grid;
  width: 26px;
  height: 26px;
  place-items: center;
  border: 0;
  border-radius: 7px;
  background: var(--color-panel-soft);
  color: var(--color-ink-2);
  cursor: pointer;
}

.label {
  margin: 0;
  font-size: 11.5px;
  font-weight: 600;
}

.hint {
  display: flex;
  gap: 8px;
  align-items: center;
  padding: 9px 11px;
  border-radius: 8px;
  background: var(--color-accent-soft);
  color: var(--color-accent);
  font-size: 10.5px;
}

.issues {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 9px 11px;
  border-radius: 8px;
  background: var(--color-danger-soft);
  color: var(--color-danger);
  font-size: 10.5px;
}

.issues ul {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 0;
  padding-left: 14px;
}

.dialog-foot {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
  padding-top: 13px;
  border-top: 1px solid var(--color-line);
}

.dialog-foot .mono {
  font-size: 8.5px;
}

.foot-actions {
  display: flex;
  gap: 8px;
}

.dialog-enter-active,
.dialog-leave-active {
  transition: opacity 0.16s ease;
}

.dialog-enter-from,
.dialog-leave-to {
  opacity: 0;
}
</style>
