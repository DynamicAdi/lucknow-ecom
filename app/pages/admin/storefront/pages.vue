<script setup>
// TODO: replace with useFetch('/api/storefront/pages')
const { items, open, form, isEdit, openCreate, openEdit, save, duplicate, askDelete, confirmOpen, toDelete, remove, patch } = useMockCrud(
  'contentPages', () => ({ title: '', slug: '', body: '', status: 'DRAFT', updatedAt: new Date().toISOString() }), { label: 'Page', required: ['title', 'slug'] }
)
const statusItems = [{ label: 'Draft', value: 'DRAFT' }, { label: 'Published', value: 'PUBLISHED' }]
const columns = [
  { key: 'title', label: 'Page', primary: true },
  { key: 'slug', label: 'Link', hideOnMobile: true },
  { key: 'updatedAt', label: 'Updated', hideOnMobile: true },
  { key: 'status', label: 'Status' }
]
watch(() => form.title, (t, old) => { const s = (x) => `/${(x ?? '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`; if (!form.slug || form.slug === s(old)) form.slug = t ? s(t) : '' })
const menu = (p) => [
  [{ label: 'Edit', icon: 'i-lucide-pencil', onSelect: () => openEdit(p) }, { label: 'Duplicate', icon: 'i-lucide-copy', onSelect: () => duplicate(p) },
   { label: p.status === 'PUBLISHED' ? 'Unpublish' : 'Publish', icon: 'i-lucide-globe', onSelect: () => patch(p.id, { status: p.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED' }) }],
  [{ label: 'Delete', icon: 'i-lucide-trash-2', color: 'error', onSelect: () => askDelete(p) }]
]
</script>

<template>
  <AdminPageWrapper title="Content pages" description="About, policies, guides — the static pages of your store.">
    <template #actions><UButton icon="i-lucide-plus" @click="openCreate()">New page</UButton></template>
    <AdminDataTable :columns="columns" :rows="items" empty-title="No content pages" empty-icon="i-lucide-file-text">
      <template #cell-title="{ value }"><span class="font-medium text-highlighted">{{ value }}</span></template>
      <template #cell-slug="{ value }"><code class="text-xs">{{ value }}</code></template>
      <template #cell-updatedAt="{ value }">{{ formatDate(value) }}</template>
      <template #cell-status="{ value }"><AdminDataStatusBadge :status="value" /></template>
      <template #actions="{ row }"><AdminDataRowActions :items="menu(row)" /></template>
    </AdminDataTable>

    <AdminFormModal v-model:open="open" :title="isEdit ? 'Edit page' : 'New page'" size="lg" :submit-label="isEdit ? 'Save changes' : 'Create page'" @submit="save">
      <div class="grid gap-4 sm:grid-cols-2">
        <UFormField label="Title" required><UInput v-model="form.title" placeholder="Shipping & delivery" class="w-full" autofocus /></UFormField>
        <UFormField label="Link" required><UInput v-model="form.slug" placeholder="/shipping" class="w-full" /></UFormField>
      </div>
      <UFormField label="Content"><UTextarea v-model="form.body" :rows="8" placeholder="Write the page text…" class="w-full" /></UFormField>
      <UFormField label="Status"><USelect v-model="form.status" :items="statusItems" class="w-full" /></UFormField>
    </AdminFormModal>
    <AdminFeedbackConfirmModal v-model:open="confirmOpen" title="Delete this page?" :description="`“${toDelete?.title}” will be removed from the store.`" @confirm="remove" />
  </AdminPageWrapper>
</template>
