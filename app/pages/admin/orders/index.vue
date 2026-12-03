<script setup>
const orders = useMockData('orders')
const count = (s) => orders.value.filter((o) => o.status === s).length
const revenue = computed(() => orders.value.filter((o) => o.status !== 'CANCELLED').reduce((sum, o) => sum + o.total, 0))
const exportCsv = () => downloadCsv('orders.csv', orders.value, [{ key: 'id', label: 'order' }, { key: 'user.name', label: 'customer' }, { key: 'user.email', label: 'email' }, { key: 'product.title', label: 'product' }, { key: 'quantity', label: 'qty' }, { key: 'total', label: 'total' }, { key: 'status', label: 'status' }, { key: 'createdAt', label: 'date' }])
</script>

<template>
  <AdminPageWrapper title="All orders" description="Every order across all statuses.">
    <template #actions>
      <UButton color="neutral" variant="outline" icon="i-lucide-download" @click="exportCsv">Export</UButton>
    </template>
    <template #stats>
      <AdminDataStatsGrid>
        <AdminDataStatCard label="Orders" :value="orders.length" icon="i-lucide-shopping-cart" />
        <AdminDataStatCard label="Pending" :value="count('PENDING')" icon="i-lucide-clock" tone="warning" />
        <AdminDataStatCard label="Completed" :value="count('COMPLETED')" icon="i-lucide-circle-check" tone="success" />
        <AdminDataStatCard label="Revenue" :value="formatCurrency(revenue)" icon="i-lucide-indian-rupee" tone="info" />
      </AdminDataStatsGrid>
    </template>
    <AdminOrdersTable />
  </AdminPageWrapper>
</template>
