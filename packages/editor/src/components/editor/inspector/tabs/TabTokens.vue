<script setup lang="ts">
import type { TemplateToken } from '@10coding-resume/renderer'
import { useResumeStore } from '../../../../stores'

const store = useResumeStore()

function tokenValue(key: TemplateToken): string {
  return store.design.tokens?.[key] ?? ''
}

function setToken(key: TemplateToken, value: string): void {
  store.setTokens({ [key]: value })
}
</script>

<template>
  <section class="inspector-group">
    <div class="group-label">全局令牌 · TOKENS</div>
    <label class="field-row">
      <span>section 间距</span>
      <input :value="tokenValue('sectionPaddingTop')" placeholder="8px" @input="setToken('sectionPaddingTop', ($event.target as HTMLInputElement).value)" />
    </label>
    <label class="field-row">
      <span>标题字号</span>
      <input :value="tokenValue('sectionTitleSize')" placeholder="9.2px" @input="setToken('sectionTitleSize', ($event.target as HTMLInputElement).value)" />
    </label>
    <label class="field-row">
      <span>条目间距</span>
      <input :value="tokenValue('entryGap')" placeholder="2.4px" @input="setToken('entryGap', ($event.target as HTMLInputElement).value)" />
    </label>
    <label class="field-row">
      <span>要点行高</span>
      <input :value="tokenValue('bulletLineHeight')" placeholder="1.76" @input="setToken('bulletLineHeight', ($event.target as HTMLInputElement).value)" />
    </label>
    <p class="group-hint">按区块的令牌覆盖在 Section 标签中编辑。</p>
  </section>
</template>
