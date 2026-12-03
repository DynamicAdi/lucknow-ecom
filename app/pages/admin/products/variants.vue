<script setup>
const toast = useToast()
const products = useMockData('products')
// One row per size × colour; products with saved variants use those. TODO: replace with useFetch('/api/products/variants')
const buildRows = () =>
  products.value.filter((p) => p.type === 'READYMADE').flatMap((p) =>
    p.variants?.length
      ? p.variants.map((v) => ({ id: `${p.id}-${v.sku}`, product: p.title, sku: v.sku, size: v.size, color: v.color, price: v.price || p.disCountPrice, stock: Number(v.stock) || 0 }))
      : p.sizes.flatMap((size) => p.colors.map((color) => ({ id: `${p.id}-${size}-${color}`.toLowerCase().replace(/\s+/g, '-'), product: p.title, sku: `${p.sku}-${size}-${color.slice(0, 3)}`.toUpperCase(), size, color, price: p.disCountPrice, stock: p.stock === 0 ? 0 : (size.length * 7 + color.length * 3) % 30 })))
  )
const rows = ref(buildRows())
const baseline = JSON.stringify(rows.value.map((r) => r.stock))
const search = ref('')
const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return q ? rows.value.filter((v) => `${v.product} ${v.sku} ${v.color}`.toLowerCase().includes(q)) : rows.value
})
const dirty = computed(() => JSON.stringify(rows.value.map((r) => r.stock)) !== baseline)

const columns = [
  { key: 'product', label: 'Product', primary: true },
  { key: 'sku', label: 'SKU', hideOnMobile: true },
  { key: 'size', label: 'Size' },
  { key: 'color', label: 'Colour' },
  { key: 'price', label: 'Price', align: 'right' },
  { key: 'stock', label: 'Stock', align: 'right' }
]
const save = () => toast.add({ title: 'Stock updated', description: 'Demo only — connect the inventory API to persist.', color: 'success' })
</script>

<template>
  <AdminPageWrapper title="Product variants" description="Every size and colour combination, with its own stock level.">
    <template #actions>
      <UButton icon="i-lucide-save" :disabled="!dirty" @click="save">Save stock</UButton>
    </template>

    <AdminDataTable :columns="columns" :rows="filtered" :client-page-size="10" empty-title="No variants found">
      <template #toolbar>
        <AdminDataFilterBar v-model="search" placeholder="Search product, SKU or colour" :dirty="!!search" @reset="search = ''" />
      </template>
      <template #cell-sku="{ value }"><code class="text-xs text-muted">{{ value }}</code></template>
      <template #cell-price="{ value }">{{ formatCurrency(value) }}</template>
      <template #cell-stock="{ row }">
        <UInput v-model.number="row.stock" type="number" min="0" size="sm" class="ml-auto w-24" :aria-label="`Stock for ${row.sku}`" />
      </template>
    </AdminDataTable>
  </AdminPageWrapper>
</template>
