<script setup>
import { LOW_STOCK_THRESHOLD } from '~/data/inventory'
const products = useMockData('products')
const stockRows = computed(() =>
  products.value.filter((p) => p.type === 'READYMADE').map((p) => ({ title: p.title, sku: p.sku, category: p.category, stock: p.stock, status: p.stock === 0 ? 'OUT_OF_STOCK' : p.stock <= (p.lowStockThreshold ?? LOW_STOCK_THRESHOLD) ? 'LOW_STOCK' : 'IN_STOCK' }))
)
const count = (status) => stockRows.value.filter((r) => r.status === status).length
const units = computed(() => stockRows.value.reduce((sum, r) => sum + r.stock, 0))
const exportCsv = () => downloadCsv('stock.csv', stockRows.value)
</script>

<template>
  <AdminPageWrapper title="Stock overview" description="What you have on hand across the catalogue.">
    <template #actions>
      <UButton color="neutral" variant="outline" icon="i-lucide-download" @click="exportCsv">Export</UButton>
      <UButton icon="i-lucide-sliders-horizontal" to="/admin/inventory/adjustments">Adjust stock</UButton>
    </template>
    <template #stats>
      <AdminDataStatsGrid>
        <AdminDataStatCard label="Units on hand" :value="formatNumber(units)" icon="i-lucide-boxes" />
        <AdminDataStatCard label="In stock" :value="count('IN_STOCK')" icon="i-lucide-circle-check" tone="success" />
        <AdminDataStatCard label="Low stock" :value="count('LOW_STOCK')" icon="i-lucide-triangle-alert" tone="warning" />
        <AdminDataStatCard label="Out of stock" :value="count('OUT_OF_STOCK')" icon="i-lucide-package-x" tone="error" />
      </AdminDataStatsGrid>
    </template>
    <AdminInventoryStockTable filter="all" />
  </AdminPageWrapper>
</template>
