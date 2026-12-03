<script setup>
/**
 * AdminFormModal — standard create/edit dialog. Put the fields in the default slot.
 *
 * <AdminFormModal v-model:open="crud.open.value" :title="crud.isEdit.value ? 'Edit brand' : 'Add brand'" @submit="crud.save">
 *   <UFormField label="Name"><UInput v-model="crud.form.name" /></UFormField>
 * </AdminFormModal>
 *
 * Props: title · description · submitLabel · loading · size ('md' | 'lg' | 'xl') · hideFooter
 * Emits: submit (Enter in any input, or the submit button)
 */
const props = defineProps({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  submitLabel: { type: String, default: 'Save' },
  loading: { type: Boolean, default: false },
  size: { type: String, default: 'md' },
  hideFooter: { type: Boolean, default: false }
})
const open = defineModel('open', { type: Boolean, default: false })
defineEmits(['submit'])
const width = computed(() => ({ md: 'sm:max-w-lg', lg: 'sm:max-w-2xl', xl: 'sm:max-w-4xl' })[props.size])
</script>

<template>
  <UModal v-model:open="open" :title="title" :description="description || undefined" :ui="{ content: width }">
    <template #body>
      <form id="admin-modal-form" class="space-y-4" @submit.prevent="$emit('submit')">
        <slot />
        <button type="submit" class="hidden" tabindex="-1" aria-hidden="true" />
      </form>
    </template>
    <template v-if="!hideFooter" #footer>
      <div class="flex w-full justify-end gap-2">
        <slot name="footer-left" />
        <UButton color="neutral" variant="outline" @click="open = false">Cancel</UButton>
        <UButton :loading="loading" @click="$emit('submit')">{{ submitLabel }}</UButton>
      </div>
    </template>
  </UModal>
</template>
