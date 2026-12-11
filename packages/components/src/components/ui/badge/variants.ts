import { cva, type VariantProps } from 'class-variance-authority'

/**
 * 徽章变体，对应设计稿「徽章」组：neutral / accent / warn / danger。
 * 设计稿：圆角 4、内边距 3×7、字号 10.5/500。
 */
export const badgeVariants = cva(
  'inline-flex items-center rounded-chip px-[7px] py-[3px] font-sans text-[10.5px] leading-none font-medium whitespace-nowrap',
  {
    variants: {
      variant: {
        neutral: 'bg-muted text-muted-foreground',
        accent: 'bg-accent text-accent-foreground',
        warning: 'bg-warning text-warning-foreground',
        destructive: 'bg-destructive text-destructive-foreground',
      },
    },
    defaultVariants: {
      variant: 'neutral',
    },
  },
)

export type BadgeVariants = VariantProps<typeof badgeVariants>
