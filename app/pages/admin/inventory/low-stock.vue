<script setup>
import { LOW_STOCK_THRESHOLD } from '~/data/inventory'
</script>

<template>
  <AdminPageWrapper title="Low stock" :description="`Products with ${LOW_STOCK_THRESHOLD} units or fewer — reorder before they sell out.`">
    <template #actions><UButton color="neutral" variant="outline" icon="i-lucide-settings" to="/admin/settings/notifications">Alert settings</UButton></template>
    <AdminInventoryStockTable filter="low" />
  </AdminPageWrapper>
</template>
