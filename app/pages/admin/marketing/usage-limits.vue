<script setup>
// TODO: persist to the coupon model (add perCustomerLimit / totalLimit columns)
const toast = useToast()
const { items, open, form, isEdit, openCreate, openEdit, save, askDelete, confirmOpen, toDelete, remove } = useMockCrud(
  'usageLimits', () => ({ code: '', perCustomer: 1, total: 0, used: 0, stackable: false }), { label: 'Usage limit', required: ['code'], prepend: false }
)
const defaults = reactive({ perCustomer: 1, stackable: false, firstOrderOnly: false })
const columns = [
  { key: 'code', label: 'Code', primary: true },
  { key: 'perCustomer', label: 'Per customer', align: 'right' },
  { key: 'usage', label: 'Total used' },
  { key: 'stackable', label: 'Stackable', hideOnMobile: true }
]
const menu = (row) => [[{ label: 'Edit', icon: 'i-lucide-pencil', onSelect: () => openEdit(row) }], [{ label: 'Delete', icon: 'i-lucide-trash-2', color: 'error', onSelect: () => askDelete(row) }]]
</script>

<template>
  <AdminPageWrapper title="Usage limits" description="Stop codes from being over-used.">
    <template #actions><UButton icon="i-lucide-plus" @click="openCreate({ perCustomer: defaults.perCustomer, stackable: defaults.stackable })">Add limit</UButton></template>
    <AdminDataTable :columns="columns" :rows="items" empty-title="No usage limits" empty-icon="i-lucide-gauge">
      <template #cell-code="{ value }"><code class="rounded bg-elevated px-2 py-0.5 text-sm font-semibold">{{ value }}</code></template>
      <template #cell-usage="{ row }">
        <div class="min-w-40 space-y-1">
          <p class="text-xs text-muted">{{ formatNumber(row.used) }} / {{ row.total ? formatNumber(row.total) : 'unlimited' }}</p>
          <div v-if="row.total" class="h-1.5 overflow-hidden rounded-full bg-elevated"><div class="h-full rounded-full bg-primary" :style="{ width: `${Math.min(100, (row.used / row.total) * 100)}%` }" /></div>
        </div>
      </template>
      <template #cell-stackable="{ value }"><UIcon :name="value ? 'i-lucide-check' : 'i-lucide-minus'" :class="value ? 'text-success' : 'text-muted'" /></template>
      <template #actions="{ row }"><AdminDataRowActions :items="menu(row)" /></template>
    </AdminDataTable>

    <template #aside>
      <AdminFormCard title="Defaults for new limits" stacked>
        <UFormField label="Uses per customer"><UInputNumber v-model="defaults.perCustomer" :min="1" class="w-full" /></UFormField>
        <AdminFormToggleRow v-model="defaults.stackable" label="Allow stacking" description="Combine with other discounts." />
        <AdminFormToggleRow v-model="defaults.firstOrderOnly" label="First order only" />
        <UButton block @click="toast.add({ title: 'Defaults saved', color: 'success' })">Save defaults</UButton>
      </AdminFormCard>
    </template>

    <AdminFormModal v-model:open="open" :title="isEdit ? 'Edit usage limit' : 'Add usage limit'" :submit-label="isEdit ? 'Save changes' : 'Add limit'" @submit="save">
      <UFormField label="Coupon code" required><UInput v-model="form.code" placeholder="FESTIVE20" class="w-full uppercase" autofocus /></UFormField>
      <div class="grid gap-4 sm:grid-cols-2">
        <UFormField label="Uses per customer"><UInputNumber v-model="form.perCustomer" :min="1" class="w-full" /></UFormField>
        <UFormField label="Total uses" help="0 = unlimited"><UInputNumber v-model="form.total" :min="0" class="w-full" /></UFormField>
      </div>
      <AdminFormToggleRow v-model="form.stackable" label="Can be combined with other discounts" />
    </AdminFormModal>
    <AdminFeedbackConfirmModal v-model:open="confirmOpen" title="Remove this limit?" :description="`${toDelete?.code} will have no usage limits.`" confirm-label="Remove" @confirm="remove" />
  </AdminPageWrapper>
</template>
