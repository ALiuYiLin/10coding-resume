import { nextTick, ref } from 'vue'
import { defineStore } from 'pinia'

import {
  buildDocxBlob,
  buildPlainText,
  downloadBlob,
  normalizeFilename,
} from '@/lib/export-document'
import { useResumeStore } from '@/stores'
import { useToastStore } from '@/stores/toast'

export interface ExportPayload {
  format: string
  filename: string
  options: { fonts: boolean; links: boolean; compress: boolean }
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export const useExportStore = defineStore('export', () => {
  const store = useResumeStore()
  const toast = useToastStore()

  const dialogOpen = ref(false)
  const exporting = ref(false)
  const progress = ref(0)
  const stage = ref('')
  let cancelled = false

  function open(): void {
    dialogOpen.value = true
  }

  function close(): void {
    if (exporting.value) return
    dialogOpen.value = false
  }

  function cancel(): void {
    cancelled = true
    exporting.value = false
    progress.value = 0
    stage.value = ''
    toast.show('已取消导出')
  }

  async function run(payload: ExportPayload): Promise<void> {
    if (exporting.value) return
    exporting.value = true
    cancelled = false
    progress.value = 10
    stage.value = '准备内容…'

    try {
      await sleep(120)
      progress.value = 35
      stage.value = '排版分页…'
      await sleep(120)
      if (cancelled) return

      const layout = { order: [...store.sectionOrder], hidden: [...store.hiddenSections] }
      const filename = normalizeFilename(payload.filename, payload.format)

      if (payload.format === 'PDF') {
        progress.value = 70
        stage.value = '正在打开打印对话框…'
        await sleep(120)
        if (cancelled) return

        if (payload.options.compress && store.design.layout !== 'compact') {
          stage.value = '压缩排版并重新分页…'
          store.setForceCompact(true)
          await sleep(400)
          if (store.hasOverflow) {
            stage.value = '压缩后仍超出单页'
            toast.show('压缩后仍超出单页，请精简内容')
            return
          }
        }

        if (cancelled) return

        dialogOpen.value = false
        await nextTick()
        await new Promise<void>((resolve) => {
          requestAnimationFrame(() => resolve())
        })

        document.documentElement.classList.toggle('print-compact', payload.options.compress)
        document.documentElement.classList.toggle('print-fonts', payload.options.fonts)
        progress.value = 100
        stage.value = '已打开打印对话框'
        window.print()
        document.documentElement.classList.remove('print-compact', 'print-fonts')
        toast.show('已打开打印对话框，选择「另存为 PDF」即可')
        return
      }

      if (payload.format === '纯文本') {
        const text = buildPlainText(store.resume, payload.options, layout)
        downloadBlob(new Blob([text], { type: 'text/plain;charset=utf-8' }), filename)
      } else {
        progress.value = 60
        stage.value = '生成 DOCX…'
        const blob = await buildDocxBlob(store.resume, payload.options, layout)
        downloadBlob(blob, filename)
      }

      progress.value = 100
      dialogOpen.value = false
      toast.show(`已下载 ${filename}`)
    } catch {
      stage.value = '导出失败'
      toast.show('导出失败，请重试')
    } finally {
      store.setForceCompact(false)
      setTimeout(() => {
        exporting.value = false
        progress.value = 0
        stage.value = ''
      }, 600)
    }
  }

  function print(): void {
    window.print()
  }

  return {
    dialogOpen,
    exporting,
    progress,
    stage,
    open,
    close,
    cancel,
    run,
    print,
  }
})
