<script setup>
// TODO: maps to the Customization / customisationOptions models — fetch them when the API exists
const { items, open, form, isEdit, openCreate, openEdit, save, duplicate, askDelete, confirmOpen, toDelete, remove } = useMockCrud(
  'attributes', () => ({ name: '', type: 'SIZE', input: 'Select', values: [], usedBy: 0 }), { label: 'Attribute', required: ['name'] }
)
const typeItems = [{ label: 'Size', value: 'SIZE' }, { label: 'Colour', value: 'COLOR' }, { label: 'Material', value: 'MATERIAL' }, { label: 'Design', value: 'DESIGN' }]
const inputItems = ['Select', 'Multi select', 'Input']
const columns = [
  { key: 'name', label: 'Attribute', primary: true },
  { key: 'type', label: 'Type' },
  { key: 'input', label: 'Input' },
  { key: 'values', label: 'Values', hideOnMobile: true },
  { key: 'usedBy', label: 'Used by', align: 'right' }
]
const menu = (row) => [
  [{ label: 'Edit', icon: 'i-lucide-pencil', onSelect: () => openEdit(row) }, { label: 'Duplicate', icon: 'i-lucide-copy', onSelect: () => duplicate(row) }],
  [{ label: 'Delete', icon: 'i-lucide-trash-2', color: 'error', onSelect: () => askDelete(row) }]
]
</script>

<template>
  <AdminPageWrapper title="Attributes" description="Sizes, colours, materials and other options products can have.">
    <template #actions><UButton icon="i-lucide-plus" @click="openCreate()">Add attribute</UButton></template>

    <AdminDataTable :columns="columns" :rows="items" empty-title="No attributes yet" empty-icon="i-lucide-sliders-horizontal">
      <template #cell-name="{ value }"><span class="font-medium text-highlighted">{{ value }}</span></template>
      <template #cell-type="{ value }"><UBadge color="neutral" variant="subtle">{{ humanize(value) }}</UBadge></template>
      <template #cell-values="{ row }">
        <div v-if="row.values.length" class="flex max-w-md flex-wrap gap-1">
          <UBadge v-for="v in row.values.slice(0, 6)" :key="v" color="neutral" variant="outline" size="sm">{{ v }}</UBadge>
          <span v-if="row.values.length > 6" class="text-xs text-muted">+{{ row.values.length - 6 }}</span>
        </div>
        <span v-else class="text-muted">Customer types it in</span>
      </template>
      <template #cell-usedBy="{ value }">{{ value }} products</template>
      <template #actions="{ row }"><AdminDataRowActions :items="menu(row)" /></template>
    </AdminDataTable>

    <AdminFormModal v-model:open="open" :title="isEdit ? 'Edit attribute' : 'Add attribute'" :submit-label="isEdit ? 'Save changes' : 'Add attribute'" @submit="save">
      <UFormField label="Name" required><UInput v-model="form.name" placeholder="e.g. Material" class="w-full" autofocus /></UFormField>
      <div class="grid gap-4 sm:grid-cols-2">
        <UFormField label="Type"><USelect v-model="form.type" :items="typeItems" class="w-full" /></UFormField>
        <UFormField label="Input style"><USelect v-model="form.input" :items="inputItems" class="w-full" /></UFormField>
      </div>
      <UFormField v-if="form.input !== 'Input'" label="Values" help="Press Enter after each value."><UInputTags v-model="form.values" placeholder="Cotton, Mulmul…" class="w-full" /></UFormField>
    </AdminFormModal>
    <AdminFeedbackConfirmModal v-model:open="confirmOpen" title="Delete this attribute?" :description="`“${toDelete?.name}” will be removed from the list.`" @confirm="remove" />
  </AdminPageWrapper>
</template>
