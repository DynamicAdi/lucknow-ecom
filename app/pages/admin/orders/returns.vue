<script setup>
const toast = useToast()
// TODO: replace with useFetch('/api/returns')
const returns = useMockData('returns')
const decide = (row, status, message) => {
  returns.value = returns.value.map((r) => (r.id === row.id ? { ...r, status } : r))
  toast.add({ title: message, color: status === 'REJECTED' ? 'warning' : 'success', icon: 'i-lucide-check' })
}
const type = ref('all')
const tabs = [{ label: 'All', value: 'all' }, { label: 'Returns', value: 'Return' }, { label: 'Cancellations', value: 'Cancellation' }]
const rows = computed(() => (type.value === 'all' ? returns.value : returns.value.filter((r) => r.type === type.value)))
const open = (r) => ['PENDING', 'APPROVED'].includes(r.status)
const pendingValue = computed(() => returns.value.filter(open).reduce((s, r) => s + r.amount, 0))

const columns = [
  { key: 'id', label: 'Request', primary: true },
  { key: 'order', label: 'Order', hideOnMobile: true },
  { key: 'customer', label: 'Customer' },
  { key: 'type', label: 'Type', hideOnMobile: true },
  { key: 'reason', label: 'Reason', hideOnMobile: true },
  { key: 'amount', label: 'Amount', align: 'right' },
  { key: 'status', label: 'Status' }
]
</script>

<template>
  <AdminPageWrapper title="Cancellations & returns" description="Review requests and issue refunds.">
    <template #stats>
      <AdminDataStatsGrid :cols="3">
        <AdminDataStatCard label="Open requests" :value="returns.filter(open).length" icon="i-lucide-undo-2" tone="warning" />
        <AdminDataStatCard label="Refund value pending" :value="formatCurrency(pendingValue)" icon="i-lucide-indian-rupee" tone="error" />
        <AdminDataStatCard label="Refunded" :value="returns.filter((r) => r.status === 'REFUNDED').length" icon="i-lucide-badge-check" tone="success" />
      </AdminDataStatsGrid>
    </template>

    <AdminDataTable :columns="columns" :rows="rows" empty-title="No requests">
      <template #toolbar>
        <div class="flex flex-wrap gap-2">
          <UButton v-for="t in tabs" :key="t.value" size="sm" :variant="type === t.value ? 'solid' : 'outline'" :color="type === t.value ? 'primary' : 'neutral'" @click="type = t.value">{{ t.label }}</UButton>
        </div>
      </template>
      <template #cell-id="{ value }"><span class="font-medium text-highlighted">{{ value }}</span></template>
      <template #cell-order="{ value }"><NuxtLink :to="`/admin/orders/${value}`" class="text-primary hover:underline">{{ value }}</NuxtLink></template>
      <template #cell-amount="{ value }">{{ formatCurrency(value) }}</template>
      <template #cell-status="{ value }"><AdminDataStatusBadge :status="value" /></template>
      <template #actions="{ row }">
        <div v-if="open(row)" class="flex justify-end gap-1">
          <UButton v-if="row.status === 'PENDING'" size="sm" color="success" variant="soft" @click="decide(row, 'APPROVED', `${row.id} approved`)">Approve</UButton>
          <UButton v-else size="sm" color="success" variant="soft" @click="decide(row, 'REFUNDED', `${formatCurrency(row.amount)} refunded for ${row.id}`)">Refund</UButton>
          <UButton v-if="row.status === 'PENDING'" size="sm" color="error" variant="ghost" @click="decide(row, 'REJECTED', `${row.id} rejected`)">Reject</UButton>
        </div>
      </template>
    </AdminDataTable>
  </AdminPageWrapper>
</template>
