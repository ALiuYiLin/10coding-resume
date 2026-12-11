import { cva, type VariantProps } from 'class-variance-authority'

/** 提示条：成功/强调、警告、危险、中性。 */
export const alertVariants = cva(
  'flex w-full items-center justify-between gap-2 rounded-control px-3 py-2 font-sans text-[10.5px] leading-relaxed',
  {
    variants: {
      tone: {
        accent: 'bg-accent text-accent-foreground',
        warning: 'bg-warning text-warning-foreground',
        danger: 'bg-destructive text-destructive-foreground',
        muted: 'bg-muted text-muted-foreground',
      },
    },
    defaultVariants: {
      tone: 'muted',
    },
  },
)

export type AlertVariants = VariantProps<typeof alertVariants>
