<script setup lang="ts">
import { ExperienceSection } from '@10coding-resume/template'

import { demoResume } from '../sample-resume'
</script>

<template>
  <div class="experience-demo">
    <div class="experience-demo__column">
      <p class="experience-demo__label">standard</p>
      <ExperienceSection
        :experiences="demoResume.experiences"
        :variant="'normal'"
        :section-number="1"
      />
    </div>
    <div class="experience-demo__column">
      <p class="experience-demo__label">timeline</p>
      <ExperienceSection
        :experiences="demoResume.experiences"
        :variant="'number'"
        :section-number="1"
        presentation="timeline"
      />
    </div>
  </div>
</template>

<style scoped>
.experience-demo {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  padding: 20px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-alt);
}

.experience-demo__column {
  min-width: 0;
}

.experience-demo__label {
  margin: 0 0 8px;
  color: var(--vp-c-text-3);
  font-family: var(--vp-font-family-mono);
  font-size: 10px;
}

@media (max-width: 760px) {
  .experience-demo {
    grid-template-columns: 1fr;
  }
}
</style>
