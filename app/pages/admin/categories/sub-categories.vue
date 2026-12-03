<script setup>
// No subcategory table yet (see the Category.parentId field in prisma/schema.prisma), so rows live in the session store.
const products = useMockData('products')
const categories = useCategoryOptions()
const { items, open, form, isEdit, openCreate, openEdit, save, duplicate, askDelete, confirmOpen, toDelete, remove } = useMockCrud(
  'subCategories', () => ({ name: '', parent: null, description: '', status: 'ACTIVE' }), { label: 'Subcategory', required: ['name', 'parent'] }
)

const parent = ref('all')
const search = ref('')
const parentItems = computed(() => [{ label: 'All parents', value: 'all' }, ...categories.value.map((c) => ({ label: c, value: c }))])
const rows = computed(() => {
  const q = search.value.trim().toLowerCase()
  return items.value
    .filter((s) => (parent.value === 'all' || s.parent === parent.value) && (!q || s.name.toLowerCase().includes(q)))
    .map((s) => ({ ...s, products: products.value.filter((p) => p.subCategory === s.name).length }))
})
const statusItems = [{ label: 'Active', value: 'ACTIVE' }, { label: 'Draft', value: 'DRAFT' }, { label: 'Inactive', value: 'INACTIVE' }]
const columns = [
  { key: 'name', label: 'Subcategory', primary: true },
  { key: 'parent', label: 'Parent category' },
  { key: 'products', label: 'Products', align: 'right' },
  { key: 'status', label: 'Status' }
]
const menu = (row) => [
  [{ label: 'Edit', icon: 'i-lucide-pencil', onSelect: () => openEdit(row) }, { label: 'Duplicate', icon: 'i-lucide-copy', onSelect: () => duplicate(row) }],
  [{ label: 'Delete', icon: 'i-lucide-trash-2', color: 'error', onSelect: () => askDelete(row) }]
]
</script>

<template>
  <AdminPageWrapper title="Subcategories" description="Finer groups inside each category.">
    <template #actions><UButton icon="i-lucide-plus" @click="openCreate({ parent: parent === 'all' ? null : parent })">Add subcategory</UButton></template>

    <AdminDataTable :columns="columns" :rows="rows" :client-page-size="8" empty-title="No subcategories" empty-description="Add one to organise a category further." empty-icon="i-lucide-folder-tree">
      <template #toolbar>
        <AdminDataFilterBar v-model="search" placeholder="Search subcategories" :dirty="!!search || parent !== 'all'" @reset="search = ''; parent = 'all'">
          <template #filters><USelect v-model="parent" :items="parentItems" class="w-48" /></template>
        </AdminDataFilterBar>
      </template>
      <template #cell-name="{ value }"><span class="font-medium text-highlighted">{{ value }}</span></template>
      <template #cell-status="{ value }"><AdminDataStatusBadge :status="value" /></template>
      <template #actions="{ row }"><AdminDataRowActions :items="menu(row)" /></template>
    </AdminDataTable>

    <AdminFormModal v-model:open="open" :title="isEdit ? 'Edit subcategory' : 'Add subcategory'" description="A subcategory belongs to one parent category." :submit-label="isEdit ? 'Save changes' : 'Add subcategory'" @submit="save">
      <UFormField label="Name" required><UInput v-model="form.name" placeholder="e.g. Short Kurtis" class="w-full" autofocus /></UFormField>
      <UFormField label="Parent category" required><USelect v-model="form.parent" :items="categories" placeholder="Choose a category" class="w-full" /></UFormField>
      <UFormField label="Description"><UTextarea v-model="form.description" :rows="2" class="w-full" /></UFormField>
      <UFormField label="Status"><USelect v-model="form.status" :items="statusItems" class="w-full" /></UFormField>
    </AdminFormModal>
    <AdminFeedbackConfirmModal v-model:open="confirmOpen" title="Delete this subcategory?" :description="`“${toDelete?.name}” will be removed. Products keep their parent category.`" @confirm="remove" />
  </AdminPageWrapper>
</template>
