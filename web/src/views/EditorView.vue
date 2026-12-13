<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { EditorApp, type EditorViewMode } from '@10coding-resume/editor'

import { useEditorLeaveGuard } from '@/composables/useEditorLeaveGuard'

const route = useRoute()
const router = useRouter()

const resumeId = computed(() => String(route.params.resumeId ?? 'resume-chen'))
const initialView = computed<EditorViewMode>(() => (route.query.preview === '1' ? 'preview' : 'edit'))

useEditorLeaveGuard()
</script>

<template>
  <EditorApp
    :resume-id="resumeId"
    :initial-view="initialView"
    @back="router.push('/')"
    @templates="router.push('/templates')"
  />
</template>
