<script setup>
const toast = useToast()
const products = useMockData('products')
// TODO: persist the featured list via the products API
const featuredIds = ref(products.value.filter((p) => p.featured).map((p) => p.id))
const setFeatured = (id, value) => (products.value = products.value.map((p) => (p.id === id ? { ...p, featured: value } : p)))
const featured = computed(() => featuredIds.value.map((id) => products.value.find((p) => p.id === id)).filter(Boolean))
const candidates = computed(() =>
  products.value.filter((p) => p.status === 'ACTIVE' && !featuredIds.value.includes(p.id)).map((p) => ({ label: p.title, value: p.id }))
)
const toAdd = ref(null)

function add() {
  if (!toAdd.value) return
  featuredIds.value.push(toAdd.value)
  setFeatured(toAdd.value, true)
  toAdd.value = null
}
function remove(id) {
  featuredIds.value = featuredIds.value.filter((x) => x !== id)
  setFeatured(id, false)
}
function move(index, step) {
  const list = [...featuredIds.value]
  const target = index + step
  if (target < 0 || target >= list.length) return
  ;[list[index], list[target]] = [list[target], list[index]]
  featuredIds.value = list
}
</script>

<template>
  <AdminPageWrapper title="Featured products" description="These appear on the storefront homepage, in this order." width="wide">
    <template #actions>
      <UButton icon="i-lucide-save" @click="toast.add({ title: 'Order saved', color: 'success' })">Save order</UButton>
    </template>

    <AdminPageSection title="Add a product" description="Only active products can be featured.">
      <div class="flex flex-col gap-2 sm:flex-row">
        <USelect v-model="toAdd" :items="candidates" placeholder="Choose a product" class="w-full sm:max-w-md" />
        <UButton icon="i-lucide-plus" :disabled="!toAdd" @click="add">Feature</UButton>
      </div>
    </AdminPageSection>

    <AdminPageSection :title="`Featured now (${featured.length})`" flush>
      <ul v-if="featured.length" class="divide-y divide-default">
        <li v-for="(p, i) in featured" :key="p.id" class="flex items-center gap-3 px-4 py-3 sm:px-5">
          <span class="w-5 text-sm text-muted">{{ i + 1 }}</span>
          <AdminDataThumb :src="p.images?.[0]" :name="p.title" :size="44" />
          <div class="min-w-0 flex-1">
            <p class="truncate text-sm font-medium text-highlighted">{{ p.title }}</p>
            <p class="text-xs text-muted">{{ p.category }} · {{ formatCurrency(p.disCountPrice) }}</p>
          </div>
          <div class="flex shrink-0 items-center gap-1">
            <UButton icon="i-lucide-arrow-up" color="neutral" variant="ghost" size="sm" :disabled="i === 0" aria-label="Move up" @click="move(i, -1)" />
            <UButton icon="i-lucide-arrow-down" color="neutral" variant="ghost" size="sm" :disabled="i === featured.length - 1" aria-label="Move down" @click="move(i, 1)" />
            <UButton icon="i-lucide-x" color="error" variant="ghost" size="sm" aria-label="Remove from featured" @click="remove(p.id)" />
          </div>
        </li>
      </ul>
      <AdminFeedbackEmptyState v-else title="No featured products" description="Pick a product above to feature it." icon="i-lucide-star" />
    </AdminPageSection>
  </AdminPageWrapper>
</template>
