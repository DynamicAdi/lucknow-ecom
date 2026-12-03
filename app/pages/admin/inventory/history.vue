<script setup>
import { history as seedHistory } from '~/data/inventory'
// Real adjustments from this session first, then the sample sales/returns history.
const adjustments = useMockData('adjustments')
const history = computed(() => [
  ...adjustments.value.map((a) => ({ id: a.id, type: a.change >= 0 ? 'restock' : 'damage', icon: a.change >= 0 ? 'i-lucide-package-plus' : 'i-lucide-triangle-alert', tone: a.change >= 0 ? 'success' : 'warning', title: `${a.change > 0 ? '+' : ''}${a.change} ${a.product}`, description: `${a.reason} · by ${a.by}`, time: formatDateTime(a.createdAt) })),
  ...seedHistory.filter((h) => ['sale', 'return'].includes(h.type))
])
const filter = ref('all')
const items = computed(() => (filter.value === 'all' ? history.value : history.value.filter((h) => h.type === filter.value)))
const filters = [{ label: 'All', value: 'all' }, { label: 'Sales', value: 'sale' }, { label: 'Restocks', value: 'restock' }, { label: 'Returns', value: 'return' }, { label: 'Damages', value: 'damage' }]
</script>

<template>
  <AdminPageWrapper title="Inventory history" description="Every change to stock levels, newest first." width="wide">
    <div class="flex flex-wrap gap-2">
      <UButton v-for="f in filters" :key="f.value" size="sm" :variant="filter === f.value ? 'solid' : 'outline'" :color="filter === f.value ? 'primary' : 'neutral'" @click="filter = f.value">{{ f.label }}</UButton>
    </div>
    <AdminPageSection>
      <AdminWidgetsActivityFeed v-if="items.length" :items="items" />
      <AdminFeedbackEmptyState v-else title="No history for this filter" />
    </AdminPageSection>
  </AdminPageWrapper>
</template>
