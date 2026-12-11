import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * 合并 class：clsx 处理条件值，tailwind-merge 消解冲突的原子类。
 * shadcn-vue 约定，所有组件都通过它拼 class。
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}
