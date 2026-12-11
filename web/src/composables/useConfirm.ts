import ConfirmDialog from '@/components/dialog/ConfirmDialog.vue'

import { useDialog } from './useDialog'

export interface ConfirmOptions {
  title: string
  description?: string
  confirmText?: string
  cancelText?: string
  tone?: 'default' | 'danger'
}

const confirmDialog = useDialog(ConfirmDialog, {
  dialogProps: { width: '400px' },
})

/** 命令式确认框：可在 setup 之外、composable 或路由守卫中直接 await。 */
export async function confirm(options: ConfirmOptions): Promise<boolean> {
  const [ok] = await confirmDialog.open(
    {
      description: options.description,
      confirmText: options.confirmText,
      cancelText: options.cancelText,
      tone: options.tone,
    },
    { dialogProps: { title: options.title, width: '400px' } },
  )
  return ok
}
