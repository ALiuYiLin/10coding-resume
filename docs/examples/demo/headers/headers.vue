<script setup lang="ts">
import {
  ClassicHead,
  HeaderBand,
  HeaderHero,
  type TemplateResume,
} from '@10coding-resume/template'

import { demoResume } from '../sample-resume'

const portrait =
  'data:image/svg+xml,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="84" height="104" viewBox="0 0 84 104"><rect width="84" height="104" fill="#DCE8E4"/><circle cx="42" cy="38" r="18" fill="#8FB3A7"/><path d="M12 104c2-25 16-38 30-38s28 13 30 38" fill="#5F8C7E"/></svg>',
  )

const resumeWithPhoto: TemplateResume = {
  ...demoResume,
  photo: portrait,
  photoAlt: '陈墨头像',
}
</script>

<template>
  <div class="header-demo">
    <div class="header-demo__item">
      <p class="header-demo__label">left</p>
      <ClassicHead :resume="demoResume" />
    </div>

    <div class="header-demo__item">
      <p class="header-demo__label">centered</p>
      <ClassicHead :resume="demoResume" align="center" />
    </div>

    <div class="header-demo__item">
      <p class="header-demo__label">photo</p>
      <ClassicHead :resume="resumeWithPhoto" photo-position="right" />
    </div>

    <div class="header-demo__item">
      <p class="header-demo__label">band</p>
      <div class="header-demo__band" :style="{ '--classic-accent': '#8A3B2E' }">
        <HeaderBand :resume="demoResume" />
      </div>
    </div>

    <div class="header-demo__item header-demo__item--wide">
      <p class="header-demo__label">hero</p>
      <HeaderHero :resume="resumeWithPhoto" />
    </div>
  </div>
</template>

<style scoped>
.header-demo {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px;
  padding: 20px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-alt);
}

.header-demo__item {
  min-width: 0;
  padding: 16px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: #fff;
}

.header-demo__item--wide {
  grid-column: 1 / -1;
}

.header-demo__label {
  margin: 0 0 12px;
  color: var(--vp-c-text-3);
  font-family: var(--vp-font-family-mono);
  font-size: 10px;
}

.header-demo__band {
  margin: -16px;
  overflow: hidden;
  border-radius: 8px;
}

@media (max-width: 760px) {
  .header-demo {
    grid-template-columns: 1fr;
  }

  .header-demo__item--wide {
    grid-column: auto;
  }
}
</style>
