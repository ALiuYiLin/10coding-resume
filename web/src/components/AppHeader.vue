<script setup lang="ts">
import { RouterLink } from 'vue-router'

import { useAppStore } from '@/stores'

const appStore = useAppStore()

const links = [
  { to: '/', label: '首页' },
  { to: '/about', label: '关于' },
]
</script>

<template>
  <header class="app-header">
    <RouterLink to="/" class="brand" aria-label="10coding Resume 首页">
      <span class="brand__mark" aria-hidden="true">R</span>
      <span class="brand__name">10coding Resume</span>
    </RouterLink>

    <nav class="nav" aria-label="主导航">
      <RouterLink
        v-for="link in links"
        :key="link.to"
        :to="link.to"
        class="nav__link"
        exact-active-class="nav__link--active"
      >
        {{ link.label }}
      </RouterLink>
    </nav>

    <button
      type="button"
      class="theme-toggle"
      :aria-pressed="appStore.isDark"
      :title="appStore.isDark ? '切换到浅色模式' : '切换到深色模式'"
      @click="appStore.toggleTheme()"
    >
      {{ appStore.isDark ? '☾' : '☀' }}
      <span class="theme-toggle__label">{{ appStore.isDark ? '深色' : '浅色' }}</span>
    </button>
  </header>
</template>

<style scoped>
.app-header {
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  gap: 16px;
  align-items: center;
  padding: 12px 24px;
  border-bottom: 1px solid var(--color-line);
  background: color-mix(in srgb, var(--color-surface) 88%, transparent);
  backdrop-filter: blur(10px);
}

.brand {
  display: inline-flex;
  gap: 10px;
  align-items: center;
  color: var(--color-text);
  font-weight: 600;
  letter-spacing: 0.01em;
  text-decoration: none;
}

.brand__mark {
  display: grid;
  width: 28px;
  height: 28px;
  place-items: center;
  border-radius: 9px;
  background: var(--color-accent);
  color: #fff;
  font-size: 14px;
  font-weight: 700;
}

.nav {
  display: flex;
  gap: 4px;
  margin-inline-start: auto;
}

.nav__link {
  padding: 6px 12px;
  border-radius: 8px;
  color: var(--color-muted);
  font-size: 14px;
  text-decoration: none;
  transition:
    color 0.15s ease,
    background-color 0.15s ease;
}

.nav__link:hover {
  background: var(--color-panel);
  color: var(--color-text);
}

.nav__link--active {
  background: var(--color-accent-soft);
  color: var(--color-accent);
  font-weight: 500;
}

.theme-toggle {
  display: inline-flex;
  gap: 6px;
  align-items: center;
  padding: 6px 12px;
  border: 1px solid var(--color-line);
  border-radius: 8px;
  background: var(--color-surface);
  color: var(--color-text);
  font: inherit;
  font-size: 13px;
  cursor: pointer;
}

.theme-toggle:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);
}

.theme-toggle__label {
  color: var(--color-muted);
}

@media (max-width: 640px) {
  .brand__name,
  .theme-toggle__label {
    display: none;
  }
}
</style>
