<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    checked?: boolean
    ariaLabel?: string
  }>(),
  { checked: false },
)

const emit = defineEmits<{
  'update:checked': [checked: boolean]
}>()
</script>

<template>
  <button
    type="button"
    role="checkbox"
    :aria-checked="props.checked"
    :aria-label="props.ariaLabel"
    class="grid size-[15px] shrink-0 place-items-center rounded-[4px] border font-sans text-[10px] leading-none outline-none focus-visible:ring-2 focus-visible:ring-ring/40"
    :class="
      props.checked
        ? 'border-brand bg-brand text-primary-foreground'
        : 'border-border bg-card text-transparent'
    "
    @click="emit('update:checked', !props.checked)"
  >
    ✓
  </button>
</template>
