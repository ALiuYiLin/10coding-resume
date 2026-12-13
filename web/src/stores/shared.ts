import { computed, ref } from 'vue'
import { defineStore } from 'pinia'

import type { EditorResume } from '@/data/mock'

import type { DesignSettings } from '@10coding-resume/editor'

export type SharedStatus = 'loading' | 'ok' | 'expired' | 'invalid'

interface SharedPayload {
  resume: EditorResume
  design?: DesignSettings
  layout?: { order: string[]; hidden: string[] }
  expiresAt?: number
}

interface SharedSnapshot {
  resume: EditorResume
  design?: DesignSettings
  sectionOrder: string[]
  hiddenSections: string[]
}

export const useSharedResumeStore = defineStore('shared-resume', () => {
  const status = ref<SharedStatus>('loading')
  const snapshot = ref<SharedSnapshot | null>(null)

  const resume = computed(() => snapshot.value?.resume)

  function load(token: string): void {
    status.value = 'loading'
    snapshot.value = null
    const raw = globalThis.localStorage?.getItem(`resume:share:${token}`)
    if (!raw) {
      status.value = 'invalid'
      return
    }

    try {
      const payload = JSON.parse(raw) as SharedPayload
      if (!payload.resume) {
        status.value = 'invalid'
        return
      }
      if (!payload.expiresAt || payload.expiresAt < Date.now()) {
        status.value = 'expired'
        return
      }
      snapshot.value = {
        resume: payload.resume,
        design: payload.design,
        sectionOrder: payload.layout?.order ?? [],
        hiddenSections: payload.layout?.hidden ?? [],
      }
      status.value = 'ok'
    } catch {
      status.value = 'invalid'
    }
  }

  function reset(): void {
    status.value = 'loading'
    snapshot.value = null
  }

  return { status, snapshot, resume, load, reset }
})
