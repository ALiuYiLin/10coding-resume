<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue'

import { ShieldCheck } from '@lucide/vue'
import { DialogShell, Field, Input } from '@10coding-resume/components'

import ExportFormatPicker from '@/components/export/ExportFormatPicker.vue'
import ExportFooter from '@/components/export/ExportFooter.vue'
import ExportOptions from '@/components/export/ExportOptions.vue'
import { useResumeStore } from '@/stores'

const PREFS_KEY = 'resume:export-prefs'

const props = withDefaults(
  defineProps<{
    open: boolean
    filename?: string
    busy?: boolean
    progress?: number
    stage?: string
  }>(),
  {
    filename: '陈墨-高级前端工程师-2025',
    busy: false,
    progress: 0,
    stage: '',
  },
)

const emit = defineEmits<{
  close: []
  export: [
    payload: {
      format: string
      filename: string
      options: { fonts: boolean; links: boolean; compress: boolean }
    },
  ]
  cancel: []
}>()

const fileName = ref(props.filename)
const format = ref('PDF')
const error = ref('')
const store = useResumeStore()
const issues = computed(() => store.issues)

const options = ref([
  { id: 'fonts', label: '嵌入字体（思源黑体 + Inter）', note: '保证排版一致', value: true },
  { id: 'links', label: '保留可点击链接与邮箱', note: '招聘系统可识别', value: true },
  { id: 'compress', label: '单页压缩排版', note: '自动收紧行距与字号', value: false },
])

const optionValue = (id: string): boolean =>
  options.value.find((item) => item.id === id)?.value ?? false

function toggle(id: string): void {
  const option = options.value.find((item) => item.id === id)
  if (option) option.value = !option.value
}

function close(): void {
  if (props.busy) return
  emit('close')
}

function confirm(): void {
  if (props.busy) return
  if (!fileName.value.trim()) {
    error.value = '请填写文件名'
    return
  }
  error.value = ''
  emit('export', {
    format: format.value,
    filename: fileName.value,
    options: {
      fonts: optionValue('fonts'),
      links: optionValue('links'),
      compress: optionValue('compress'),
    },
  })
}

function cancel(): void {
  emit('cancel')
}

watch(
  [format, options],
  () => {
    const prefs = {
      format: format.value,
      options: options.value.map((option) => ({ id: option.id, value: option.value })),
    }
    globalThis.localStorage?.setItem(PREFS_KEY, JSON.stringify(prefs))
  },
  { deep: true },
)

onMounted(() => {
  const raw = globalThis.localStorage?.getItem(PREFS_KEY)
  if (!raw) return
  try {
    const prefs = JSON.parse(raw) as {
      format?: string
      options?: { id: string; value: boolean }[]
    }
    if (prefs.format) format.value = prefs.format
    for (const saved of prefs.options ?? []) {
      const option = options.value.find((item) => item.id === saved.id)
      if (option) option.value = saved.value
    }
  } catch {
    /* 忽略损坏的偏好 */
  }
})
</script>

<template>
  <DialogShell
    :open="open"
    title="导出简历"
    description="导出后仍可继续编辑，随时重新生成。"
    width="520px"
    @close="close"
  >
    <Field label="文件名" for="export-filename" :error="error">
      <Input id="export-filename" v-model="fileName" data-autofocus />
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

          <ExportFooter
            :busy="props.busy"
            :progress="props.progress"
            :stage="props.stage"
            :format="format"
            :issues-count="issues.length"
            :page-count="store.pageCount"
            @cancel="cancel"
            @close="close"
            @confirm="confirm"
          />
  </DialogShell>
</template>

<style scoped>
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

</style>
