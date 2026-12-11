<script setup lang="ts">
import { RouterLink } from 'vue-router'

import { useCounterStore } from '@/stores'

const counter = useCounterStore()

const features = [
  {
    title: 'Vite 8',
    body: '原生 ESM 开发服务器，HMR 即时生效；构建输出带 hash 的静态资源。',
  },
  {
    title: 'Vue 3 + TS',
    body: '`<script setup lang="ts">` + vue-tsc 严格类型检查，路径别名 `@/` 指向 `src`。',
  },
  {
    title: 'Pinia',
    body: '组合式与 options 两种 store 写法都已接入，示例见下方计数器。',
  },
  {
    title: 'Vue Router',
    body: 'history 模式、路由级懒加载、404 兜底与页面标题同步。',
  },
]
</script>

<template>
  <section class="hero">
    <p class="hero__eyebrow">10coding · Resume</p>
    <h1 class="hero__title">在线简历构建器</h1>
    <p class="hero__lead">
      项目脚手架已就绪：pnpm workspace + TypeScript，<code>web/</code> 目录为
      Vite + Vue 3 + Pinia + Vue Router 应用。页面样式取自
      <code>ui/</code> 设计稿的设计变量（accent <code>#0E7C66</code>）。
    </p>
    <div class="hero__actions">
      <RouterLink to="/about" class="button button--primary">查看示例路由</RouterLink>
    </div>
  </section>

  <section class="grid" aria-label="技术栈">
    <article v-for="feature in features" :key="feature.title" class="card">
      <h2 class="card__title">{{ feature.title }}</h2>
      <p class="card__body">{{ feature.body }}</p>
    </article>
  </section>

  <section class="panel">
    <div>
      <h2 class="panel__title">Pinia 状态演示</h2>
      <p class="panel__body">
        count = <strong>{{ counter.count }}</strong> · doubled =
        <strong>{{ counter.doubled }}</strong>
      </p>
    </div>
    <div class="panel__actions">
      <button type="button" class="button button--primary" @click="counter.increment()">
        递增
      </button>
      <button type="button" class="button" @click="counter.reset()">重置</button>
    </div>
  </section>
</template>

<style scoped>
.hero {
  display: grid;
  gap: 14px;
  padding: 8px 0 36px;
}

.hero__eyebrow {
  margin: 0;
  color: var(--color-accent);
  font-family: var(--font-mono);
  font-size: 12.5px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.hero__title {
  margin: 0;
  font-size: clamp(30px, 5vw, 44px);
  font-weight: 650;
  letter-spacing: -0.02em;
  line-height: 1.15;
}

.hero__lead {
  max-width: 60ch;
  margin: 0;
  color: var(--color-muted);
  line-height: 1.7;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding-top: 6px;
}

.grid {
  display: grid;
  gap: 14px;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
}

.card {
  padding: 18px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-md);
  background: var(--color-surface);
}

.card__title {
  margin: 0 0 8px;
  font-size: 15px;
  font-weight: 600;
}

.card__body {
  margin: 0;
  color: var(--color-muted);
  font-size: 13.5px;
  line-height: 1.65;
}

.panel {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
  justify-content: space-between;
  margin-top: 20px;
  padding: 18px;
  border: 1px solid var(--color-line);
  border-radius: var(--radius-md);
  background: var(--color-panel);
}

.panel__title {
  margin: 0 0 6px;
  font-size: 14px;
  font-weight: 600;
}

.panel__body {
  margin: 0;
  color: var(--color-muted);
  font-family: var(--font-mono);
  font-size: 13px;
}

.panel__actions {
  display: flex;
  gap: 8px;
}
</style>
