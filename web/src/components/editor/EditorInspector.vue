<script setup lang="ts">
import { computed } from 'vue'

import InspectorAwardForm from './InspectorAwardForm.vue'
import InspectorBasicForm from './InspectorBasicForm.vue'
import InspectorEducationForm from './InspectorEducationForm.vue'
import InspectorExperienceForm from './InspectorExperienceForm.vue'
import InspectorProjectForm from './InspectorProjectForm.vue'
import { useResumeStore } from '@/stores'

const props = defineProps<{
  activeBlock: string
}>()

const store = useResumeStore()

const basicBlocks = ['基本信息', '求职意向', '技能标签', '语言与证书']

const isBasic = computed(() => basicBlocks.includes(props.activeBlock))

const basicMode = computed(() => {
  if (props.activeBlock === '求职意向') return 'objective'
  if (props.activeBlock === '技能标签') return 'skills'
  if (props.activeBlock === '语言与证书') return 'languages'
  return 'basic'
})

const subtitle = computed(() => {
  switch (props.activeBlock) {
    case '工作经历':
      return `${store.resume.experiences.length} 条经历`
    case '项目经历':
      return `${store.resume.projects.length} 个项目`
    case '教育经历':
      return `${store.resume.education.length} 段教育`
    case '荣誉与奖项':
      return `${store.resume.awards.length} 个奖项`
    default:
      return '点击左侧区块切换'
  }
})
</script>

<template>
  <aside class="right-panel">
    <div class="panel-head">
      <div>
        <h3>{{ props.activeBlock }}</h3>
        <span class="mono">{{ subtitle }}</span>
      </div>
    </div>

    <InspectorBasicForm v-if="isBasic" :mode="basicMode" />
    <InspectorExperienceForm v-else-if="props.activeBlock === '工作经历'" />
    <InspectorProjectForm v-else-if="props.activeBlock === '项目经历'" />
    <InspectorEducationForm v-else-if="props.activeBlock === '教育经历'" />
    <InspectorAwardForm v-else />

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

.panel-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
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
