<script setup>
import { months, revenueByMonth, ordersByMonth, weekdays, paymentMix, topCities } from '~/data/analytics'
// TODO: replace with aggregate endpoints (e.g. /api/analytics/sales?range=6m)
const range = ref('6m')
const rangeItems = [{ label: 'Last 6 months', value: '6m' }, { label: 'Last 30 days', value: '30d' }, { label: 'This year', value: '1y' }]
const revenue = revenueByMonth.reduce((a, b) => a + b, 0)
const orders = ordersByMonth.reduce((a, b) => a + b, 0)
</script>

<template>
  <AdminPageWrapper title="Sales reports" description="Revenue, orders and how customers pay.">
    <template #actions>
      <USelect v-model="range" :items="rangeItems" class="w-44" />
      <UButton color="neutral" variant="outline" icon="i-lucide-download" @click="downloadCsv('sales-by-month.csv', months.map((m, i) => ({ month: m, revenue: revenueByMonth[i], orders: ordersByMonth[i] })))">Export</UButton>
    </template>
    <template #stats>
      <AdminDataStatsGrid>
        <AdminDataStatCard label="Revenue" :value="formatCurrency(revenue)" :delta="7.7" icon="i-lucide-indian-rupee" />
        <AdminDataStatCard label="Orders" :value="formatNumber(orders)" :delta="9.4" icon="i-lucide-shopping-cart" tone="info" />
        <AdminDataStatCard label="Avg. order value" :value="formatCurrency(revenue / orders)" :delta="-1.6" icon="i-lucide-receipt" tone="warning" />
        <AdminDataStatCard label="Refund rate" value="2.8%" :delta="-0.4" icon="i-lucide-undo-2" tone="neutral" />
      </AdminDataStatsGrid>
    </template>

    <AdminPageSection title="Revenue" description="Monthly, in rupees">
      <AdminChartLineChart :series="[{ name: 'Revenue', data: revenueByMonth }]" :labels="months" :formatter="formatCurrency" />
    </AdminPageSection>
    <div class="grid gap-6 lg:grid-cols-2">
      <AdminPageSection title="Orders by weekday"><AdminChartBarChart :data="weekdays" /></AdminPageSection>
      <AdminPageSection title="Payment methods"><AdminChartDonutChart :data="paymentMix" center-value="4" center-label="methods" /></AdminPageSection>
    </div>
    <AdminPageSection title="Top cities" description="Orders in the period"><AdminWidgetsTopList :items="topCities" color="info" /></AdminPageSection>
  </AdminPageWrapper>
</template>
