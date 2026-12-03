<script setup>
// Nested route: /admin/collections/:id — the products inside one collection.
const route = useRoute()
const toast = useToast()
const products = useMockData('products')
const collections = useMockData('collections')
const collection = computed(() => collections.value.find((c) => c.id === route.params.id) ?? null)
const members = computed(() => (collection.value?.productIds ?? []).map((id) => products.value.find((p) => p.id === id)).filter(Boolean))

const patch = (changes) => (collections.value = collections.value.map((c) => (c.id === route.params.id ? { ...c, ...changes, updatedAt: new Date().toISOString() } : c)))
function removeProduct(id) {
  patch({ productIds: collection.value.productIds.filter((x) => x !== id) })
  toast.add({ title: 'Removed from collection', color: 'success' })
}
function move(i, step) {
  const t = i + step
  const ids = [...collection.value.productIds]
  if (t < 0 || t >= ids.length) return
  ;[ids[i], ids[t]] = [ids[t], ids[i]]
  patch({ productIds: ids })
}

// --- add products modal ---
const addOpen = ref(false)
const picked = ref([])
const search = ref('')
const available = computed(() => {
  const q = search.value.trim().toLowerCase()
  return products.value.filter((p) => !collection.value.productIds.includes(p.id) && (!q || `${p.title} ${p.sku}`.toLowerCase().includes(q)))
})
const togglePick = (id) => (picked.value = picked.value.includes(id) ? picked.value.filter((x) => x !== id) : [...picked.value, id])
function openAdd() { picked.value = []; search.value = ''; addOpen.value = true }
function addPicked() {
  if (!picked.value.length) return toast.add({ title: 'Pick at least one product', color: 'warning' })
  patch({ productIds: [...collection.value.productIds, ...picked.value] })
  toast.add({ title: `${picked.value.length} product${picked.value.length === 1 ? '' : 's'} added`, color: 'success', icon: 'i-lucide-check' })
  addOpen.value = false
}

// --- edit details / delete ---
const editOpen = ref(false)
const form = reactive({ name: '', description: '', status: 'DRAFT' })
const statusItems = [{ label: 'Draft', value: 'DRAFT' }, { label: 'Scheduled', value: 'SCHEDULED' }, { label: 'Live', value: 'LIVE' }]
function openEdit() { Object.assign(form, { name: collection.value.name, description: collection.value.description, status: collection.value.status }); editOpen.value = true }
function saveDetails() {
  if (!form.name.trim()) return toast.add({ title: 'Please give the collection a name', color: 'warning' })
  patch({ ...form })
  editOpen.value = false
  toast.add({ title: 'Collection updated', color: 'success' })
}
const deleteOpen = ref(false)
async function deleteCollection() {
  collections.value = collections.value.filter((c) => c.id !== route.params.id)
  toast.add({ title: 'Collection deleted', color: 'success' })
  await navigateTo('/admin/collections')
}
const value = computed(() => members.value.reduce((s, p) => s + p.disCountPrice, 0))
</script>

