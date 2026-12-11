import { cva, type VariantProps } from 'class-variance-authority'

/**
 * 按钮变体，对应设计稿「按钮」组：primary / secondary / ghost。
 * 设计稿：圆角 8、内边距 9×14、字号 12.5/600、图标 14。
 */
export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-[7px] whitespace-nowrap rounded-control font-sans text-[12.5px] font-semibold transition-colors outline-none select-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-[14px] [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'bg-primary text-primary-foreground hover:bg-primary/90',
        secondary:
          'border border-border bg-secondary text-secondary-foreground hover:bg-muted',
        ghost: 'text-muted-foreground hover:bg-muted hover:text-foreground',
        destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/80',
        'danger-ghost':
          'text-destructive-foreground hover:bg-destructive hover:text-destructive-foreground',
        link: 'text-accent-foreground underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-9 px-[14px] py-[9px]',
        sm: 'h-8 px-3 text-[12px]',
        icon: 'size-9 p-0',
        xs: 'h-5 gap-[5px] px-2 text-[10px] [&_svg]:size-[11px]',
        'icon-xs': 'size-5 p-0 [&_svg]:size-[11px]',
        'icon-sm': 'size-7 p-0 [&_svg]:size-[14px]',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

export type ButtonVariants = VariantProps<typeof buttonVariants>
