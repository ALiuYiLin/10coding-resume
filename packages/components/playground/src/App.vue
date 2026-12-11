<script setup lang="ts">
import { FileText, LayoutDashboard, Send, Sparkles } from 'lucide-vue-next'
import { ref } from 'vue'

import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Field,
  Input,
  NavItem,
  ResumeCard,
  Textarea,
} from '@lib'

const navItems = [
  { label: '工作台', icon: LayoutDashboard },
  { label: '我的简历', icon: FileText },
  { label: '投递进度', icon: Send },
  { label: '模板库', icon: Sparkles },
]

const activeNav = ref('工作台')
const company = ref('字节跳动 · 增长团队')
const description = ref('主导增长中台前端架构升级，将活动页搭建耗时从 3 天缩短至 4 小时。')
</script>

<template>
  <div class="page">
    <header class="page__head">
      <p class="page__eyebrow">shadcn-vue · design tokens</p>
      <h1 class="page__title">组件预览</h1>
      <p class="page__lead">
        颜色、字号、圆角全部来自 ui/pencil/10coding-resume.pen；组件基于 reka-ui + Tailwind v4
        语义令牌实现。
      </p>
    </header>

    <section class="grid">
      <Card>
        <CardHeader>
          <CardTitle>按钮 · Button</CardTitle>
          <CardDescription>primary / secondary / ghost，含禁用态</CardDescription>
        </CardHeader>
        <CardContent class="row">
          <Button>继续编辑</Button>
          <Button variant="secondary">导出 PDF</Button>
          <Button variant="ghost">取消</Button>
          <Button disabled>禁用</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>徽章 · Badge</CardTitle>
          <CardDescription>neutral / accent / warning / destructive</CardDescription>
        </CardHeader>
        <CardContent class="row">
          <Badge>草稿</Badge>
          <Badge variant="accent">进行中</Badge>
          <Badge variant="warning">待完善</Badge>
          <Badge variant="destructive">已过期</Badge>
        </CardContent>
      </Card>

      <Card class="span-2">
        <CardHeader>
          <CardTitle>字段 · Field</CardTitle>
          <CardDescription>单行输入与多行文本，标签 11.5/500</CardDescription>
        </CardHeader>
        <CardContent class="fields">
          <Field label="公司" for="company">
            <Input id="company" v-model="company" placeholder="公司 · 团队" />
          </Field>
          <Field label="工作描述" for="desc" hint="建议 60 字以内，突出量化结果。">
            <Textarea id="desc" v-model="description" />
          </Field>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>导航项 · NavItem</CardTitle>
          <CardDescription>active / default，图标来自 lucide</CardDescription>
        </CardHeader>
        <CardContent>
          <div class="nav">
            <NavItem
              v-for="item in navItems"
              :key="item.label"
              :label="item.label"
              :icon="item.icon"
              :active="activeNav === item.label"
              @click="activeNav = item.label"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>简历卡片 · ResumeCard</CardTitle>
          <CardDescription>Card 复合组件，含封面缩略图与进度条</CardDescription>
        </CardHeader>
        <CardContent class="preview-center">
          <ResumeCard
            title="陈墨 · 高级前端工程师"
            score="ATS 92"
            note="6 个区块 · 更新于 2 天前"
            :progress="72"
          />
        </CardContent>
      </Card>
    </section>
  </div>
</template>

<style scoped>
.page {
  max-width: 1080px;
  margin: 0 auto;
  padding: 40px 24px 64px;
}

.page__head {
  display: grid;
  gap: 8px;
  margin-bottom: 28px;
}

.page__eyebrow {
  margin: 0;
  color: var(--resume-accent);
  font-family: var(--resume-font-mono);
  font-size: 11.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.page__title {
  margin: 0;
  font-family: var(--resume-font-display);
  font-size: 34px;
  font-weight: 650;
  letter-spacing: -0.02em;
  line-height: 1.15;
}

.page__lead {
  margin: 0;
  max-width: 62ch;
  color: var(--resume-ink-2);
  font-size: 13.5px;
  line-height: 1.7;
}

.grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
  align-items: start;
}

.span-2 {
  grid-column: span 2;
}

.row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.nav {
  display: grid;
  gap: 4px;
  padding: 8px;
  border: 1px solid var(--resume-line);
  border-radius: var(--resume-radius-card);
  background: var(--resume-panel-soft);
}

.preview-center {
  display: flex;
  justify-content: center;
  padding-bottom: 14px;
}

@media (max-width: 760px) {
  .grid,
  .fields {
    grid-template-columns: minmax(0, 1fr);
  }

  .span-2 {
    grid-column: span 1;
  }
}
</style>
