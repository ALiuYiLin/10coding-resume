<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="page">
    <p class="page__eyebrow">/about</p>
    <h1 class="page__title">关于</h1>
    <p class="page__lead">
      这是一个路由级懒加载的示例页面，构建后会被拆成独立 chunk。它用来验证
      <code>@/</code> 别名、路由懒加载与布局切换是否正常。
    </p>

    <dl class="facts">
      <div class="facts__row">
        <dt>包管理器</dt>
        <dd>pnpm workspace（<code>pnpm-workspace.yaml</code>）</dd>
      </div>
      <div class="facts__row">
        <dt>语言</dt>
        <dd>TypeScript strict（继承 <code>tsconfig.base.json</code>）</dd>
      </div>
      <div class="facts__row">
        <dt>样式</dt>
        <dd>原生 CSS + 设计变量（<code>src/styles/main.css</code>）</dd>
      </div>
    </dl>

    <RouterLink to="/" class="button button--primary">返回首页</RouterLink>
  </section>
</template>

<style scoped>
.page {
  display: grid;
  gap: 16px;
  justify-items: start;
}

.page__eyebrow {
  margin: 0;
  color: var(--color-accent);
  font-family: var(--font-mono);
  font-size: 12.5px;
}

.page__title {
  margin: 0;
  font-size: 30px;
  letter-spacing: -0.01em;
}

.page__lead {
  max-width: 62ch;
  margin: 0;
  color: var(--color-muted);
  line-height: 1.7;
}

.facts {
  display: grid;
  width: 100%;
  margin: 4px 0;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-md);
  background: var(--color-surface);
}

.facts__row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px 24px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--color-line);
}

.facts__row:last-child {
  border-bottom: 0;
}

.facts dt {
  min-width: 96px;
  color: var(--color-muted);
  font-size: 13.5px;
}

.facts dd {
  margin: 0;
  font-size: 13.5px;
}
</style>
