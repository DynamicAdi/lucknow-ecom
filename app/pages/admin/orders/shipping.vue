<script setup>
import { shipments } from '~/data/orders'
// TODO: replace with useFetch('/api/shipments')
const steps = ['PACKED', 'SHIPPED', 'IN_TRANSIT', 'OUT_FOR_DELIVERY', 'DELIVERED']
const tracking = ref(null)
const trackOpen = computed({ get: () => !!tracking.value, set: (v) => { if (!v) tracking.value = null } })
const stepIndex = (status) => steps.indexOf(status)
const progress = (status) => ((steps.indexOf(status) + 1) / steps.length) * 100

const search = ref('')
const rows = computed(() => {
  const q = search.value.trim().toLowerCase()
  return q ? shipments.filter((s) => `${s.order} ${s.customer} ${s.tracking} ${s.carrier}`.toLowerCase().includes(q)) : shipments
})
const count = (s) => shipments.filter((x) => x.status === s).length

const columns = [
  { key: 'order', label: 'Order', primary: true },
  { key: 'customer', label: 'Customer', hideOnMobile: true },
  { key: 'carrier', label: 'Carrier' },
  { key: 'tracking', label: 'Tracking no.', hideOnMobile: true },
  { key: 'status', label: 'Progress' },
  { key: 'eta', label: 'ETA', hideOnMobile: true }
]
</script>

<template>
  <AdminPageWrapper title="Shipping & tracking" description="Where every parcel is right now.">
    <template #stats>
      <AdminDataStatsGrid>
        <AdminDataStatCard label="Shipments" :value="shipments.length" icon="i-lucide-truck" />
        <AdminDataStatCard label="In transit" :value="count('IN_TRANSIT') + count('SHIPPED')" icon="i-lucide-route" tone="info" />
        <AdminDataStatCard label="Out for delivery" :value="count('OUT_FOR_DELIVERY')" icon="i-lucide-package-open" tone="warning" />
        <AdminDataStatCard label="Delivered" :value="count('DELIVERED')" icon="i-lucide-circle-check" tone="success" />
      </AdminDataStatsGrid>
    </template>

    <AdminDataTable :columns="columns" :rows="rows" :client-page-size="10" empty-title="No shipments" empty-icon="i-lucide-truck">
      <template #toolbar>
        <AdminDataFilterBar v-model="search" placeholder="Search order, customer or tracking no." :dirty="!!search" @reset="search = ''" />
      </template>
      <template #cell-order="{ row }">
        <NuxtLink :to="`/admin/orders/${row.order}`" class="font-medium text-highlighted hover:text-primary">{{ row.order }}</NuxtLink>
        <p class="text-xs text-muted">{{ row.city }}</p>
      </template>
      <template #cell-tracking="{ value }"><code class="text-xs">{{ value }}</code></template>
      <template #cell-status="{ row }">
        <div class="min-w-36 space-y-1.5">
          <AdminDataStatusBadge :status="row.status" size="sm" />
          <div class="h-1 overflow-hidden rounded-full bg-elevated"><div class="h-full rounded-full bg-primary" :style="{ width: `${progress(row.status)}%` }" /></div>
        </div>
      </template>
      <template #cell-eta="{ value }">{{ formatDate(value) }}</template>
      <template #actions="{ row }"><UButton size="sm" color="neutral" variant="outline" icon="i-lucide-map-pin" @click="tracking = row">Track</UButton></template>
    </AdminDataTable>

    <AdminFormModal v-model:open="trackOpen" :title="`Track ${tracking?.order ?? ''}`" :description="tracking ? `${tracking.carrier} · ${tracking.tracking}` : ''" hide-footer>
      <ol v-if="tracking" class="space-y-4">
        <li v-for="(step, i) in steps" :key="step" class="flex items-start gap-3">
          <span :class="['mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-xs', i <= stepIndex(tracking.status) ? 'bg-primary text-inverted' : 'bg-elevated text-muted']"><UIcon :name="i <= stepIndex(tracking.status) ? 'i-lucide-check' : 'i-lucide-circle'" class="size-3.5" /></span>
          <div><p :class="['text-sm font-medium', i <= stepIndex(tracking.status) ? 'text-highlighted' : 'text-muted']">{{ humanize(step) }}</p><p v-if="i === stepIndex(tracking.status)" class="text-xs text-muted">Latest update · {{ tracking.city }}</p></div>
        </li>
      </ol>
      <p v-if="tracking" class="rounded-lg bg-elevated/50 p-3 text-sm text-muted">Delivering to {{ tracking.customer }} in {{ tracking.city }} · ETA {{ formatDate(tracking.eta) }}</p>
      <div class="flex justify-end"><UButton color="neutral" variant="outline" @click="trackOpen = false">Close</UButton></div>
    </AdminFormModal>
  </AdminPageWrapper>
</template>
