<script setup lang="ts">
import { computed } from 'vue'

import { sectionCount, sectionLabel } from '@/lib/resume-pagination'
import { useResumeStore } from '@/stores'

import InspectorAwardForm from './InspectorAwardForm.vue'
import InspectorBasicForm from './InspectorBasicForm.vue'
import InspectorCustomForm from './InspectorCustomForm.vue'
import InspectorEducationForm from './InspectorEducationForm.vue'
import InspectorExperienceForm from './InspectorExperienceForm.vue'
import InspectorProjectForm from './InspectorProjectForm.vue'

const props = defineProps<{
  activeBlock: string
}>()

const store = useResumeStore()

const label = computed(() => sectionLabel(store.resume, props.activeBlock))
const count = computed(() => sectionCount(store.resume, props.activeBlock))
const isCustom = computed(() => props.activeBlock.startsWith('custom:'))

const basicMode = computed(() => {
  if (props.activeBlock === 'objective') return 'objective'
  if (props.activeBlock === 'skills') return 'skills'
  if (props.activeBlock === 'languages') return 'languages'
  return 'basic'
})

const isBasic = computed(() =>
  ['basic', 'objective', 'skills', 'languages'].includes(props.activeBlock),
)
</script>

<template>
  <aside class="right-panel">
    <div class="panel-head">
      <div>
        <h3>{{ label }}</h3>
        <span class="mono">
          {{ count !== undefined ? `${count} 条内容` : '点击左侧区块切换' }}
        </span>
      </div>
    </div>

    <InspectorCustomForm
      v-if="isCustom"
      :section-id="props.activeBlock.slice('custom:'.length)"
    />
    <InspectorBasicForm v-else-if="isBasic" :mode="basicMode" />
    <InspectorExperienceForm v-else-if="props.activeBlock === 'experience'" />
    <InspectorProjectForm v-else-if="props.activeBlock === 'projects'" />
    <InspectorEducationForm v-else-if="props.activeBlock === 'education'" />
    <InspectorAwardForm v-else-if="props.activeBlock === 'awards'" />

    <div class="sidebar-spacer" />

    <footer class="right-foot">
      <span class="mono">⌘S 已保存</span>
    </footer>
  </aside>
</template>

<style scoped>
.right-panel {
  display: flex;
  width: 340px;
  flex: none;
  flex-direction: column;
  gap: 12px;
  overflow-y: auto;
  padding: 16px;
  border-left: 1px solid var(--color-line);
  background: var(--color-panel);
}

.panel-head h3 {
  margin: 0;
  font-size: 13px;
  font-weight: 600;
}

.panel-head .mono {
  font-size: 8.5px;
}

.sidebar-spacer {
  flex: 1;
}

.right-foot {
  display: flex;
  justify-content: flex-end;
}

.right-foot .mono {
  font-size: 9px;
}

@media (max-width: 900px) {
  .right-panel {
    display: none;
  }
}
</style>
