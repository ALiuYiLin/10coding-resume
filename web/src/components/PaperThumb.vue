<script setup lang="ts">
type Layout = 'single' | 'two-col' | 'dense'

const props = withDefaults(
  defineProps<{
    layout?: Layout
    accent?: string
  }>(),
  {
    layout: 'single',
    accent: '#16191B',
  },
)

const sections = { single: 4, 'two-col': 4, dense: 5 } as const
</script>

<template>
  <div class="paper" :class="`paper--${props.layout}`" :style="{ '--pa': props.accent }">
    <div class="paper-top">
      <span class="bar bar--name" />
      <span class="bar bar--role" />
    </div>
    <span class="rule" />
    <div class="paper-body">
      <aside class="paper-side">
        <span class="photo" />
        <span class="bar bar--line" />
        <span class="bar bar--line" />
        <span class="bar bar--line" />
        <span class="bar bar--line bar--short" />
      </aside>
      <div class="paper-main">
        <section v-for="section in sections[props.layout]" :key="section" class="section">
          <span class="bar bar--heading" />
          <span class="bar bar--line" />
          <span class="bar bar--line" />
          <span class="bar bar--line bar--short" />
        </section>
      </div>
    </div>
  </div>
</template>

<style scoped>
.paper {
  display: flex;
  width: 150px;
  height: 212px;
  flex-direction: column;
  gap: 6px;
  padding: 12px;
  border-radius: 3px;
  background: var(--color-panel);
  box-shadow: 0 2px 10px rgb(20 23 26 / 6%);
}

.paper-top {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.bar {
  display: block;
  border-radius: 1px;
  background: #dfe4e4;
}

.bar--name {
  width: 44px;
  height: 5px;
  background: var(--color-ink);
}

.bar--role {
  width: 62px;
  height: 3px;
  background: #c6cccc;
}

.rule {
  height: 1px;
  background: var(--color-line);
}

.paper-body {
  display: flex;
  flex: 1;
  gap: 8px;
  align-items: stretch;
}

.paper-side {
  display: none;
  width: 38px;
  flex-direction: column;
  gap: 4px;
}

.paper-main {
  display: flex;
  flex: 1;
  flex-direction: column;
  justify-content: space-between;
  gap: 7px;
}

.section {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.bar--heading {
  width: 18px;
  height: 3px;
  background: var(--pa);
}

.bar--line {
  width: 100%;
  height: 2.5px;
}

.bar--short {
  width: 62%;
}

.photo {
  display: block;
  width: 38px;
  height: 38px;
  margin-bottom: 2px;
  border-radius: 2px;
  background: color-mix(in srgb, var(--pa) 14%, #f5f7f7);
}

.paper--two-col .paper-side {
  display: flex;
}

.paper--two-col .paper-main {
  gap: 6px;
}

.paper--dense .paper-main {
  gap: 5px;
}

.paper--dense .section {
  gap: 2px;
}

.paper--dense .bar--line {
  height: 2px;
}
</style>
