<script setup>
/**
 * AdminFormActions — the Save / Cancel row. Drop it into <AdminPageWrapper>'s #footer slot for a sticky bar.
 * Emits: save · cancel · draft (shown when `draftLabel` is set).   Slot: left (extra content, e.g. a Delete button)
 */
defineProps({
  dirty: { type: Boolean, default: true },
  loading: { type: Boolean, default: false },
  saveLabel: { type: String, default: 'Save changes' },
  cancelLabel: { type: String, default: 'Cancel' },
  draftLabel: { type: String, default: '' }
})
defineEmits(['save', 'cancel', 'draft'])
</script>

<template>
  <div class="flex flex-wrap items-center justify-between gap-3">
    <div class="flex items-center gap-3 text-sm text-muted">
      <slot name="left">
        <span v-if="dirty" class="inline-flex items-center gap-1.5"><span class="size-2 rounded-full bg-warning" /> Unsaved changes</span>
      </slot>
    </div>
    <div class="flex gap-2">
      <UButton color="neutral" variant="ghost" :disabled="loading" @click="$emit('cancel')">{{ cancelLabel }}</UButton>
      <UButton v-if="draftLabel" color="neutral" variant="outline" :loading="loading" @click="$emit('draft')">{{ draftLabel }}</UButton>
      <UButton :loading="loading" :disabled="!dirty" @click="$emit('save')">{{ saveLabel }}</UButton>
    </div>
  </div>
</template>
