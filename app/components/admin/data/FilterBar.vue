<script setup>
/**
 * AdminDataFilterBar — search box + any filter controls.
 * v-model is the search text. Put <USelect>s etc. in the #filters slot and buttons in #actions.
 * Emits `reset` when the Reset button is clicked (shown when `dirty` is true).
 */
defineProps({
  placeholder: { type: String, default: 'Search…' },
  dirty: { type: Boolean, default: false }
})
const search = defineModel({ type: String, default: '' })
defineEmits(['reset'])
</script>

<template>
  <div class="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
    <UInput v-model="search" icon="i-lucide-search" :placeholder="placeholder" class="w-full sm:w-72" />
    <div v-if="$slots.filters" class="flex flex-wrap items-center gap-2"><slot name="filters" /></div>
    <UButton v-if="dirty" color="neutral" variant="ghost" size="sm" icon="i-lucide-x" @click="$emit('reset')">Reset</UButton>
    <div v-if="$slots.actions" class="flex flex-wrap items-center gap-2 sm:ml-auto"><slot name="actions" /></div>
  </div>
</template>
