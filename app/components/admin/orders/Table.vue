<script setup>
/**
 * AdminOrdersTable — orders list, reused by All / Pending / Processing / Completed.
 * Props: status ('' = every status, or PENDING | PROCESSING | COMPLETED | CANCELLED)
 */
// TODO: replace the orders store with useFetch('/api/orders', { query: { status } })
const orders = useMockData('orders')

const props = defineProps({ status: { type: String, default: '' } })
const search = ref('')
const statusFilter = ref('all')
const statusItems = [{ label: 'All statuses', value: 'all' }, ...['PENDING', 'PROCESSING', 'COMPLETED', 'CANCELLED'].map((s) => ({ label: humanize(s), value: s }))]

const rows = computed(() => {
  const q = search.value.trim().toLowerCase()
  return orders.value.filter(
    (o) =>
      (!props.status || o.status === props.status) &&
      (props.status || statusFilter.value === 'all' || o.status === statusFilter.value) &&
      (!q || `${o.id} ${o.user.name} ${o.user.email} ${o.product.title}`.toLowerCase().includes(q))
  )
})

const columns = [
  { key: 'id', label: 'Order', primary: true },
  { key: 'user.name', label: 'Customer' },
  { key: 'product.title', label: 'Product', hideOnMobile: true },
  { key: 'total', label: 'Total', align: 'right' },
  { key: 'payment', label: 'Payment', hideOnMobile: true },
  { key: 'status', label: 'Status' },
  { key: 'createdAt', label: 'Date', hideOnMobile: true }
]
</script>

<template>
  <AdminDataTable :columns="columns" :rows="rows" :client-page-size="10" empty-title="No orders found" empty-icon="i-lucide-shopping-cart"
    @row-click="(row) => navigateTo(`/admin/orders/${row.id}`)">
    <template #toolbar>
      <AdminDataFilterBar v-model="search" placeholder="Search order, customer or product" :dirty="!!search" @reset="search = ''">
        <template v-if="!status" #filters><USelect v-model="statusFilter" :items="statusItems" class="w-40" /></template>
      </AdminDataFilterBar>
    </template>
    <template #cell-id="{ value }">
      <NuxtLink :to="`/admin/orders/${value}`" class="font-medium text-highlighted hover:text-primary" @click.stop>{{ value }}</NuxtLink>
    </template>
    <template #cell-user.name="{ row }">
      <p class="text-highlighted">{{ row.user.name }}</p>
      <p class="text-xs text-muted">{{ row.user.email }}</p>
    </template>
    <template #cell-product.title="{ row }">
      <p class="max-w-56 truncate">{{ row.product.title }}</p>
      <p class="text-xs text-muted">Qty {{ row.quantity }}</p>
    </template>
    <template #cell-total="{ value }"><span class="font-medium text-highlighted">{{ formatCurrency(value) }}</span></template>
    <template #cell-payment="{ row }"><AdminDataStatusBadge :status="row.payments[0].status" size="sm" /></template>
    <template #cell-status="{ value }"><AdminDataStatusBadge :status="value" /></template>
    <template #cell-createdAt="{ value }">{{ formatDate(value) }}</template>
  </AdminDataTable>
</template>
