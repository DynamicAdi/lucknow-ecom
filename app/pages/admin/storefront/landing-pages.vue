<script setup>
// TODO: replace with useFetch('/api/storefront/landing-pages')
const { items, open, form, isEdit, openCreate, openEdit, save, duplicate, askDelete, confirmOpen, toDelete, remove, patch } = useMockCrud(
  'landingPages', () => ({ title: '', slug: '', visits: 0, conversion: 0, status: 'DRAFT', updatedAt: new Date().toISOString() }), { label: 'Landing page', required: ['title', 'slug'] }
)
const statusItems = [{ label: 'Draft', value: 'DRAFT' }, { label: 'Published', value: 'PUBLISHED' }]
const columns = [
  { key: 'title', label: 'Page', primary: true },
  { key: 'visits', label: 'Visits', align: 'right' },
  { key: 'conversion', label: 'Conversion', align: 'right', hideOnMobile: true },
  { key: 'updatedAt', label: 'Updated', hideOnMobile: true },
  { key: 'status', label: 'Status' }
]
// "Wedding Season" → "/l/wedding-season"
watch(() => form.title, (t, old) => { const s = (x) => `/l/${(x ?? '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`; if (!form.slug || form.slug === s(old)) form.slug = t ? s(t) : '' })
const menu = (p) => [
  [{ label: 'Edit', icon: 'i-lucide-pencil', onSelect: () => openEdit(p) }, { label: 'Preview', icon: 'i-lucide-eye', onSelect: () => window.open(p.slug, '_blank') }, { label: 'Duplicate', icon: 'i-lucide-copy', onSelect: () => duplicate(p) },
   { label: p.status === 'PUBLISHED' ? 'Unpublish' : 'Publish', icon: 'i-lucide-globe', onSelect: () => patch(p.id, { status: p.status === 'PUBLISHED' ? 'DRAFT' : 'PUBLISHED' }) }],
  [{ label: 'Delete', icon: 'i-lucide-trash-2', color: 'error', onSelect: () => askDelete(p) }]
]
</script>

<template>
  <AdminPageWrapper title="Landing pages" description="Campaign pages with their own link.">
    <template #actions><UButton icon="i-lucide-plus" @click="openCreate()">New landing page</UButton></template>
    <AdminDataTable :columns="columns" :rows="items" empty-title="No landing pages" empty-icon="i-lucide-file-text">
      <template #cell-title="{ row }"><span class="font-medium text-highlighted">{{ row.title }}</span><p class="text-xs text-muted">{{ row.slug }}</p></template>
      <template #cell-visits="{ value }">{{ formatNumber(value) }}</template>
      <template #cell-conversion="{ value }">{{ value ? `${value}%` : '—' }}</template>
      <template #cell-updatedAt="{ value }">{{ formatDate(value) }}</template>
      <template #cell-status="{ value }"><AdminDataStatusBadge :status="value" /></template>
      <template #actions="{ row }"><AdminDataRowActions :items="menu(row)" /></template>
    </AdminDataTable>

    <AdminFormModal v-model:open="open" :title="isEdit ? 'Edit landing page' : 'New landing page'" :submit-label="isEdit ? 'Save changes' : 'Create page'" @submit="save">
      <UFormField label="Page title" required><UInput v-model="form.title" placeholder="Wedding Season" class="w-full" autofocus /></UFormField>
      <UFormField label="Link" required><UInput v-model="form.slug" placeholder="/l/wedding-season" class="w-full" /></UFormField>
      <UFormField label="Status"><USelect v-model="form.status" :items="statusItems" class="w-full" /></UFormField>
    </AdminFormModal>
    <AdminFeedbackConfirmModal v-model:open="confirmOpen" title="Delete this landing page?" :description="`${toDelete?.slug} will stop working.`" @confirm="remove" />
  </AdminPageWrapper>
</template>
