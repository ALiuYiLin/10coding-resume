<script setup lang="ts">
import { computed } from 'vue'

import { X } from '@lucide/vue'
import { Button } from '@10coding-resume/components'

import AtsPanel from '@/components/editor/assistant/AtsPanel.vue'
import EditorBlockPanel from '@/components/editor/structure/EditorBlockPanel.vue'
import EditorInspector from '@/components/editor/inspector/EditorInspector.vue'
import { useEditorUiStore } from '@/stores/editor-ui'

const ui = useEditorUiStore()

const rightPanel = computed(() => (ui.view === 'suggest' ? AtsPanel : EditorInspector))
</script>

<template>
  <div v-if="ui.showLeft && (ui.compactLeft || ui.compactRight)" class="panel-toggles">
    <Button v-if="ui.compactLeft" variant="secondary" size="xs" @click="ui.openLeft()">
      区块
    </Button>
    <Button v-if="ui.compactRight" variant="secondary" size="xs" @click="ui.openRight()">
      属性
    </Button>
  </div>

  <div
    v-if="ui.showLeft && ui.compactLeft && ui.leftOpen"
    class="drawer-backdrop drawer-backdrop--left"
    @click.self="ui.closeDrawers()"
  >
    <div class="drawer drawer--left">
      <Button
        variant="ghost"
        size="icon-xs"
        class="absolute top-2 right-2.5 z-10"
        aria-label="关闭区块面板"
        @click="ui.closeDrawers()"
      >
        <X />
      </Button>
      <EditorBlockPanel />
    </div>
  </div>

  <div
    v-if="ui.showRight && ui.compactRight && ui.rightOpen"
    class="drawer-backdrop drawer-backdrop--bottom"
    @click.self="ui.closeDrawers()"
  >
    <div class="drawer drawer--bottom">
      <Button
        variant="ghost"
        size="icon-xs"
        class="absolute top-2 right-2.5 z-10"
        aria-label="关闭属性面板"
        @click="ui.closeDrawers()"
      >
        <X />
      </Button>
      <component :is="rightPanel" />
    </div>
  </div>
</template>

<style scoped>
.panel-toggles {
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 40;
  display: flex;
  gap: 8px;
}

.drawer-backdrop {
  position: fixed;
  inset: 0;
  z-index: 55;
  display: flex;
  background: rgb(20 23 26 / 30%);
}

.drawer-backdrop--left {
  justify-content: flex-start;
}

.drawer-backdrop--bottom {
  align-items: flex-end;
}

.drawer {
  position: relative;
  background: var(--color-panel);
}

.drawer--left {
  height: 100%;
}

.drawer--left :deep(.left-panel) {
  height: 100%;
}

.drawer--bottom {
  width: 100%;
  max-height: 62vh;
  overflow: hidden;
  border-radius: 14px 14px 0 0;
}

.drawer--bottom :deep(.right-panel) {
  width: 100%;
  max-height: 62vh;
  border-left: 0;
  border-top: 1px solid var(--color-line);
}
</style>
