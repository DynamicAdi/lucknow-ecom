<script setup>
// Recorded adjustments update the product's stock and appear in the log below.
const products = useMockData('products')
const adjustments = useMockData('adjustments')
const { apply } = useStockAdjust()
const toast = useToast()

const form = reactive({ productId: null, mode: 'add', quantity: 1, reason: null, note: '' })
const productItems = computed(() => products.value.filter((p) => p.type === 'READYMADE').map((p) => ({ label: `${p.title} (${p.stock} on hand)`, value: p.id })))
const modeItems = [{ label: 'Add stock', value: 'add' }, { label: 'Remove stock', value: 'remove' }, { label: 'Set exact count', value: 'set' }]
const reasonItems = ['Restock', 'Damaged', 'Lost', 'Returned', 'Sample / gift', 'Stock count correction']
const valid = computed(() => form.productId && form.reason && form.quantity >= 0)

function submit() {
  if (!valid.value) return toast.add({ title: 'Choose a product and a reason', color: 'warning' })
  if (apply(form)) Object.assign(form, { productId: null, quantity: 1, reason: null, note: '' })
}
const columns = [
  { key: 'product', label: 'Product', primary: true },
  { key: 'change', label: 'Change', align: 'right' },
  { key: 'reason', label: 'Reason', hideOnMobile: true },
  { key: 'createdAt', label: 'When' }
]
</script>

<template>
  <AdminPageWrapper title="Stock adjustments" description="Record restocks, damages and corrections.">
    <template #actions><UButton color="neutral" variant="outline" icon="i-lucide-download" @click="downloadCsv('stock-adjustments.csv', adjustments)">Export log</UButton></template>

    <AdminDataTable :columns="columns" :rows="adjustments" :client-page-size="8" empty-title="No adjustments yet">
      <template #toolbar><p class="text-sm font-medium text-highlighted">Recent adjustments</p></template>
      <template #cell-product="{ row }">
        <p class="font-medium text-highlighted">{{ row.product }}</p>
        <p class="text-xs text-muted">{{ row.sku }}</p>
      </template>
      <template #cell-change="{ value }"><span :class="value > 0 ? 'text-success' : value < 0 ? 'text-error' : 'text-muted'">{{ value > 0 ? '+' : '' }}{{ value }}</span></template>
      <template #cell-createdAt="{ value }">{{ formatDateTime(value) }}</template>
    </AdminDataTable>

    <template #aside>
      <AdminFormCard title="New adjustment" stacked>
        <UFormField label="Product" required><USelect v-model="form.productId" :items="productItems" placeholder="Choose product" class="w-full" /></UFormField>
        <UFormField label="Type"><USelect v-model="form.mode" :items="modeItems" class="w-full" /></UFormField>
        <UFormField :label="form.mode === 'set' ? 'New count' : 'Quantity'"><UInputNumber v-model="form.quantity" :min="0" class="w-full" /></UFormField>
        <UFormField label="Reason" required><USelect v-model="form.reason" :items="reasonItems" placeholder="Choose reason" class="w-full" /></UFormField>
        <UFormField label="Note"><UTextarea v-model="form.note" :rows="2" class="w-full" /></UFormField>
        <UButton block :disabled="!valid" @click="submit">Record adjustment</UButton>
      </AdminFormCard>
    </template>
  </AdminPageWrapper>
</template>
