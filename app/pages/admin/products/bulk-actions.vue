<script setup>
const toast = useToast()
const products = useMockData('products')
const categories = useCategoryOptions()
const selected = ref([])
const action = ref('status')
const value = ref(null)

const actions = [
  { label: 'Change status', value: 'status', icon: 'i-lucide-toggle-right' },
  { label: 'Apply discount', value: 'discount', icon: 'i-lucide-percent' },
  { label: 'Move to category', value: 'category', icon: 'i-lucide-folders' },
  { label: 'Delete products', value: 'delete', icon: 'i-lucide-trash-2' }
]
const statusItems = [{ label: 'Active', value: 'ACTIVE' }, { label: 'Draft', value: 'DRAFT' }, { label: 'Archived', value: 'ARCHIVED' }]
watch(action, () => (value.value = null))

const needsValue = computed(() => action.value !== 'delete')
const ready = computed(() => selected.value.length > 0 && (!needsValue.value || value.value !== null))
const summary = computed(() => actions.find((a) => a.value === action.value)?.label)

const columns = [
  { key: 'title', label: 'Product', primary: true },
  { key: 'category', label: 'Category', hideOnMobile: true },
  { key: 'price', label: 'Price', align: 'right' },
  { key: 'status', label: 'Status' }
]
const confirmDelete = ref(false)
function apply() {
  if (action.value === 'delete' && !confirmDelete.value) return (confirmDelete.value = true)
  const ids = selected.value
  const n = ids.length
  products.value = products.value.flatMap((p) => {
    if (!ids.includes(p.id)) return [p]
    if (action.value === 'delete') return []
    if (action.value === 'status') return [{ ...p, status: value.value }]
    if (action.value === 'category') return [{ ...p, category: value.value }]
    return [{ ...p, discount: value.value, disCountPrice: Math.round(p.price - (p.price * value.value) / 100) }]
  })
  toast.add({ title: `${summary.value} applied to ${n} product${n === 1 ? '' : 's'}`, color: 'success', icon: 'i-lucide-check' })
  selected.value = []
  value.value = null
  confirmDelete.value = false
}
</script>

<template>
  <AdminPageWrapper title="Bulk actions" description="Select products, choose an action, apply it to all of them at once.">
    <AdminDataTable v-model:selected="selected" :columns="columns" :rows="products" selectable :client-page-size="8">
      <template #cell-title="{ row }">
        <div class="flex min-w-0 items-center gap-3">
          <AdminDataThumb :src="row.images?.[0]" :name="row.title" :size="36" />
          <span class="truncate font-medium text-highlighted">{{ row.title }}</span>
        </div>
      </template>
      <template #cell-price="{ row }">{{ formatCurrency(row.disCountPrice) }}</template>
      <template #cell-status="{ row }"><AdminDataStatusBadge :status="row.status" /></template>
    </AdminDataTable>

    <template #aside>
      <AdminFormCard title="Action" description="Applies to the selected products." stacked>
        <UFormField label="What do you want to do?">
          <USelect v-model="action" :items="actions" class="w-full" />
        </UFormField>

        <UFormField v-if="action === 'status'" label="New status"><USelect v-model="value" :items="statusItems" placeholder="Choose status" class="w-full" /></UFormField>
        <UFormField v-else-if="action === 'discount'" label="Discount (%)"><UInputNumber v-model="value" :min="0" :max="100" class="w-full" /></UFormField>
        <UFormField v-else-if="action === 'category'" label="Category"><USelect v-model="value" :items="categories" placeholder="Choose category" class="w-full" /></UFormField>
        <UAlert v-else color="error" variant="subtle" icon="i-lucide-triangle-alert" title="This permanently removes the selected products." />

        <p class="text-sm text-muted">{{ selected.length }} product{{ selected.length === 1 ? '' : 's' }} selected</p>
        <UButton block :color="action === 'delete' ? 'error' : 'primary'" :disabled="!ready" @click="apply">Apply to selected</UButton>
      </AdminFormCard>
    </template>

    <AdminFeedbackConfirmModal v-model:open="confirmDelete" title="Delete selected products?" :description="`${selected.length} product(s) will be permanently removed.`" @confirm="apply" />
  </AdminPageWrapper>
</template>
