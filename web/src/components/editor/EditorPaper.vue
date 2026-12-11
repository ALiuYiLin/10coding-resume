<script setup lang="ts">
import type { EditorResume } from '@/data/mock'

defineProps<{
  resume: EditorResume
}>()
</script>

<template>
  <section class="canvas">
    <div class="canvas-toolbar">
      <span class="mono">A4 · 210 × 297 MM · 1 页</span>
      <div class="zoom">
        <button type="button" class="icon-btn" aria-label="缩小">−</button>
        <span class="mono">70%</span>
        <button type="button" class="icon-btn" aria-label="放大">＋</button>
        <span class="zoom-fit">适合窗口</span>
      </div>
    </div>

    <div class="paper">
      <header class="resume-head">
        <h1>{{ resume.name }}</h1>
        <p class="headline">{{ resume.headline }}</p>
        <p class="contact">{{ resume.contact }}</p>
      </header>
      <span class="head-rule" />
      <p class="summary">{{ resume.summary }}</p>

      <section class="paper-section">
        <h2>工作经历</h2>
        <article v-for="item in resume.experiences" :key="item.id" class="entry">
          <div class="entry-head">
            <strong>{{ item.company }}</strong>
            <span class="period">{{ item.period }}</span>
          </div>
          <p class="role">{{ item.role }}</p>
          <p v-for="(line, index) in item.description.split('\n')" :key="index" class="bullet">
            · {{ line }}
          </p>
        </article>
      </section>

      <section class="paper-section">
        <h2>项目经历</h2>
        <article v-for="item in resume.projects" :key="item.name" class="entry">
          <div class="entry-head">
            <strong>{{ item.name }}</strong>
            <span class="period">{{ item.year }}</span>
          </div>
          <p class="role">{{ item.role }}</p>
          <p class="bullet">· {{ item.description }}</p>
        </article>
      </section>

      <section class="paper-section">
        <h2>教育经历</h2>
        <article v-for="item in resume.education" :key="item.school" class="entry">
          <div class="entry-head">
            <strong>{{ item.school }}</strong>
            <span class="period">{{ item.period }}</span>
          </div>
          <p class="role">{{ item.degree }}</p>
        </article>
      </section>

      <section class="paper-section">
        <h2>技能与语言</h2>
        <p class="body-line">{{ resume.skills }}</p>
        <p class="body-line">{{ resume.languages }}</p>
      </section>

      <section class="paper-section">
        <h2>荣誉与奖项</h2>
        <article v-for="item in resume.awards" :key="item.title" class="entry">
          <div class="entry-head">
            <strong>{{ item.title }}</strong>
            <span class="period">{{ item.year }}</span>
          </div>
          <p class="role">{{ item.source }}</p>
          <p class="bullet">· {{ item.description }}</p>
        </article>
      </section>
    </div>
  </section>
</template>

<style scoped>
.canvas {
  display: flex;
  min-width: 0;
  flex: 1;
  flex-direction: column;
  gap: 10px;
  align-items: center;
  overflow: auto;
  padding: 16px 24px 32px;
}

.canvas-toolbar {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
}

.canvas-toolbar .mono {
  font-size: 8.5px;
}

.zoom {
  display: flex;
  gap: 8px;
  align-items: center;
}

.zoom .mono {
  font-size: 9px;
}

.zoom-fit {
  color: var(--color-ink-3);
  font-size: 10px;
}

.paper {
  display: flex;
  width: 560px;
  height: 792px;
  flex: none;
  flex-direction: column;
  gap: 16px;
  padding: 40px 42px;
  background: var(--color-panel);
  box-shadow: var(--shadow-paper);
}

.resume-head h1 {
  margin: 0;
  font-family: var(--font-display);
  font-size: 27px;
  font-weight: 700;
  line-height: 1.1;
}

.headline {
  margin: 3px 0 0;
  color: var(--color-ink-2);
  font-size: 10.25px;
}

.contact {
  margin: 2px 0 0;
  color: var(--color-ink-3);
  font-size: 8.5px;
}

.head-rule {
  height: 1.5px;
  background: var(--color-ink);
}

.summary {
  margin: 0;
  color: var(--color-ink-2);
  font-size: 9.5px;
  line-height: 1.65;
}

.paper-section {
  display: flex;
  flex-direction: column;
  gap: 7px;
}

.paper-section h2 {
  margin: 0;
  color: var(--color-accent);
  font-size: 9.75px;
  font-weight: 700;
}

.entry {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.entry-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
}

.entry-head strong {
  font-size: 10.25px;
  font-weight: 600;
}

.period {
  color: var(--color-ink-3);
  font-family: var(--font-mono);
  font-size: 8.5px;
  white-space: nowrap;
}

.role {
  margin: 0;
  color: var(--color-ink-2);
  font-size: 9.75px;
}

.bullet,
.body-line {
  margin: 0;
  color: var(--color-ink-2);
  font-size: 9.5px;
  line-height: 1.55;
}

@media (max-width: 900px) {
  .paper {
    width: 100%;
    max-width: 560px;
    height: auto;
  }
}
</style>
