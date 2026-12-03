<script setup>
/**
 * AdminInventoryStockTable — stock levels table, reused by Stock Overview / Low Stock / Out of Stock.
 * Props: filter ("all" | "low" | "out"). Rows come from the shared products store; "Adjust" opens a quick-adjust popup.
 */
import { LOW_STOCK_THRESHOLD } from '~/data/inventory'
// TODO: replace the products store with useFetch('/api/inventory')

const props = defineProps({ filter: { type: String, default: 'all' } })
const products = useMockData('products')
const { apply } = useStockAdjust()
const search = ref('')

const all = computed(() =>
  products.value.filter((p) => p.type === 'READYMADE').map((p) => {
    const threshold = p.lowStockThreshold ?? LOW_STOCK_THRESHOLD
    return {
      id: p.id, title: p.title, sku: p.sku, category: p.category, stock: p.stock, reserved: Math.min(p.stock, Math.round((p.sales || 0) / 40)),
      status: p.stock === 0 ? 'OUT_OF_STOCK' : p.stock <= threshold ? 'LOW_STOCK' : 'IN_STOCK'
    }
  })
)
const rows = computed(() => {
  const q = search.value.trim().toLowerCase()
  return all.value.filter((r) => {
    if (props.filter === 'low' && r.status !== 'LOW_STOCK') return false
    if (props.filter === 'out' && r.status !== 'OUT_OF_STOCK') return false
    return !q || `${r.title} ${r.sku}`.toLowerCase().includes(q)
  })
})

const columns = [
  { key: 'title', label: 'Product', primary: true },
  { key: 'sku', label: 'SKU', hideOnMobile: true },
  { key: 'stock', label: 'On hand', align: 'right' },
  { key: 'reserved', label: 'Reserved', align: 'right', hideOnMobile: true },
  { key: 'status', label: 'Status' }
]
const emptyText = { all: 'No stock records', low: 'Nothing is running low', out: 'Everything is in stock' }

// quick adjust popup
const open = ref(false)
const form = reactive({ productId: null, title: '', mode: 'add', quantity: 1, reason: 'Restock' })
const modeItems = [{ label: 'Add stock', value: 'add' }, { label: 'Remove stock', value: 'remove' }, { label: 'Set exact count', value: 'set' }]
const reasons = ['Restock', 'Damaged', 'Lost', 'Returned', 'Sample / gift', 'Stock count correction']
function openAdjust(row) { Object.assign(form, { productId: row.id, title: row.title, mode: 'add', quantity: 1, reason: 'Restock' }); open.value = true }
function submit() { if (apply(form)) open.value = false }
defineExpose({ rows })
</script>

<template>
  <div>
    <AdminDataTable :columns="columns" :rows="rows" :client-page-size="10" :empty-title="emptyText[filter]" empty-icon="i-lucide-warehouse">
      <template #toolbar>
        <AdminDataFilterBar v-model="search" placeholder="Search product or SKU" :dirty="!!search" @reset="search = ''">
          <template #actions><slot name="toolbar-actions" /></template>
        </AdminDataFilterBar>
      </template>
      <template #cell-title="{ value }"><span class="font-medium text-highlighted">{{ value }}</span></template>
      <template #cell-sku="{ value }"><code class="text-xs text-muted">{{ value }}</code></template>
      <template #cell-stock="{ row }">
        <span :class="['font-medium', row.status === 'OUT_OF_STOCK' ? 'text-error' : row.status === 'LOW_STOCK' ? 'text-warning' : 'text-highlighted']">{{ row.stock }}</span>
      </template>
      <template #cell-status="{ value }"><AdminDataStatusBadge :status="value" /></template>
      <template #actions="{ row }"><UButton size="sm" color="neutral" variant="outline" @click="openAdjust(row)">Adjust</UButton></template>
    </AdminDataTable>

    <AdminFormModal v-model:open="open" title="Adjust stock" :description="form.title" submit-label="Update stock" @submit="submit">
      <UFormField label="Type"><USelect v-model="form.mode" :items="modeItems" class="w-full" /></UFormField>
      <UFormField :label="form.mode === 'set' ? 'New count' : 'Quantity'"><UInputNumber v-model="form.quantity" :min="0" class="w-full" /></UFormField>
      <UFormField label="Reason"><USelect v-model="form.reason" :items="reasons" class="w-full" /></UFormField>
    </AdminFormModal>
  </div>
</template>