<template>
  <AdminPageWrapper :title="collection?.name ?? 'Collection not found'" :description="collection?.description" :breadcrumb-label="collection?.name ?? 'Not found'">
    <AdminPageSection v-if="!collection">
      <AdminFeedbackEmptyState title="We couldn't find that collection" icon="i-lucide-layers"><UButton to="/admin/collections">Back to collections</UButton></AdminFeedbackEmptyState>
    </AdminPageSection>


    <template v-if="collection" #actions>
      <AdminDataStatusBadge :status="collection.status" size="lg" />
      <UButton color="neutral" variant="outline" icon="i-lucide-pencil" @click="openEdit">Edit details</UButton>
      <UButton icon="i-lucide-plus" @click="openAdd">Add products</UButton>
    </template>

    <template v-if="collection" #stats>
      <AdminDataStatsGrid :cols="3">
        <AdminDataStatCard label="Products" :value="members.length" icon="i-lucide-shirt" />
        <AdminDataStatCard label="Combined price" :value="formatCurrency(value)" hint="Sum of selling prices" icon="i-lucide-indian-rupee" tone="info" />
        <AdminDataStatCard label="Last updated" :value="formatDate(collection.updatedAt)" icon="i-lucide-calendar" tone="neutral" />
      </AdminDataStatsGrid>
    </template>

    <template v-if="collection">
      <AdminPageSection v-if="!members.length"><AdminFeedbackEmptyState title="No products in this collection" description="Add products to start building it." icon="i-lucide-shirt"><UButton icon="i-lucide-plus" @click="openAdd">Add products</UButton></AdminFeedbackEmptyState></AdminPageSection>

      <div v-else class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <article v-for="(p, i) in members" :key="p.id" class="flex flex-col overflow-hidden rounded-xl border border-default bg-default">
          <div class="relative flex h-36 items-center justify-center bg-elevated/50">
            <img v-if="p.images?.[0]" :src="p.images[0]" :alt="p.title" class="size-full object-cover">
            <AdminDataThumb v-else :name="p.title" :size="64" />
            <span class="absolute left-2 top-2 rounded bg-default/90 px-1.5 py-0.5 text-xs text-muted">{{ i + 1 }}</span>
          </div>
          <div class="flex flex-1 flex-col gap-1 p-4">
            <NuxtLink :to="`/admin/products/${p.id}`" class="line-clamp-2 text-sm font-medium text-highlighted hover:text-primary">{{ p.title }}</NuxtLink>
            <p class="text-xs text-muted">{{ p.category }} · {{ formatCurrency(p.disCountPrice) }}</p>
            <div class="mt-auto flex items-center justify-between pt-3">
              <AdminDataStatusBadge :status="p.status" size="sm" />
              <div class="flex">
                <UButton icon="i-lucide-arrow-left" color="neutral" variant="ghost" size="xs" :disabled="i === 0" aria-label="Move earlier" @click="move(i, -1)" />
                <UButton icon="i-lucide-arrow-right" color="neutral" variant="ghost" size="xs" :disabled="i === members.length - 1" aria-label="Move later" @click="move(i, 1)" />
                <UButton icon="i-lucide-x" color="error" variant="ghost" size="xs" aria-label="Remove from collection" @click="removeProduct(p.id)" />
              </div>
            </div>
          </div>
        </article>
      </div>

      <div class="flex justify-end"><UButton color="error" variant="ghost" icon="i-lucide-trash-2" @click="deleteOpen = true">Delete collection</UButton></div>
    </template>

    <AdminFormModal v-model:open="addOpen" title="Add products" description="Choose products to put in this collection." size="lg" :submit-label="`Add ${picked.length || ''} selected`" @submit="addPicked">
      <UInput v-model="search" icon="i-lucide-search" placeholder="Search products" class="w-full" />
      <ul class="max-h-80 divide-y divide-default overflow-y-auto rounded-lg border border-default">
        <li v-for="p in available" :key="p.id">
          <label class="flex cursor-pointer items-center gap-3 px-3 py-2 hover:bg-elevated/50">
            <UCheckbox :model-value="picked.includes(p.id)" @update:model-value="togglePick(p.id)" />
            <AdminDataThumb :src="p.images?.[0]" :name="p.title" :size="36" />
            <span class="min-w-0 flex-1"><span class="block truncate text-sm text-highlighted">{{ p.title }}</span><span class="text-xs text-muted">{{ p.category }} · {{ formatCurrency(p.disCountPrice) }}</span></span>
          </label>
        </li>
        <li v-if="!available.length" class="px-3 py-6 text-center text-sm text-muted">No more products to add.</li>
      </ul>
    </AdminFormModal>

    <AdminFormModal v-model:open="editOpen" title="Edit collection" submit-label="Save changes" @submit="saveDetails">
      <UFormField label="Name" required><UInput v-model="form.name" class="w-full" /></UFormField>
      <UFormField label="Description"><UTextarea v-model="form.description" :rows="3" class="w-full" /></UFormField>
      <UFormField label="Status"><USelect v-model="form.status" :items="statusItems" class="w-full" /></UFormField>
    </AdminFormModal>
    <AdminFeedbackConfirmModal v-model:open="deleteOpen" title="Delete this collection?" description="The products stay in your catalogue." @confirm="deleteCollection" />
  </AdminPageWrapper>
</template>
