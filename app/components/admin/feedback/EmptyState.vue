<script setup>
/** AdminFeedbackEmptyState — centred message for "no data". Slot: default (buttons) */
defineProps({
  title: { type: String, default: 'Nothing here yet' },
  description: { type: String, default: '' },
  icon: { type: String, default: 'i-lucide-inbox' }
})
</script>

<template>
  <div class="flex flex-col items-center justify-center px-6 py-14 text-center">
    <span class="flex size-12 items-center justify-center rounded-full bg-elevated text-muted">
      <UIcon :name="icon" class="size-6" />
    </span>
    <h3 class="mt-4 text-sm font-semibold text-highlighted">{{ title }}</h3>
    <p v-if="description" class="mt-1 max-w-sm text-sm text-muted">{{ description }}</p>
    <div v-if="$slots.default" class="mt-4 flex flex-wrap justify-center gap-2"><slot /></div>
  </div>
</template>
