<script setup lang="ts">
import type { Component } from 'vue'

import {
  ChevronDown,
  Files,
  LayoutDashboard,
  LayoutTemplate,
  LifeBuoy,
  Send,
  Settings,
} from '@lucide/vue'
import { NavItem } from '@10coding-resume/components'
import { useRoute, useRouter } from 'vue-router'

interface NavEntry {
  to: string
  label: string
  icon: Component
}

const route = useRoute()
const router = useRouter()

const workspaceNav: NavEntry[] = [
  { to: '/', label: '工作台', icon: LayoutDashboard },
  { to: '/resumes', label: '我的简历', icon: Files },
  { to: '/templates', label: '模板库', icon: LayoutTemplate },
  { to: '/applications', label: '投递进度', icon: Send },
]

const accountNav: NavEntry[] = [
  { to: '/settings', label: '设置', icon: Settings },
  { to: '/help', label: '帮助中心', icon: LifeBuoy },
]

function isActive(to: string): boolean {
  return to === '/' ? route.path === '/' : route.path.startsWith(to)
}

function go(to: string): void {
  if (route.path !== to) void router.push(to)
}
</script>

<template>
  <aside class="sidebar">
    <div class="brand">
      <div class="brand-mark">简</div>
      <div class="brand-text">
        <strong>简册</strong>
        <span>RESUME STUDIO</span>
      </div>
    </div>

    <nav class="nav-group" aria-label="工作区">
      <span class="group-label">工作区</span>
      <NavItem
        v-for="item in workspaceNav"
        :key="item.to"
        as-child
        :active="isActive(item.to)"
      >
        <a class="nav-link" :href="item.to" @click.prevent="go(item.to)">
          <component :is="item.icon" class="nav-icon" />
          <span class="nav-label">{{ item.label }}</span>
        </a>
      </NavItem>
    </nav>

    <nav class="nav-group" aria-label="账号">
      <span class="group-label">账号</span>
      <NavItem v-for="item in accountNav" :key="item.to" as-child :active="isActive(item.to)">
        <a class="nav-link" :href="item.to" @click.prevent="go(item.to)">
          <component :is="item.icon" class="nav-icon" />
          <span class="nav-label">{{ item.label }}</span>
        </a>
      </NavItem>
    </nav>

    <div class="sidebar-spacer" />

    <section class="plan">
      <div class="plan-head">
        <strong>PRO 版</strong>
        <span class="plan-count">8 / 20</span>
      </div>
      <div class="plan-track">
        <div class="plan-bar" />
      </div>
      <p>本月剩余 8 次高清导出</p>
    </section>

    <div class="user">
      <div class="user-left">
        <div class="avatar">陈</div>
        <span class="user-name">陈墨</span>
      </div>
      <ChevronDown :size="13" class="chevron" />
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  position: sticky;
  top: 0;
  display: flex;
  width: 236px;
  height: 100vh;
  flex: none;
  flex-direction: column;
  gap: 18px;
  padding: 18px 14px;
  border-right: 1px solid var(--color-line);
  background: var(--color-panel);
}

.brand {
  display: flex;
  gap: 9px;
  align-items: center;
}

.brand-mark {
  display: grid;
  width: 30px;
  height: 30px;
  flex: none;
  place-items: center;
  border-radius: 9px;
  background: var(--color-ink);
  color: var(--color-panel);
  font-family: var(--font-display);
  font-size: 14px;
  font-weight: 700;
}

.brand-text {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.brand-text strong {
  font-family: var(--font-display);
  font-size: 15px;
  font-weight: 700;
}

.brand-text span {
  color: var(--color-ink-3);
  font-family: var(--font-mono);
  font-size: 7.5px;
  letter-spacing: 0.08em;
}

.nav-group {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.group-label {
  padding: 0 2px 4px;
  color: var(--color-ink-3);
  font-family: var(--font-mono);
  font-size: 9.5px;
}

.nav-link {
  display: flex;
  gap: 10px;
  align-items: center;
  width: 100%;
}

.nav-icon {
  width: 16px;
  height: 16px;
  flex: none;
}

.sidebar-spacer {
  flex: 1;
}

.plan {
  display: flex;
  flex-direction: column;
  gap: 7px;
  padding: 12px;
  border-radius: 10px;
  background: var(--color-panel-soft);
}

.plan-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.plan-head strong {
  font-size: 11.5px;
  font-weight: 600;
}

.plan-count {
  color: var(--color-ink-3);
  font-family: var(--font-mono);
  font-size: 9.5px;
}

.plan-track {
  height: 4px;
  overflow: hidden;
  border-radius: 2px;
  background: #e4e8e8;
}

.plan-bar {
  width: 40%;
  height: 100%;
  border-radius: 2px;
  background: var(--color-accent);
}

.plan p {
  margin: 0;
  color: var(--color-ink-3);
  font-size: 10px;
}

.user {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.user-left {
  display: flex;
  gap: 9px;
  align-items: center;
}

.avatar {
  display: grid;
  width: 28px;
  height: 28px;
  place-items: center;
  border-radius: 50%;
  background: var(--color-accent-soft);
  color: var(--color-accent);
  font-size: 12px;
  font-weight: 600;
}

.user-name {
  font-size: 12.5px;
  font-weight: 500;
}

.chevron {
  color: var(--color-ink-3);
}

@media (max-width: 960px) {
  .sidebar {
    width: 68px;
    padding: 18px 10px;
    align-items: center;
  }

  .brand-text,
  .group-label,
  .nav-label,
  .plan,
  .user-name,
  .chevron {
    display: none;
  }

  .brand {
    justify-content: center;
  }

  .nav-group {
    width: 100%;
  }

  .nav-link {
    justify-content: center;
  }
}
</style>
