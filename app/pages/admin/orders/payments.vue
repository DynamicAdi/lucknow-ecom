<script setup>
// Wired to the real API: GET /api/payment/payment (returns a plain array, optional ?status=)
const status = ref('all')
const statusItems = [{ label: 'All statuses', value: 'all' }, ...['PENDING', 'PAID', 'FAILED', 'REFUNDED'].map((s) => ({ label: humanize(s), value: s }))]

const { data, status: loadState, refresh, error } = await useFetch('/api/payment/payment', {
  query: computed(() => (status.value === 'all' ? {} : { status: status.value })),
  default: () => []
})
const rows = computed(() => (Array.isArray(data.value) ? data.value : []))
const sum = (s) => rows.value.filter((p) => p.status === s).reduce((t, p) => t + p.amount, 0)

const columns = [
  { key: 'id', label: 'Payment', primary: true },
  { key: 'orderId', label: 'Order', hideOnMobile: true },
  { key: 'method', label: 'Method' },
  { key: 'amount', label: 'Amount', align: 'right' },
  { key: 'status', label: 'Status' },
  { key: 'createdAt', label: 'Date', hideOnMobile: true }
]
</script>

<template>
  <AdminPageWrapper title="Payments" description="Money in, per order.">
    <template #stats>
      <AdminDataStatsGrid :cols="3">
        <AdminDataStatCard label="Collected" :value="formatCurrency(sum('PAID'))" icon="i-lucide-badge-check" tone="success" :loading="loadState === 'pending'" />
        <AdminDataStatCard label="Pending" :value="formatCurrency(sum('PENDING'))" icon="i-lucide-clock" tone="warning" :loading="loadState === 'pending'" />
        <AdminDataStatCard label="Refunded" :value="formatCurrency(sum('REFUNDED'))" icon="i-lucide-undo-2" tone="neutral" :loading="loadState === 'pending'" />
      </AdminDataStatsGrid>
    </template>

    <UAlert v-if="error" color="error" variant="subtle" icon="i-lucide-circle-alert" title="Couldn't load payments">
      <template #actions><UButton size="xs" color="error" variant="outline" @click="refresh()">Retry</UButton></template>
    </UAlert>

    <AdminDataTable :columns="columns" :rows="rows" :loading="loadState === 'pending'" :client-page-size="10" empty-title="No payments yet" empty-icon="i-lucide-credit-card">
      <template #toolbar><USelect v-model="status" :items="statusItems" class="w-full sm:w-48" /></template>
      <template #cell-id="{ value }"><code class="text-xs">{{ String(value).slice(0, 8) }}</code></template>
      <template #cell-orderId="{ value }"><code class="text-xs">{{ String(value).slice(0, 8) }}</code></template>
      <template #cell-amount="{ value }"><span class="font-medium text-highlighted">{{ formatCurrency(value) }}</span></template>
      <template #cell-status="{ value }"><AdminDataStatusBadge :status="value" /></template>
      <template #cell-createdAt="{ value }">{{ formatDate(value) }}</template>
    </AdminDataTable>
  </AdminPageWrapper>
</template>
