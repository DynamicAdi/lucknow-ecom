<script setup>
/** AdminFormToggleRow — label + description with a switch on the right. v-model is a boolean. */
defineProps({ label: { type: String, required: true }, description: { type: String, default: '' } })
const model = defineModel({ type: Boolean, default: false })
</script>

<template>
  <div class="flex items-start justify-between gap-4">
    <div class="min-w-0">
      <p class="text-sm font-medium text-highlighted">{{ label }}</p>
      <p v-if="description" class="text-sm text-muted">{{ description }}</p>
    </div>
    <USwitch v-model="model" class="shrink-0" :aria-label="label" />
  </div>
</template>
