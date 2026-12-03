<script setup>
// Customisable (made-to-order) products — the ones customers personalise on the storefront.
const toast = useToast()
const { items, duplicate, askDelete, confirmOpen, toDelete, remove } = useMockCrud('products', () => ({}), { label: 'Product' })

const rows = computed(() => items.value.filter((p) => p.type === 'CUSTOM'))
const search = ref('')
const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return q ? rows.value.filter((p) => `${p.title} ${p.sku}`.toLowerCase().includes(q)) : rows.value
})
const groupCount = computed(() => rows.value.reduce((s, p) => s + (p.customizations?.length ?? 0), 0))
const avgLead = computed(() => (rows.value.length ? Math.round(rows.value.reduce((s, p) => s + (p.leadTimeDays || 0), 0) / rows.value.length) : 0))

const columns = [
  { key: 'title', label: 'Product', primary: true },
  { key: 'customizations', label: 'Customisation options', hideOnMobile: true },
  { key: 'price', label: 'From', align: 'right' },
  { key: 'leadTimeDays', label: 'Lead time', hideOnMobile: true },
  { key: 'status', label: 'Status' }
]
const menu = (row) => [
  [{ label: 'Edit', icon: 'i-lucide-pencil', to: `/admin/products/customizable/${row.id}` }, { label: 'Duplicate', icon: 'i-lucide-copy', onSelect: () => duplicate(row) }],
  [{ label: 'Delete', icon: 'i-lucide-trash-2', color: 'error', onSelect: () => askDelete(row) }]
]
</script>

<template>
  <AdminPageWrapper title="Customizable products" description="Products customers personalise — design, colour, fabric, text and measurements.">
    <template #actions><UButton icon="i-lucide-plus" to="/admin/products/customizable/new">New customisable product</UButton></template>

    <template #stats>
      <AdminDataStatsGrid :cols="3">
        <AdminDataStatCard label="Customisable products" :value="rows.length" icon="i-lucide-palette" />
        <AdminDataStatCard label="Option groups" :value="groupCount" icon="i-lucide-list-tree" tone="info" />
        <AdminDataStatCard label="Avg. lead time" :value="`${avgLead} days`" icon="i-lucide-clock" tone="warning" />
      </AdminDataStatsGrid>
    </template>

    <AdminDataTable :columns="columns" :rows="filtered" :client-page-size="8" empty-title="No customisable products yet"
      empty-description="Create a product customers can personalise." empty-icon="i-lucide-palette"
      @row-click="(row) => navigateTo(`/admin/products/customizable/${row.id}`)">
      <template #empty>
        <AdminFeedbackEmptyState title="No customisable products yet" description="Create a product customers can personalise." icon="i-lucide-palette">
          <UButton to="/admin/products/customizable/new">Create one</UButton>
        </AdminFeedbackEmptyState>
      </template>
      <template #toolbar><AdminDataFilterBar v-model="search" placeholder="Search customisable products" :dirty="!!search" @reset="search = ''" /></template>
      <template #cell-title="{ row }">
        <div class="flex min-w-0 items-center gap-3">
          <AdminDataThumb :src="row.images?.[0]" :name="row.title" />
          <div class="min-w-0"><p class="truncate font-medium text-highlighted">{{ row.title }}</p><p class="truncate text-xs text-muted">{{ row.sku }}</p></div>
        </div>
      </template>
      <template #cell-customizations="{ row }">
        <div class="flex max-w-sm flex-wrap items-center gap-1">
          <UBadge v-for="g in (row.customizations ?? []).slice(0, 4)" :key="g.id" color="neutral" variant="subtle" size="sm">{{ g.title }}</UBadge>
          <span v-if="(row.customizations?.length ?? 0) > 4" class="text-xs text-muted">+{{ row.customizations.length - 4 }}</span>
          <span v-if="!row.customizations?.length" class="text-xs text-muted">None yet</span>
        </div>
      </template>
      <template #cell-price="{ row }">{{ formatCurrency(row.disCountPrice) }}</template>
      <template #cell-leadTimeDays="{ value }">{{ value ? `${value} days` : '—' }}</template>
      <template #cell-status="{ value }"><AdminDataStatusBadge :status="value" /></template>
      <template #actions="{ row }"><AdminDataRowActions :items="menu(row)" /></template>
    </AdminDataTable>

    <AdminFeedbackConfirmModal v-model:open="confirmOpen" title="Delete this product?" :description="`“${toDelete?.title}” and its customisation options will be removed.`" @confirm="remove" />
  </AdminPageWrapper>
</template>
