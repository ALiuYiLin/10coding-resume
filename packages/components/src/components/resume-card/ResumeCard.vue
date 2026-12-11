<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { computed } from 'vue'

import { cn } from '../../lib/utils'
import { Card } from '../ui/card'

interface Props {
  /** 卡片标题，如「陈墨 · 高级前端工程师」 */
  title: string
  /** 右上角评分，如「ATS 92」 */
  score?: string
  /** 底部备注，如「6 个区块 · 更新于 2 天前」 */
  note?: string
  /** 进度百分比 0-100 */
  progress?: number
  /** 评分与进度条色调：accent（默认绿）/ muted（灰）/ warning（黄） */
  scoreTone?: 'accent' | 'muted' | 'warning'
  class?: HTMLAttributes['class']
}

const props = withDefaults(defineProps<Props>(), {
  score: '',
  note: '',
  progress: 0,
  scoreTone: 'accent',
})

const progressWidth = computed(() => `${Math.min(100, Math.max(0, props.progress))}%`)

const scoreClass = computed(() => {
  if (props.scoreTone === 'warning') return 'text-warning-foreground'
  if (props.scoreTone === 'muted') return 'text-muted-foreground'
  return 'text-accent-foreground'
})

const barClass = computed(() => {
  if (props.scoreTone === 'warning') return 'bg-warning-foreground'
  if (props.scoreTone === 'muted') return 'bg-muted-foreground'
  return 'bg-brand'
})
</script>

<template>
  <Card :class="cn('w-[312px] overflow-hidden p-0', props.class)">
    <!-- 封面：简历纸张缩略图，尺寸与设计稿 1:1 -->
    <div class="flex h-[168px] items-center justify-center bg-canvas">
      <div
        class="flex h-[150px] w-[106px] flex-col gap-[3.5px] rounded-[3px] border border-paper-line bg-card p-[9px]"
      >
        <div class="h-[4.5px] w-[38px] rounded-[1px] bg-foreground" />
        <div class="h-[3px] w-[56px] rounded-[1px] bg-paper-strong" />
        <div class="my-[2px] h-px w-full bg-border" />
        <div class="h-[3px] w-[20px] rounded-[1px] bg-brand" />
        <div class="h-[2.5px] w-full rounded-[1px] bg-paper-line" />
        <div class="h-[2.5px] w-full rounded-[1px] bg-paper-line" />
        <div class="h-[2.5px] w-[52px] rounded-[1px] bg-paper-line" />
        <div class="h-[3px] w-[20px] rounded-[1px] bg-brand" />
        <div class="h-[2.5px] w-full rounded-[1px] bg-paper-line" />
        <div class="h-[2.5px] w-[64px] rounded-[1px] bg-paper-line" />
        <div class="h-[3.5px] w-[20px] rounded-[1px] bg-brand" />
        <div class="h-[2.5px] w-full rounded-[1px] bg-paper-line" />
        <div class="h-[2.5px] w-[58px] rounded-[1px] bg-paper-line" />
      </div>
    </div>

    <div class="flex flex-col gap-[9px] p-3.5">
      <div class="flex items-center justify-between gap-2">
        <span class="font-sans text-[12.5px] font-semibold text-foreground">{{ title }}</span>
        <span
          v-if="score"
          class="font-sans text-[10.5px] font-medium whitespace-nowrap"
          :class="scoreClass"
        >
          {{ score }}
        </span>
      </div>

      <span v-if="note" class="block font-sans text-[10px] leading-none text-subtle">{{ note }}</span>

      <div class="h-1 w-full overflow-hidden rounded-full bg-track">
        <div
          class="h-full rounded-full transition-[width] duration-300"
          :class="barClass"
          :style="{ width: progressWidth }"
        />
      </div>
    </div>
  </Card>
</template>
