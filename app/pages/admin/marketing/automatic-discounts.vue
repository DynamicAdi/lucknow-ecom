<script setup>
// TODO: replace with useFetch('/api/discounts')
const { items, open, form, isEdit, openCreate, openEdit, save, duplicate, askDelete, confirmOpen, toDelete, remove, patch } = useMockCrud(
  'automaticDiscounts', () => ({ name: '', rule: '', benefit: '', priority: 1, status: 'ACTIVE', used: 0 }), { label: 'Discount', required: ['name', 'rule', 'benefit'], prepend: false }
)
const statusItems = [{ label: 'Active', value: 'ACTIVE' }, { label: 'Scheduled', value: 'SCHEDULED' }, { label: 'Expired', value: 'EXPIRED' }, { label: 'Inactive', value: 'INACTIVE' }]
const columns = [
  { key: 'name', label: 'Discount', primary: true },
  { key: 'rule', label: 'Applies when', hideOnMobile: true },
  { key: 'benefit', label: 'Customer gets' },
  { key: 'used', label: 'Used', align: 'right' },
  { key: 'status', label: 'Status' }
]
const menu = (row) => [
  [{ label: 'Edit', icon: 'i-lucide-pencil', onSelect: () => openEdit(row) }, { label: 'Duplicate', icon: 'i-lucide-copy', onSelect: () => duplicate(row) },
   { label: row.status === 'ACTIVE' ? 'Pause' : 'Activate', icon: row.status === 'ACTIVE' ? 'i-lucide-pause' : 'i-lucide-play', onSelect: () => patch(row.id, { status: row.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE' }) }],
  [{ label: 'Delete', icon: 'i-lucide-trash-2', color: 'error', onSelect: () => askDelete(row) }]
]
</script>

<template>
  <AdminPageWrapper title="Automatic discounts" description="Applied at checkout without a code, in priority order.">
    <template #actions><UButton icon="i-lucide-plus" @click="openCreate({ priority: items.length + 1 })">New discount</UButton></template>
    <AdminDataTable :columns="columns" :rows="items" empty-title="No automatic discounts" empty-icon="i-lucide-percent">
      <template #cell-name="{ row }"><span class="font-medium text-highlighted">{{ row.name }}</span><p class="text-xs text-muted">Priority {{ row.priority }}</p></template>
      <template #cell-used="{ value }">{{ formatNumber(value) }}×</template>
      <template #cell-status="{ value }"><AdminDataStatusBadge :status="value" /></template>
      <template #actions="{ row }"><AdminDataRowActions :items="menu(row)" /></template>
    </AdminDataTable>

    <AdminFormModal v-model:open="open" :title="isEdit ? 'Edit discount' : 'New automatic discount'" description="Applies on its own when the rule matches." :submit-label="isEdit ? 'Save changes' : 'Create discount'" @submit="save">
      <UFormField label="Name" required><UInput v-model="form.name" placeholder="10% off 2+ kurtis" class="w-full" autofocus /></UFormField>
      <UFormField label="Applies when" required help="Describe the rule, e.g. “Cart total ≥ ₹1,999”."><UInput v-model="form.rule" class="w-full" /></UFormField>
      <UFormField label="Customer gets" required><UInput v-model="form.benefit" placeholder="Free shipping / 10% off / ₹150 off" class="w-full" /></UFormField>
      <div class="grid gap-4 sm:grid-cols-2">
        <UFormField label="Priority" help="Lower numbers apply first."><UInputNumber v-model="form.priority" :min="1" class="w-full" /></UFormField>
        <UFormField label="Status"><USelect v-model="form.status" :items="statusItems" class="w-full" /></UFormField>
      </div>
    </AdminFormModal>
    <AdminFeedbackConfirmModal v-model:open="confirmOpen" title="Delete this discount?" :description="`“${toDelete?.name}” will stop applying immediately.`" @confirm="remove" />
  </AdminPageWrapper>
</template>
