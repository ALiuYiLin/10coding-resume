<script setup lang="ts">
import { ref } from 'vue'

import { Maximize2 } from '@lucide/vue'
import { Button, DialogShell } from '@10coding-resume/components'
import { ClassicSingleColumn, type TemplateResume } from '@10coding-resume/template'

const page = ref(0)
const pageCount = ref(1)
const overflow = ref(false)
const fullscreenOpen = ref(false)

const demoResume: TemplateResume = {
  name: '陈墨',
  headline: '高级前端工程师 · 6 年经验',
  contact: '上海 · 138 0013 8000 · chenmo@mail.com · github.com/chenmo',
  targetRole: '高级前端工程师',
  targetCompanies: '字节跳动、小红书',
  summary:
    '6 年前端经验，专注 B 端与增长中台建设。主导 3 次架构升级，将核心页面 LCP 从 3.2s 优化至 0.9s，支撑日均 2600 万 PV。熟悉跨端渲染、数据可视化与低代码搭建，习惯用量化结果衡量技术价值。',
  customSections: [],
  experiences: [
    {
      id: 'exp-bytedance',
      company: '字节跳动',
      role: '高级前端工程师',
      period: '2022.03 — 至今',
      description:
        '主导增长中台前端架构升级，活动页搭建耗时由 3 天降至 4 小时，覆盖 120+ 营销页。\n建设统一投放组件库（48 个组件），接入 6 条业务线。\n推动首屏性能专项，LCP 由 3.2s 降至 0.9s，活动页转化率提升 4.6%。',
    },
    {
      id: 'exp-meituan',
      company: '美团',
      role: '前端工程师',
      period: '2019.07 — 2022.02',
      description:
        '重构外卖商家后台 12 个核心模块，代码量减少 40%，线上缺陷率下降 28%。\n搭建可视化数据看板，支持 30+ 指标自由组合，团队日活使用率 76%。',
    },
  ],
  projects: [
    {
      name: '增长中台可视化搭建平台',
      role: '技术负责人',
      year: '2023',
      description:
        '面向运营的低代码活动页平台，拖拽生成页面；模板复用率 68%，人力投入减少 50%。',
    },
    {
      name: '营销数据看板',
      role: '核心开发',
      year: '2022',
      description: '封装 18 类图表组件，支持 200 万行数据分片渲染，交互帧率稳定在 55fps。',
    },
  ],
  education: [
    { school: '浙江大学', degree: '计算机科学与技术 · 硕士', period: '2016 — 2019' },
    { school: '华中科技大学', degree: '软件工程 · 本科', period: '2012 — 2016' },
  ],
  skills:
    'TypeScript · React · Vue 3 · Node.js · 性能优化 · 数据可视化 · Webpack / Vite · 低代码搭建',
  languages: '英语 CET-6（可作为工作语言）· 普通话（母语）',
  awards: [
    {
      title: '年度技术突破奖',
      source: '字节跳动 · 团队奖',
      year: '2023',
      description: '主导的增长中台项目获年度技术突破奖，服务 6 条业务线。',
    },
    {
      title: '优秀毕业生',
      source: '浙江大学 · 计算机学院',
      year: '2019',
      description: '计算机学院优秀毕业生，毕业设计获评优秀。',
    },
  ],
}

function onPagesChange(count: number, isOverflow: boolean): void {
  pageCount.value = count
  overflow.value = isOverflow
}
</script>

<template>
  <ClassicSingleColumn
    v-model:page="page"
    :resume="demoResume"
    @pages-change="onPagesChange"
  />

  <div class="template-demo-bar">
    <Button size="sm" variant="secondary" :disabled="page <= 0" @click="page -= 1">
      上一页
    </Button>
    <span class="template-demo-page">第 {{ page + 1 }} / {{ pageCount }} 页</span>
    <Button size="sm" variant="secondary" :disabled="page >= pageCount - 1" @click="page += 1">
      下一页
    </Button>
    <Button size="sm" @click="fullscreenOpen = true">
      <Maximize2 :size="14" />
      全屏预览
    </Button>
  </div>

  <p v-if="overflow" class="template-demo-warn">内容超过单页，已自动分页。</p>

  <DialogShell
    :open="fullscreenOpen"
    title="模板 01 · 单栏经典"
    description="560 × 792 · A4 预览"
    width="680px"
    @close="fullscreenOpen = false"
  >
    <div class="template-fullscreen">
      <ClassicSingleColumn
        v-model:page="page"
        :resume="demoResume"
        @pages-change="onPagesChange"
      />
    </div>

    <div class="template-demo-bar">
      <Button size="sm" variant="secondary" :disabled="page <= 0" @click="page -= 1">
        上一页
      </Button>
      <span class="template-demo-page">第 {{ page + 1 }} / {{ pageCount }} 页</span>
      <Button size="sm" variant="secondary" :disabled="page >= pageCount - 1" @click="page += 1">
        下一页
      </Button>
      <Button size="sm" variant="secondary" @click="fullscreenOpen = false">关闭</Button>
    </div>
  </DialogShell>
</template>

<style scoped>
.template-demo {
  display: flex;
  justify-content: center;
  overflow: auto;
  padding: 18px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-alt);
}

.template-demo :deep(.ct-page) {
  flex: none;
}

.template-fullscreen {
  display: flex;
  justify-content: center;
  max-height: calc(92vh - 160px);
  overflow: auto;
  padding: 8px;
}

.template-fullscreen :deep(.ct-page) {
  flex: none;
}

.template-demo-bar {
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: center;
  margin-top: 12px;
}

.template-demo-page {
  color: var(--vp-c-text-2);
  font-size: 12px;
}

.template-demo-warn {
  margin: 8px 0 0;
  color: var(--vp-c-warning-text);
  font-size: 12px;
  text-align: center;
}
</style>
