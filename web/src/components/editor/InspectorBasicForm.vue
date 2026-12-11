<script setup lang="ts">
import { computed } from 'vue'

import { Field, Input, Textarea } from '@10coding-resume/components'

import { useResumeStore } from '@/stores'

type Mode = 'basic' | 'objective' | 'skills' | 'languages'

const props = defineProps<{
  mode: Mode
}>()

const store = useResumeStore()
const resume = computed(() => store.resume)

function errorFor(field: string): string | undefined {
  return store.issues.find((issue) => issue.blockKey === 'basic' && issue.fieldKey === field)
    ?.message
}
</script>

<template>
  <div class="form">
    <template v-if="props.mode === 'basic'">
      <Field label="姓名" for="basic-name">
        <Input id="basic-name" v-model="resume.name" />
        <p v-if="errorFor('name')" class="field-error">{{ errorFor('name') }}</p>
      </Field>
      <Field label="职位方向" for="basic-headline">
        <Input id="basic-headline" v-model="resume.headline" />
      </Field>
      <Field label="联系方式" for="basic-contact">
        <Input id="basic-contact" v-model="resume.contact" />
        <p v-if="errorFor('contact')" class="field-error">{{ errorFor('contact') }}</p>
      </Field>
      <Field label="个人简介" for="basic-summary">
        <Textarea id="basic-summary" v-model="resume.summary" />
        <p v-if="errorFor('summary')" class="field-error">{{ errorFor('summary') }}</p>
      </Field>
    </template>

    <template v-else-if="props.mode === 'objective'">
      <Field label="目标岗位" for="objective-role">
        <Input id="objective-role" v-model="resume.targetRole" />
      </Field>
      <Field label="目标公司" for="objective-companies">
        <Input id="objective-companies" v-model="resume.targetCompanies" />
      </Field>
    </template>

    <template v-else-if="props.mode === 'skills'">
      <Field label="技能标签 · 用 · 分隔" for="resume-skills">
        <Textarea id="resume-skills" v-model="resume.skills" />
      </Field>
    </template>

    <template v-else>
      <Field label="语言与证书 · 用 · 分隔" for="resume-languages">
        <Textarea id="resume-languages" v-model="resume.languages" />
      </Field>
    </template>
  </div>
</template>

<style scoped>
.form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.field-error {
  margin: 4px 0 0;
  color: var(--color-danger);
  font-size: 10px;
}
</style>
