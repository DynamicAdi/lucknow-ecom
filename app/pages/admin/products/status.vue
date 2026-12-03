<script setup>
// TODO: replace with useFetch('/api/products') and PUT the new status on change
const rows = useMockData('products')
const columns = [
  { key: 'ACTIVE', title: 'Active', hint: 'Visible and purchasable', icon: 'i-lucide-circle-check', tone: 'text-success' },
  { key: 'DRAFT', title: 'Draft', hint: 'Hidden — still being prepared', icon: 'i-lucide-file-pen-line', tone: 'text-muted' },
  { key: 'ARCHIVED', title: 'Archived', hint: 'Hidden — kept for records', icon: 'i-lucide-archive', tone: 'text-warning' }
]
const inStatus = (status) => rows.value.filter((p) => p.status === status)
const moveItems = (product) =>
  columns.filter((c) => c.key !== product.status).map((c) => ({ label: `Move to ${c.title}`, icon: c.icon, onSelect: () => (rows.value = rows.value.map((p) => (p.id === product.id ? { ...p, status: c.key } : p))) }))
</script>

<template>
  <AdminPageWrapper title="Product status" description="See what's live, what's in draft and what's archived — and move products between them.">
    <div class="grid gap-6 lg:grid-cols-3">
      <AdminPageSection v-for="col in columns" :key="col.key" flush>
        <template #header>
          <div class="flex items-center gap-2">
            <UIcon :name="col.icon" :class="['size-5', col.tone]" />
            <div>
              <h2 class="text-sm font-semibold text-highlighted">{{ col.title }} <span class="font-normal text-muted">· {{ inStatus(col.key).length }}</span></h2>
              <p class="text-xs text-muted">{{ col.hint }}</p>
            </div>
          </div>
        </template>
        <ul v-if="inStatus(col.key).length" class="divide-y divide-default">
          <li v-for="p in inStatus(col.key)" :key="p.id" class="flex items-center gap-3 px-4 py-3">
            <AdminDataThumb :src="p.images?.[0]" :name="p.title" :size="36" />
            <div class="min-w-0 flex-1">
              <NuxtLink :to="`/admin/products/${p.id}`" class="block truncate text-sm font-medium text-highlighted hover:text-primary">{{ p.title }}</NuxtLink>
              <p class="text-xs text-muted">{{ formatCurrency(p.disCountPrice) }}</p>
            </div>
            <AdminDataRowActions :items="moveItems(p)" />
          </li>
        </ul>
        <AdminFeedbackEmptyState v-else title="Nothing here" icon="i-lucide-inbox" />
      </AdminPageSection>
    </div>
  </AdminPageWrapper>
</template>
