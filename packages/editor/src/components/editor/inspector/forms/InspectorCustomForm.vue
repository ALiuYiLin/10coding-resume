<script setup lang="ts">
import { computed } from 'vue'

import { Field, Input, Textarea } from '@10coding-resume/components'

import { useResumeStore } from '../../../../stores'

const props = defineProps<{
  sectionId: string
}>()

const store = useResumeStore()
const section = computed(() =>
  store.resume.customSections.find((item) => item.id === props.sectionId),
)
</script>

<template>
  <div v-if="section" class="form">
    <Field label="区块标题" for="custom-title">
      <Input id="custom-title" v-model="section.title" />
    </Field>
    <Field label="区块内容 · 每行一条" for="custom-content">
      <Textarea id="custom-content" v-model="section.content" />
    </Field>
  </div>

  <p v-else class="empty">这个区块已被删除。</p>
</template>

<style scoped>
.form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.empty {
  margin: 0;
  color: var(--color-ink-3);
  font-size: 11.5px;
}
</style>
