<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted } from 'vue'

import { ArrowLeft, Printer } from '@lucide/vue'
import { Button } from '@10coding-resume/components'
import { useRoute, useRouter } from 'vue-router'

import EditorPaper from '@/components/editor/canvas/EditorPaper.vue'
import { useSharedResumeStore } from '@/stores'

const shared = useSharedResumeStore()
const route = useRoute()
const router = useRouter()

const resume = computed(() => shared.snapshot?.resume)

onMounted(() => {
  shared.load(String(route.params.token ?? ''))
})

onBeforeUnmount(() => {
  shared.reset()
})

function print(): void {
  window.print()
}
</script>

<template>
  <div class="share">
    <header class="share-topbar">
      <strong>简册 Resume Studio</strong>
      <span class="badge">只读分享</span>
      <div class="spacer" />
      <Button size="sm" variant="secondary" @click="print">
        <Printer />
        打印
      </Button>
      <Button size="sm" variant="ghost" @click="router.push('/')">
        <ArrowLeft />
        返回工作台
      </Button>
    </header>

    <main v-if="shared.status === 'ok' && resume" class="share-body">
      <EditorPaper
        :resume="resume"
        :design="shared.snapshot?.design"
        :section-order="shared.snapshot?.sectionOrder"
        :hidden-sections="shared.snapshot?.hiddenSections"
      />
    </main>

    <main v-else-if="shared.status === 'expired'" class="share-empty">
      <h1>链接已失效</h1>
      <p>分享链接有效期为 7 天，请让简历所有者重新生成。</p>
    </main>

    <main v-else-if="shared.status === 'invalid'" class="share-empty">
      <h1>链接无效</h1>
      <p>找不到这份分享，链接可能已被删除或地址不完整。</p>
    </main>

    <main v-else class="share-empty">
      <p>正在加载分享…</p>
    </main>
  </div>
</template>

<style scoped>
.share {
  display: flex;
  min-height: 100vh;
  flex-direction: column;
  background: var(--color-bg);
}

.share-topbar {
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 12px 18px;
  border-bottom: 1px solid var(--color-line);
  background: var(--color-panel);
}

.share-topbar strong {
  font-family: var(--font-display);
  font-size: 13px;
}

.badge {
  padding: 2px 7px;
  border-radius: 999px;
  background: var(--color-accent-soft);
  color: var(--color-accent);
  font-size: 9.5px;
}

.spacer {
  flex: 1;
}

.share-body {
  display: flex;
  flex: 1;
  min-height: 0;
}

.share-empty {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 6px;
  align-items: center;
  justify-content: center;
  padding: 40px;
  text-align: center;
}

.share-empty h1 {
  margin: 0;
  font-size: 20px;
}

.share-empty p {
  margin: 0;
  color: var(--color-ink-3);
  font-size: 12px;
}
</style>
