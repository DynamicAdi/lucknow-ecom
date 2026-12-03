<script setup>
const toast = useToast()

// TODO: replace with useFetch('/api/products') once the endpoint exists
const rows = useMockData('products')
const route = useRoute()
const search = ref('')
const brand = ref(route.query.brand ? String(route.query.brand) : '')
const category = ref('all')
const status = ref('all')
const selected = ref([])

const categoryNames = useCategoryOptions()
const categoryItems = computed(() => [{ label: 'All categories', value: 'all' }, ...categoryNames.value.map((c) => ({ label: c, value: c }))])
const statusItems = [{ label: 'All statuses', value: 'all' }, { label: 'Active', value: 'ACTIVE' }, { label: 'Draft', value: 'DRAFT' }, { label: 'Archived', value: 'ARCHIVED' }]

const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return rows.value.filter(
    (p) =>
      (!q || p.title.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)) &&
      (category.value === 'all' || p.category === category.value) &&
      (!brand.value || p.brand === brand.value) &&
      (status.value === 'all' || p.status === status.value)
  )
})
const dirty = computed(() => !!search.value || !!brand.value || category.value !== 'all' || status.value !== 'all')
const reset = () => { search.value = ''; brand.value = ''; category.value = 'all'; status.value = 'all' }

const stats = computed(() => ({
  total: rows.value.length,
  active: rows.value.filter((p) => p.status === 'ACTIVE').length,
  draft: rows.value.filter((p) => p.status === 'DRAFT').length,
  out: rows.value.filter((p) => p.type === 'READYMADE' && p.stock === 0).length
}))

const columns = [
  { key: 'title', label: 'Product', primary: true },
  { key: 'category', label: 'Category', hideOnMobile: true },
  { key: 'price', label: 'Price', align: 'right' },
  { key: 'stock', label: 'Stock', align: 'right' },
  { key: 'status', label: 'Status' }
]

const toDelete = ref(null)
const confirmOpen = computed({ get: () => !!toDelete.value, set: (v) => { if (!v) toDelete.value = null } })
function duplicate(row) {
  rows.value = [{ ...JSON.parse(JSON.stringify(row)), id: newId('p'), title: `${row.title} (copy)`, slug: `${row.slug}-copy`, sku: row.sku ? `${row.sku}-COPY` : '', status: 'DRAFT' }, ...rows.value]
  toast.add({ title: 'Product duplicated as a draft', color: 'success' })
}
function remove() {
  rows.value = rows.value.filter((p) => p.id !== toDelete.value.id)
  toast.add({ title: 'Product deleted', color: 'success' })
  toDelete.value = null
}

// --- export / import (CSV) ---
function exportCsv() {
  downloadCsv('products.csv', filtered.value, [
    { key: 'title', label: 'title' }, { key: 'sku', label: 'sku' }, { key: 'category', label: 'category' }, { key: 'brand', label: 'brand' },
    { key: 'price', label: 'price' }, { key: 'discount', label: 'discount' }, { key: 'disCountPrice', label: 'sellingPrice' }, { key: 'stock', label: 'stock' }, { key: 'status', label: 'status' }, { key: 'type', label: 'type' }
  ])
  toast.add({ title: `Exported ${filtered.value.length} products`, color: 'success' })
}
const importOpen = ref(false)
const importRows = ref([])
const importName = ref('')
async function onFile(event) {
  const file = event.target.files?.[0]
  if (!file) return
  importName.value = file.name
  importRows.value = parseCsv(await file.text()).filter((r) => r.title)
}
function downloadTemplate() {
  downloadCsv('products-template.csv', [{ title: 'Sample kurti', sku: 'SK-001', category: 'Kurtis', brand: '', price: 1999, discount: 10, stock: 20 }])
}
function runImport() {
  const added = importRows.value.map((r) => {
    const price = Number(r.price) || 0
    const discount = Number(r.discount) || 0
    return {
      id: newId('p'), slug: r.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'), title: r.title, sku: r.sku || '', category: r.category || null, brand: r.brand || null,
      price, discount, disCountPrice: Math.round(price - (price * discount) / 100), stock: Number(r.stock) || 0,
      status: 'DRAFT', type: 'READYMADE', featured: false, sizes: [], colors: [], images: [], sales: 0, rating: 0, createdAt: new Date().toISOString()
    }
  })
  rows.value = [...added, ...rows.value]
  toast.add({ title: `Imported ${added.length} products as drafts`, color: 'success' })
  importOpen.value = false
  importRows.value = []
}

const menu = (row) => [
  [{ label: 'Edit', icon: 'i-lucide-pencil', to: `/admin/products/${row.id}` }, { label: 'Duplicate', icon: 'i-lucide-copy', onSelect: () => duplicate(row) }, { label: 'View on store', icon: 'i-lucide-external-link', onSelect: () => window.open(`/products/${row.slug}`, '_blank') }],
  [{ label: 'Delete', icon: 'i-lucide-trash-2', color: 'error', onSelect: () => (toDelete.value = row) }]
]
</script>

