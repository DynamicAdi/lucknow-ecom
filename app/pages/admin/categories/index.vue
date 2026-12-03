<script setup>
// Wired to the real API: GET/POST/PUT/DELETE /api/category
const toast = useToast()
const page = ref(1)
const limit = 10

const { data, status, refresh, error } = await useFetch('/api/category', {
  query: { page, limit },
  default: () => ({ data: [], total: 0 })
})
const rows = computed(() => (Array.isArray(data.value?.data) ? data.value.data : []))
const search = ref('')
const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return q ? rows.value.filter((c) => `${c.name} ${c.description ?? ''}`.toLowerCase().includes(q)) : rows.value
})

const columns = [
  { key: 'name', label: 'Category', primary: true },
  { key: 'description', label: 'Description', hideOnMobile: true },
  { key: 'createdAt', label: 'Created' }
]

// --- create / edit modal ---
const modalOpen = ref(false)
const saving = ref(false)
const form = reactive({ id: null, name: '', description: '', image: '' })
const isEdit = computed(() => !!form.id)

function openModal(category = null) {
  Object.assign(form, { id: category?.id ?? null, name: category?.name ?? '', description: category?.description ?? '', image: category?.image ?? '' })
  modalOpen.value = true
}
async function submit() {
  if (!form.name.trim()) return toast.add({ title: 'Name is required', color: 'warning' })
  saving.value = true
  try {
    await $fetch('/api/category', {
      method: isEdit.value ? 'PUT' : 'POST',
      body: { id: form.id ?? undefined, name: form.name.trim(), description: form.description || undefined, image: form.image || undefined }
    })
    toast.add({ title: isEdit.value ? 'Category updated' : 'Category created', color: 'success' })
    modalOpen.value = false
    await refresh()
  } catch {
    toast.add({ title: 'Could not save the category', description: 'Is the name already in use?', color: 'error' })
  } finally {
    saving.value = false
  }
}

// --- delete ---
const toDelete = ref(null)
const confirmOpen = computed({ get: () => !!toDelete.value, set: (v) => { if (!v) toDelete.value = null } })
async function remove() {
  try {
    await $fetch('/api/category', { method: 'DELETE', query: { id: toDelete.value.id } })
    toast.add({ title: 'Category deleted', color: 'success' })
    toDelete.value = null
    await refresh()
  } catch {
    toast.add({ title: 'Could not delete the category', color: 'error' })
  }
}
const menu = (row) => [
  [{ label: 'Edit', icon: 'i-lucide-pencil', onSelect: () => openModal(row) }],
  [{ label: 'Delete', icon: 'i-lucide-trash-2', color: 'error', onSelect: () => (toDelete.value = row) }]
]
</script>

<template>
  <AdminPageWrapper title="Categories" description="Top-level groups that products belong to.">
    <template #actions>
      <UButton icon="i-lucide-plus" @click="openModal()">Add category</UButton>
    </template>

    <UAlert v-if="error" color="error" variant="subtle" icon="i-lucide-circle-alert" title="Couldn't load categories"
      description="Check that the database is running and DATABASE_URL is set.">
      <template #actions><UButton size="xs" color="error" variant="outline" @click="refresh()">Retry</UButton></template>
    </UAlert>

    <AdminDataTable v-model:page="page" :columns="columns" :rows="filtered" :loading="status === 'pending'" :page-size="limit"
      :total="data.total" empty-title="No categories yet" empty-description="Create your first category to start organising products." empty-icon="i-lucide-folders">
      <template #toolbar>
        <AdminDataFilterBar v-model="search" placeholder="Search this page" :dirty="!!search" @reset="search = ''" />
      </template>
      <template #cell-name="{ row }">
        <div class="flex items-center gap-3">
          <AdminDataThumb :src="row.image" :name="row.name" />
          <span class="font-medium text-highlighted">{{ row.name }}</span>
        </div>
      </template>
      <template #cell-description="{ value }"><span class="line-clamp-1 text-muted">{{ value || '—' }}</span></template>
      <template #cell-createdAt="{ value }">{{ formatDate(value) }}</template>
      <template #actions="{ row }"><AdminDataRowActions :items="menu(row)" /></template>
    </AdminDataTable>

    <UModal v-model:open="modalOpen" :title="isEdit ? 'Edit category' : 'Add category'" description="Categories group products on the storefront.">
      <template #body>
        <div class="space-y-4">
          <UFormField label="Name" required><UInput v-model="form.name" class="w-full" autofocus /></UFormField>
          <UFormField label="Description"><UTextarea v-model="form.description" :rows="3" class="w-full" /></UFormField>
          <UFormField label="Image URL"><UInput v-model="form.image" placeholder="https://…" class="w-full" /></UFormField>
        </div>
      </template>
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton color="neutral" variant="outline" @click="modalOpen = false">Cancel</UButton>
          <UButton :loading="saving" @click="submit">{{ isEdit ? 'Save changes' : 'Create' }}</UButton>
        </div>
      </template>
    </UModal>

    <AdminFeedbackConfirmModal v-model:open="confirmOpen" title="Delete this category?"
      :description="`“${toDelete?.name}” will be deleted. Products in it are kept.`" @confirm="remove" />
  </AdminPageWrapper>
</template>
