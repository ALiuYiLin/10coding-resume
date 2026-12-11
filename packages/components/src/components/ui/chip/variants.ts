import { cva, type VariantProps } from 'class-variance-authority'

/** 标签/筛选 chip：默认、选中、虚线新增、警告与强调。 */
export const chipVariants = cva(
  'inline-flex items-center gap-1 rounded-chip border px-2 py-[3px] font-sans text-[9.5px] leading-none whitespace-nowrap transition-colors outline-none select-none focus-visible:ring-2 focus-visible:ring-ring/40 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-[11px] [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'border-border bg-card text-subtle hover:text-foreground',
        selected: 'border-brand bg-accent text-accent-foreground',
        dashed: 'border-dashed border-border bg-transparent text-subtle hover:text-foreground',
        warning: 'border-warning-foreground/30 bg-warning text-warning-foreground',
        accent: 'border-transparent bg-accent text-accent-foreground',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export type ChipVariants = VariantProps<typeof chipVariants>