<template>
  <AdminPageWrapper title="Products" description="Everything in your catalogue, in one place.">
    <template #actions>
      <UButton color="neutral" variant="outline" icon="i-lucide-upload" @click="importOpen = true">Import</UButton>
      <UButton color="neutral" variant="outline" icon="i-lucide-download" @click="exportCsv">Export</UButton>
      <UButton icon="i-lucide-plus" to="/admin/products/new">Add product</UButton>
    </template>

    <template #stats>
      <AdminDataStatsGrid>
        <AdminDataStatCard label="Total products" :value="stats.total" icon="i-lucide-package" />
        <AdminDataStatCard label="Active" :value="stats.active" icon="i-lucide-circle-check" tone="success" />
        <AdminDataStatCard label="Drafts" :value="stats.draft" icon="i-lucide-file-pen-line" tone="neutral" />
        <AdminDataStatCard label="Out of stock" :value="stats.out" icon="i-lucide-package-x" tone="error" />
      </AdminDataStatsGrid>
    </template>

    <AdminDataTable v-model:selected="selected" :columns="columns" :rows="filtered" selectable :client-page-size="8"
      empty-title="No products match" empty-description="Try a different search or clear the filters.">
      <template #toolbar>
        <AdminDataFilterBar v-model="search" placeholder="Search by name or SKU" :dirty="dirty" @reset="reset">
          <template #filters>
            <USelect v-model="category" :items="categoryItems" class="w-44" />
            <USelect v-model="status" :items="statusItems" class="w-40" />
            <UBadge v-if="brand" color="primary" variant="subtle" class="cursor-pointer" @click="brand = ''">Brand: {{ brand }} ✕</UBadge>
          </template>
        </AdminDataFilterBar>
      </template>

      <template #bulk>
        <UButton size="sm" color="neutral" variant="outline" to="/admin/products/bulk-actions">Bulk actions</UButton>
      </template>

      <template #cell-title="{ row }">
        <div class="flex min-w-0 items-center gap-3">
          <AdminDataThumb :src="row.images?.[0]" :name="row.title" />
          <div class="min-w-0">
            <NuxtLink :to="`/admin/products/${row.id}`" class="block truncate font-medium text-highlighted hover:text-primary">{{ row.title }}</NuxtLink>
            <p class="truncate text-xs text-muted">{{ row.sku }} · {{ row.type === 'CUSTOM' ? 'Made to measure' : 'Ready-made' }}</p>
          </div>
        </div>
      </template>
      <template #cell-price="{ row }">
        <span class="font-medium text-highlighted">{{ formatCurrency(row.disCountPrice) }}</span>
        <span v-if="row.discount" class="ml-1 text-xs text-muted line-through">{{ formatCurrency(row.price) }}</span>
      </template>
      <template #cell-stock="{ row }">
        <span v-if="row.type === 'CUSTOM'" class="text-muted">—</span>
        <span v-else :class="row.stock === 0 ? 'text-error' : row.stock <= 10 ? 'text-warning' : ''">{{ row.stock }}</span>
      </template>
      <template #cell-status="{ row }"><AdminDataStatusBadge :status="row.status" /></template>
      <template #actions="{ row }"><AdminDataRowActions :items="menu(row)" /></template>
    </AdminDataTable>

    <AdminFormModal v-model:open="importOpen" title="Import products" description="Upload a CSV with the columns title, sku, category, brand, price, discount, stock. Products are added as drafts."
      :submit-label="`Import ${importRows.length || ''} products`" @submit="importRows.length ? runImport() : toast.add({ title: 'Choose a CSV file first', color: 'warning' })">
      <input type="file" accept=".csv,text/csv" class="block w-full text-sm file:mr-3 file:rounded-md file:border-0 file:bg-elevated file:px-3 file:py-2 file:text-sm file:font-medium hover:file:bg-accented" @change="onFile">
      <p v-if="importName" class="text-sm text-muted">{{ importName }} · {{ importRows.length }} valid rows</p>
      <ul v-if="importRows.length" class="divide-y divide-default rounded-lg border border-default text-sm">
        <li v-for="(r, i) in importRows.slice(0, 4)" :key="i" class="flex justify-between gap-3 px-3 py-2"><span class="truncate">{{ r.title }}</span><span class="text-muted">{{ r.price ? formatCurrency(r.price) : '—' }}</span></li>
      </ul>
      <UButton size="sm" color="neutral" variant="link" icon="i-lucide-download" @click="downloadTemplate">Download a template</UButton>
    </AdminFormModal>

    <AdminFeedbackConfirmModal v-model:open="confirmOpen" title="Delete this product?"
      :description="`“${toDelete?.title}” will be removed from the catalogue.`" @confirm="remove" />
  </AdminPageWrapper>
</template>
