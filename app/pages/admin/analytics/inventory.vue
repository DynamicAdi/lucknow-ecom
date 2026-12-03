<script setup>
import { stockRows } from '~/data/inventory'

const byCategory = Object.entries(stockRows.reduce((acc, r) => ({ ...acc, [r.category]: (acc[r.category] ?? 0) + r.stock }), {})).map(([label, value]) => ({ label, value }))
const health = [
  { label: 'In stock', value: stockRows.filter((r) => r.status === 'IN_STOCK').length, color: 'success' },
  { label: 'Low stock', value: stockRows.filter((r) => r.status === 'LOW_STOCK').length, color: 'warning' },
  { label: 'Out of stock', value: stockRows.filter((r) => r.status === 'OUT_OF_STOCK').length, color: 'error' }
]
const units = stockRows.reduce((s, r) => s + r.stock, 0)
</script>

<template>
  <AdminPageWrapper title="Inventory reports" description="Stock health at a glance.">
    <template #stats>
      <AdminDataStatsGrid :cols="3">
        <AdminDataStatCard label="Units on hand" :value="formatNumber(units)" icon="i-lucide-boxes" />
        <AdminDataStatCard label="SKUs tracked" :value="stockRows.length" icon="i-lucide-barcode" tone="info" />
        <AdminDataStatCard label="Need attention" :value="health[1].value + health[2].value" icon="i-lucide-triangle-alert" tone="warning" />
      </AdminDataStatsGrid>
    </template>
    <div class="grid gap-6 lg:grid-cols-2">
      <AdminPageSection title="Stock health"><AdminChartDonutChart :data="health" :center-value="stockRows.length" center-label="SKUs" /></AdminPageSection>
      <AdminPageSection title="Units by category"><AdminChartBarChart :data="byCategory" color="info" /></AdminPageSection>
    </div>
  </AdminPageWrapper>
</template>
