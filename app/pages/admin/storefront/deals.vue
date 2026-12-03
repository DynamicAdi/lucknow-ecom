<script setup>
// TODO: replace with useFetch('/api/storefront/deals')
const { items, open, form, isEdit, openCreate, openEdit, save, duplicate, askDelete, confirmOpen, toDelete, remove, patch } = useMockCrud(
  'deals', () => ({ title: '', price: null, mrp: null, limit: 50, claimed: 0, endsAt: '', status: 'SCHEDULED' }), { label: 'Deal', required: ['title', 'price', 'mrp', 'endsAt'] }
)
const statusItems = [{ label: 'Scheduled', value: 'SCHEDULED' }, { label: 'Live', value: 'LIVE' }, { label: 'Ended', value: 'ENDED' }]
const columns = [
  { key: 'title', label: 'Deal', primary: true },
  { key: 'price', label: 'Price', align: 'right' },
  { key: 'claimed', label: 'Claimed', hideOnMobile: true },
  { key: 'endsAt', label: 'Ends', hideOnMobile: true },
  { key: 'status', label: 'Status' }
]
const openEditDeal = (d) => { openEdit(d); form.endsAt = String(d.endsAt).slice(0, 10) }
const menu = (d) => [
  [{ label: 'Edit', icon: 'i-lucide-pencil', onSelect: () => openEditDeal(d) }, { label: 'Duplicate', icon: 'i-lucide-copy', onSelect: () => duplicate(d) },
   ...(d.status === 'LIVE' ? [{ label: 'End now', icon: 'i-lucide-circle-stop', onSelect: () => patch(d.id, { status: 'ENDED' }) }] : [])],
  [{ label: 'Delete', icon: 'i-lucide-trash-2', color: 'error', onSelect: () => askDelete(d) }]
]
function submit() {
  if (form.price && form.mrp && form.price >= form.mrp) return useToast().add({ title: 'The deal price must be lower than the MRP', color: 'warning' })
  save()
}
</script>

<template>
  <AdminPageWrapper title="Deals & offers" description="Time-limited prices shown in the storefront deals strip.">
    <template #actions><UButton icon="i-lucide-plus" @click="openCreate()">New deal</UButton></template>
    <AdminDataTable :columns="columns" :rows="items" empty-title="No deals" empty-icon="i-lucide-zap">
      <template #cell-title="{ value }"><span class="font-medium text-highlighted">{{ value }}</span></template>
      <template #cell-price="{ row }"><span class="font-medium text-highlighted">{{ formatCurrency(row.price) }}</span> <span class="text-xs text-muted line-through">{{ formatCurrency(row.mrp) }}</span></template>
      <template #cell-claimed="{ row }">
        <div class="min-w-32 space-y-1"><p class="text-xs text-muted">{{ row.claimed }} / {{ row.limit }}</p><div class="h-1.5 overflow-hidden rounded-full bg-elevated"><div class="h-full rounded-full bg-primary" :style="{ width: `${row.limit ? (row.claimed / row.limit) * 100 : 0}%` }" /></div></div>
      </template>
      <template #cell-endsAt="{ value }">{{ formatDate(value) }}</template>
      <template #cell-status="{ value }"><AdminDataStatusBadge :status="value" /></template>
      <template #actions="{ row }"><AdminDataRowActions :items="menu(row)" /></template>
    </AdminDataTable>

    <AdminFormModal v-model:open="open" :title="isEdit ? 'Edit deal' : 'New deal'" :submit-label="isEdit ? 'Save changes' : 'Create deal'" @submit="submit">
      <UFormField label="Title" required><UInput v-model="form.title" placeholder="Deal of the day — Chikankari Kurti" class="w-full" autofocus /></UFormField>
      <div class="grid gap-4 sm:grid-cols-2">
        <UFormField label="Deal price (₹)" required><UInputNumber v-model="form.price" :min="1" class="w-full" /></UFormField>
        <UFormField label="MRP (₹)" required><UInputNumber v-model="form.mrp" :min="1" class="w-full" /></UFormField>
        <UFormField label="Quantity limit"><UInputNumber v-model="form.limit" :min="1" class="w-full" /></UFormField>
        <UFormField label="Ends on" required><UInput v-model="form.endsAt" type="date" class="w-full" /></UFormField>
      </div>
      <UFormField label="Status"><USelect v-model="form.status" :items="statusItems" class="w-full" /></UFormField>
    </AdminFormModal>
    <AdminFeedbackConfirmModal v-model:open="confirmOpen" title="Delete this deal?" :description="`“${toDelete?.title}” will be removed.`" @confirm="remove" />
  </AdminPageWrapper>
</template>
