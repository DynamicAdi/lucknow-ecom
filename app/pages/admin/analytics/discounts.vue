<script setup>
import { usageLimits, automaticDiscounts } from '~/data/marketing'

const topCodes = [...usageLimits].sort((a, b) => b.used - a.used).map((u) => ({ label: u.code, value: u.used, display: formatNumber(u.used) }))
const topRules = [...automaticDiscounts].sort((a, b) => b.used - a.used).slice(0, 4).map((d) => ({ label: d.name, value: d.used, display: formatNumber(d.used) }))
const redemptions = usageLimits.reduce((s, u) => s + u.used, 0) + automaticDiscounts.reduce((s, d) => s + d.used, 0)
</script>

<template>
  <AdminPageWrapper title="Discount reports" description="How coupons and automatic discounts perform.">
    <template #stats>
      <AdminDataStatsGrid :cols="3">
        <AdminDataStatCard label="Redemptions" :value="formatNumber(redemptions)" :delta="12.4" icon="i-lucide-ticket-percent" />
        <AdminDataStatCard label="Discount given" :value="formatCurrency(184200)" icon="i-lucide-indian-rupee" tone="warning" />
        <AdminDataStatCard label="Orders using a discount" value="38%" icon="i-lucide-shopping-cart" tone="info" />
      </AdminDataStatsGrid>
    </template>
    <div class="grid gap-6 lg:grid-cols-2">
      <AdminPageSection title="Most used coupon codes"><AdminWidgetsTopList :items="topCodes" /></AdminPageSection>
      <AdminPageSection title="Most used automatic rules"><AdminWidgetsTopList :items="topRules" color="info" /></AdminPageSection>
    </div>
  </AdminPageWrapper>
</template>
