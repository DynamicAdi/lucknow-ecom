<script setup>
/**
 * AdminFeedbackConfirmModal — "Are you sure?" dialog.
 * <AdminFeedbackConfirmModal v-model:open="show" title="Delete category?" @confirm="remove" />
 */
defineProps({
  title: { type: String, default: 'Are you sure?' },
  description: { type: String, default: 'This action cannot be undone.' },
  confirmLabel: { type: String, default: 'Delete' },
  color: { type: String, default: 'error' },
  loading: { type: Boolean, default: false }
})
const open = defineModel('open', { type: Boolean, default: false })
defineEmits(['confirm'])
</script>

<template>
  <UModal v-model:open="open" :title="title" :description="description">
    <template #footer>
      <div class="flex w-full justify-end gap-2">
        <UButton color="neutral" variant="outline" @click="open = false">Cancel</UButton>
        <UButton :color="color" :loading="loading" @click="$emit('confirm')">{{ confirmLabel }}</UButton>
      </div>
    </template>
  </UModal>
</template>
