<script setup>
// TODO: persist order + visibility via the storefront API
const toast = useToast()
const { items, open, form, isEdit, openCreate, openEdit, save, askDelete, confirmOpen, toDelete, remove, patch } = useMockCrud(
  'sections', () => ({ title: '', type: 'Product row', visible: true }), { label: 'Section', required: ['title'], prepend: false }
)
const types = ['Banners', 'Categories', 'Product row', 'Feature block', 'Testimonials', 'Social', 'Rich text']
function move(i, step) {
  const t = i + step
  if (t < 0 || t >= items.value.length) return
  const list = [...items.value]
  ;[list[i], list[t]] = [list[t], list[i]]
  items.value = list
}
</script>

<template>
  <AdminPageWrapper title="Homepage sections" description="Choose which blocks appear on the homepage and in what order." width="wide">
    <template #actions>
      <UButton color="neutral" variant="outline" icon="i-lucide-plus" @click="openCreate()">Add section</UButton>
      <UButton icon="i-lucide-save" @click="toast.add({ title: 'Layout saved', color: 'success' })">Save layout</UButton>
    </template>
    <AdminPageSection flush>
      <ul v-if="items.length" class="divide-y divide-default">
        <li v-for="(s, i) in items" :key="s.id" class="flex items-center gap-3 px-4 py-3 sm:px-5">
          <span class="w-5 text-sm text-muted">{{ i + 1 }}</span>
          <div class="min-w-0 flex-1">
            <p :class="['truncate text-sm font-medium', s.visible ? 'text-highlighted' : 'text-muted']">{{ s.title }}</p>
            <p class="text-xs text-muted">{{ s.type }}</p>
          </div>
          <USwitch :model-value="s.visible" :aria-label="`Show ${s.title}`" @update:model-value="patch(s.id, { visible: $event })" />
          <div class="flex">
            <UButton icon="i-lucide-arrow-up" color="neutral" variant="ghost" size="sm" :disabled="i === 0" aria-label="Move up" @click="move(i, -1)" />
            <UButton icon="i-lucide-arrow-down" color="neutral" variant="ghost" size="sm" :disabled="i === items.length - 1" aria-label="Move down" @click="move(i, 1)" />
            <UButton icon="i-lucide-pencil" color="neutral" variant="ghost" size="sm" :aria-label="`Edit ${s.title}`" @click="openEdit(s)" />
            <UButton icon="i-lucide-trash-2" color="error" variant="ghost" size="sm" :aria-label="`Delete ${s.title}`" @click="askDelete(s)" />
          </div>
        </li>
      </ul>
      <AdminFeedbackEmptyState v-else title="No sections" icon="i-lucide-panels-top-left"><UButton @click="openCreate()">Add section</UButton></AdminFeedbackEmptyState>
    </AdminPageSection>

    <AdminFormModal v-model:open="open" :title="isEdit ? 'Edit section' : 'Add section'" :submit-label="isEdit ? 'Save changes' : 'Add section'" @submit="save">
      <UFormField label="Section title" required><UInput v-model="form.title" placeholder="New arrivals" class="w-full" autofocus /></UFormField>
      <UFormField label="Block type"><USelect v-model="form.type" :items="types" class="w-full" /></UFormField>
      <AdminFormToggleRow v-model="form.visible" label="Visible on the homepage" />
    </AdminFormModal>
    <AdminFeedbackConfirmModal v-model:open="confirmOpen" title="Delete this section?" :description="`“${toDelete?.title}” will be removed from the homepage.`" @confirm="remove" />
  </AdminPageWrapper>
</template>
