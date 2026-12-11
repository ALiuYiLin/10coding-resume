<script setup lang="ts">
import { ChevronDown, SlidersHorizontal } from '@lucide/vue'
import { Button, Chip } from '@10coding-resume/components'
import { useRouter } from 'vue-router'

import SearchField from '@/components/SearchField.vue'
import CurrentTemplateCard from '@/components/templates/CurrentTemplateCard.vue'
import TemplateGridCard from '@/components/templates/TemplateGridCard.vue'
import { useResumesStore, useTemplatesStore } from '@/stores'

const store = useTemplatesStore()
const resumes = useResumesStore()
const router = useRouter()

function goEditor(): void {
  void router.push(`/editor/${resumes.featuredResume?.id ?? 'resume-chen'}`)
}
</script>

<template>
  <div class="page">
    <header class="page-head">
      <div>
        <h1 class="page-title">模板库</h1>
        <p class="page-sub">{{ store.total }} 套模板，全部通过 ATS 结构校验 · 可随时切换，内容不会丢失</p>
      </div>

      <div class="page-actions">
        <SearchField
          :model-value="store.query"
          placeholder="搜索模板或风格"
          @update:model-value="store.setQuery"
        />
      </div>
    </header>

    <div class="filters">
      <Chip
        v-for="item in store.categories"
        :key="item"
        type="button"
        :variant="store.category === item ? 'selected' : 'default'"
        @click="store.setCategory(item)"
      >
        {{ item }}
      </Chip>
    </div>

    <CurrentTemplateCard
      :template="store.selected"
      :is-current="store.isCurrent"
      @edit="goEditor"
    />

    <section class="more">
      <div class="section-head">
        <div class="section-title-group">
          <h2 class="section-title">更多模板</h2>
          <span class="count">{{ store.filteredTemplates.length }}</span>
        </div>
        <div class="sort">
          <span>{{ store.sort === 'uses' ? '按使用量' : '按名称' }}</span>
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label="切换排序"
            :aria-pressed="store.sort === 'name'"
            @click="store.toggleSort()"
          >
            <SlidersHorizontal />
          </Button>
          <ChevronDown :size="12" class="sort-icon" />
        </div>
      </div>

      <div class="template-grid">
        <TemplateGridCard
          v-for="template in store.filteredTemplates"
          :key="template.id"
          :template="template"
          :selected="store.selectedId === template.id"
          @select="store.select(template.id)"
        />
      </div>

      <p v-if="store.filteredTemplates.length === 0" class="empty">没有匹配的模板。</p>
    </section>
  </div>
</template>

<style scoped>
.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-items: center;
}

.sort {
  display: flex;
  gap: 5px;
  align-items: center;
  color: var(--color-ink-2);
  font-size: 11px;
}

.sort-icon {
  color: var(--color-ink-3);
}

.template-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.empty {
  margin: 16px 0 0;
  color: var(--color-ink-3);
  font-size: 12px;
}

@media (max-width: 1180px) {
  .template-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 680px) {
  .template-grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
