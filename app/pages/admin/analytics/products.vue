<script setup>
import { products } from '~/data/catalog'
import { topProducts, salesByCategory } from '~/data/analytics'

const ranked = [...products].filter((p) => p.sales > 0).sort((a, b) => b.sales - a.sales)
const columns = [
  { key: 'title', label: 'Product', primary: true },
  { key: 'sales', label: 'Units sold', align: 'right' },
  { key: 'revenue', label: 'Revenue', align: 'right' },
  { key: 'rating', label: 'Rating', align: 'right', hideOnMobile: true }
]
const rows = ranked.map((p) => ({ ...p, revenue: p.sales * p.disCountPrice }))
</script>

<template>
  <AdminPageWrapper title="Product reports" description="What sells, what doesn't.">
    <template #stats>
      <AdminDataStatsGrid>
        <AdminDataStatCard label="Units sold" :value="formatNumber(ranked.reduce((s, p) => s + p.sales, 0))" icon="i-lucide-package-check" />
        <AdminDataStatCard label="Best seller" :value="ranked[0].title.split(' — ')[0]" icon="i-lucide-trophy" tone="warning" />
        <AdminDataStatCard label="Avg. rating" value="4.5" icon="i-lucide-star" tone="success" />
        <AdminDataStatCard label="Never sold" :value="products.filter((p) => !p.sales).length" icon="i-lucide-package-x" tone="neutral" />
      </AdminDataStatsGrid>
    </template>
    <div class="grid gap-6 lg:grid-cols-2">
      <AdminPageSection title="Top products by revenue"><AdminWidgetsTopList :items="topProducts" /></AdminPageSection>
      <AdminPageSection title="Sales by category"><AdminChartDonutChart :data="salesByCategory" /></AdminPageSection>
    </div>
    <AdminDataTable :columns="columns" :rows="rows" :client-page-size="8">
      <template #toolbar><p class="text-sm font-medium text-highlighted">All products ranked by units sold</p></template>
      <template #cell-title="{ value }"><span class="font-medium text-highlighted">{{ value }}</span></template>
      <template #cell-revenue="{ value }">{{ formatCurrency(value) }}</template>
      <template #cell-rating="{ value }">{{ value ? `★ ${value}` : '—' }}</template>
    </AdminDataTable>
  </AdminPageWrapper>
</template>
