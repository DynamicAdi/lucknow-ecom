<script setup>
import { months, newCustomersByMonth, returningCustomersByMonth, topCities } from '~/data/analytics'
const newTotal = newCustomersByMonth.reduce((a, b) => a + b, 0)
const returningTotal = returningCustomersByMonth.reduce((a, b) => a + b, 0)
</script>

<template>
  <AdminPageWrapper title="Customer reports" description="Who's buying and who comes back.">
    <template #stats>
      <AdminDataStatsGrid>
        <AdminDataStatCard label="New customers" :value="formatNumber(newTotal)" :delta="8.0" icon="i-lucide-user-plus" tone="success" />
        <AdminDataStatCard label="Returning customers" :value="formatNumber(returningTotal)" :delta="15.7" icon="i-lucide-repeat" tone="info" />
        <AdminDataStatCard label="Repeat rate" :value="`${Math.round((returningTotal / (newTotal + returningTotal)) * 100)}%`" icon="i-lucide-percent" />
        <AdminDataStatCard label="Avg. lifetime value" :value="formatCurrency(5840)" :delta="3.2" icon="i-lucide-gem" tone="warning" />
      </AdminDataStatsGrid>
    </template>
    <AdminPageSection title="New vs returning" description="Customers who ordered each month">
      <AdminChartLineChart :series="[{ name: 'New', data: newCustomersByMonth, color: 'success' }, { name: 'Returning', data: returningCustomersByMonth, color: 'info' }]" :labels="months" />
    </AdminPageSection>
    <div class="grid gap-6 lg:grid-cols-2">
      <AdminPageSection title="Customer mix"><AdminChartDonutChart :data="[{ label: 'New', value: newTotal }, { label: 'Returning', value: returningTotal }]" /></AdminPageSection>
      <AdminPageSection title="Top cities"><AdminWidgetsTopList :items="topCities" color="info" /></AdminPageSection>
    </div>
  </AdminPageWrapper>
</template>
