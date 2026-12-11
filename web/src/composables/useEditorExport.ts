import { nextTick, ref } from 'vue'

import {
  buildDocxBlob,
  buildPlainText,
  downloadBlob,
  normalizeFilename,
} from '@/lib/export-document'
import { useResumeStore } from '@/stores'

export interface ExportPayload {
  format: string
  filename: string
  options: { fonts: boolean; links: boolean; compress: boolean }
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/** 导出流程状态机：PDF 走打印，TXT/DOCX 直接下载，支持取消与失败提示。 */
export function useEditorExport(notify: (message: string) => void) {
  const store = useResumeStore()
  const dialogOpen = ref(false)
  const exporting = ref(false)
  const exportProgress = ref(0)
  const exportStage = ref('')
  let cancelled = false

  function onExport(payload: ExportPayload): void {
    void runExport(payload)
  }

  function cancelExport(): void {
    cancelled = true
    exporting.value = false
    exportProgress.value = 0
    exportStage.value = ''
    notify('已取消导出')
  }

  async function runExport(payload: ExportPayload): Promise<void> {
    if (exporting.value) return
    exporting.value = true
    cancelled = false
    exportProgress.value = 10
    exportStage.value = '准备内容…'

    try {
      await sleep(120)
      exportProgress.value = 35
      exportStage.value = '排版分页…'
      await sleep(120)
      if (cancelled) return

      const layout = { order: [...store.sectionOrder], hidden: [...store.hiddenSections] }
      const filename = normalizeFilename(payload.filename, payload.format)

      if (payload.format === 'PDF') {
        exportProgress.value = 70
        exportStage.value = '正在打开打印对话框…'
        await sleep(120)
        if (cancelled) return

        if (payload.options.compress && store.design.layout !== 'compact') {
          exportStage.value = '压缩排版并重新分页…'
          store.setForceCompact(true)
          await sleep(400)
          if (store.hasOverflow) {
            exportStage.value = '压缩后仍超出单页'
            notify('压缩后仍超出单页，请精简内容')
            return
          }
        }

        if (cancelled) return

        // 先卸载导出弹窗与遮罩，避免它们被浏览器打印进 PDF
        dialogOpen.value = false
        await nextTick()
        await new Promise<void>((resolve) => {
          requestAnimationFrame(() => resolve())
        })

        document.documentElement.classList.toggle('print-compact', payload.options.compress)
        document.documentElement.classList.toggle('print-fonts', payload.options.fonts)
        exportProgress.value = 100
        exportStage.value = '已打开打印对话框'
        window.print()
        document.documentElement.classList.remove('print-compact', 'print-fonts')
        notify('已打开打印对话框，选择「另存为 PDF」即可')
        return
      }

      if (payload.format === '纯文本') {
        const text = buildPlainText(store.resume, payload.options, layout)
        downloadBlob(new Blob([text], { type: 'text/plain;charset=utf-8' }), filename)
      } else {
        exportProgress.value = 60
        exportStage.value = '生成 DOCX…'
        const blob = await buildDocxBlob(store.resume, payload.options, layout)
        downloadBlob(blob, filename)
      }

      exportProgress.value = 100
      dialogOpen.value = false
      notify(`已下载 ${filename}`)
    } catch {
      exportStage.value = '导出失败'
      notify('导出失败，请重试')
    } finally {
      store.setForceCompact(false)
      setTimeout(() => {
        exporting.value = false
        exportProgress.value = 0
        exportStage.value = ''
      }, 600)
    }
  }

  return {
    dialogOpen,
    exporting,
    exportProgress,
    exportStage,
    onExport,
    cancelExport,
  }
}
