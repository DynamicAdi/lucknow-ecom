<script setup>
import { months, revenueByMonth, salesByCategory, topProducts, dashboardActivity } from '~/data/analytics'

// Live numbers from the real API (customers, categories). Everything else is placeholder data
// until the orders/products endpoints exist — see GUIDE.md → "Swapping mock data for a real API".
const { data: customers, status: customersState } = await useFetch('/api/user/user', { query: { limit: 1 }, default: () => null })
const { data: categories, status: categoriesState } = await useFetch('/api/category', { query: { limit: 1 }, default: () => null })
const customerCount = computed(() => customers.value?.pagination?.total)
const categoryCount = computed(() => categories.value?.total)
const show = (n) => (n === undefined || n === null ? '—' : formatNumber(n))

const orders = useMockData('orders')
const revenue = revenueByMonth.at(-1)
const recent = computed(() => orders.value.slice(0, 6))
const products = useMockData('products')
const lowStock = computed(() =>
  products.value.filter((p) => p.type === 'READYMADE' && p.stock <= (p.lowStockThreshold ?? 10)).slice(0, 5)
    .map((p) => ({ id: p.id, title: p.title, stock: p.stock, status: p.stock === 0 ? 'OUT_OF_STOCK' : 'LOW_STOCK' }))
)
const orderColumns = [
  { key: 'id', label: 'Order', primary: true },
  { key: 'user.name', label: 'Customer' },
  { key: 'total', label: 'Total', align: 'right' },
  { key: 'status', label: 'Status' }
]
</script>

<template>
  <AdminPageWrapper title="Dashboard" description="How the store is doing this month." :tabs="false">
    <template #actions>
      <UButton color="neutral" variant="outline" icon="i-lucide-download" to="/admin/analytics/sales">Reports</UButton>
      <UButton icon="i-lucide-plus" to="/admin/products/new">Add product</UButton>
    </template>

    <template #stats>
      <AdminDataStatsGrid>
        <AdminDataStatCard label="Revenue (Nov)" :value="formatCurrency(revenue)" :delta="7.7" icon="i-lucide-indian-rupee" />
        <AdminDataStatCard label="Orders" :value="formatNumber(orders.length)" :delta="9.4" icon="i-lucide-shopping-cart" tone="info" />
        <AdminDataStatCard label="Customers" :value="show(customerCount)" hint="Registered accounts" icon="i-lucide-users" tone="success" :loading="customersState === 'pending'" />
        <AdminDataStatCard label="Categories" :value="show(categoryCount)" hint="In your catalogue" icon="i-lucide-folders" tone="warning" :loading="categoriesState === 'pending'" />
      </AdminDataStatsGrid>
    </template>

    <div class="grid gap-6 xl:grid-cols-3">
      <AdminPageSection title="Revenue" description="Last 6 months" class="xl:col-span-2">
        <AdminChartLineChart :series="[{ name: 'Revenue', data: revenueByMonth }]" :labels="months" :formatter="formatCurrency" />
      </AdminPageSection>
      <AdminPageSection title="Sales by category">
        <AdminChartDonutChart :data="salesByCategory" :size="140" />
      </AdminPageSection>
    </div>

    <div class="grid gap-6 xl:grid-cols-3">
      <div class="min-w-0 xl:col-span-2">
        <AdminPageSection title="Recent orders" flush>
          <template #actions><UButton size="xs" color="neutral" variant="ghost" trailing-icon="i-lucide-arrow-right" to="/admin/orders">View all</UButton></template>
          <AdminDataTable :columns="orderColumns" :rows="recent" class="rounded-none border-0">
            <template #cell-id="{ value }"><NuxtLink :to="`/admin/orders/${value}`" class="font-medium text-highlighted hover:text-primary">{{ value }}</NuxtLink></template>
            <template #cell-total="{ value }">{{ formatCurrency(value) }}</template>
            <template #cell-status="{ value }"><AdminDataStatusBadge :status="value" /></template>
          </AdminDataTable>
        </AdminPageSection>
      </div>
      <AdminPageSection title="Top products"><AdminWidgetsTopList :items="topProducts.slice(0, 5)" /></AdminPageSection>
    </div>

    <div class="grid gap-6 lg:grid-cols-2">
      <AdminPageSection title="Needs attention" description="Low or out of stock" flush>
        <template #actions><UButton size="xs" color="neutral" variant="ghost" to="/admin/inventory/low-stock">Open inventory</UButton></template>
        <ul class="divide-y divide-default">
          <li v-for="r in lowStock" :key="r.id" class="flex items-center justify-between gap-3 px-4 py-3 sm:px-5">
            <p class="min-w-0 truncate text-sm text-highlighted">{{ r.title }}</p>
            <div class="flex shrink-0 items-center gap-3"><span class="text-sm text-muted">{{ r.stock }} left</span><AdminDataStatusBadge :status="r.status" size="sm" /></div>
          </li>
        </ul>
      </AdminPageSection>
      <AdminPageSection title="Recent activity"><AdminWidgetsActivityFeed :items="dashboardActivity" /></AdminPageSection>
    </div>
  </AdminPageWrapper>
</template>
