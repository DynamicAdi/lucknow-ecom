<script setup>
// A collection is a hand-picked list of products (productIds). Click a card to see and edit its products.
// TODO: replace with useFetch('/api/collections') — see the Collection model in prisma/schema.prisma
const products = useMockData('products')
const { items, open, form, isEdit, openCreate, openEdit, save, duplicate, askDelete, confirmOpen, toDelete, remove } = useMockCrud(
  'collections', () => ({ name: '', description: '', status: 'DRAFT', productIds: [], updatedAt: new Date().toISOString() }), { label: 'Collection', required: ['name'] }
)
const statusItems = [{ label: 'Draft', value: 'DRAFT' }, { label: 'Scheduled', value: 'SCHEDULED' }, { label: 'Live', value: 'LIVE' }]
const productsOf = (c) => c.productIds.map((id) => products.value.find((p) => p.id === id)).filter(Boolean)
const total = computed(() => items.value.reduce((s, c) => s + productsOf(c).length, 0))
const menu = (c) => [
  [{ label: 'Open', icon: 'i-lucide-folder-open', to: `/admin/collections/${c.id}` }, { label: 'Edit details', icon: 'i-lucide-pencil', onSelect: () => openEdit(c) }, { label: 'Duplicate', icon: 'i-lucide-copy', onSelect: () => duplicate(c) }],
  [{ label: 'Delete', icon: 'i-lucide-trash-2', color: 'error', onSelect: () => askDelete(c) }]
]
</script>

<template>
  <AdminPageWrapper title="Collections" description="Hand-picked groups of products for campaigns and seasons.">
    <template #actions><UButton icon="i-lucide-plus" @click="openCreate()">New collection</UButton></template>
    <template #stats>
      <AdminDataStatsGrid :cols="3">
        <AdminDataStatCard label="Collections" :value="items.length" icon="i-lucide-layers" />
        <AdminDataStatCard label="Live" :value="items.filter((c) => c.status === 'LIVE').length" icon="i-lucide-circle-check" tone="success" />
        <AdminDataStatCard label="Product placements" :value="total" hint="Across all collections" icon="i-lucide-shirt" tone="info" />
      </AdminDataStatsGrid>
    </template>

    <AdminPageSection v-if="!items.length"><AdminFeedbackEmptyState title="No collections yet" icon="i-lucide-layers"><UButton @click="openCreate()">New collection</UButton></AdminFeedbackEmptyState></AdminPageSection>
    <div v-else class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <article v-for="c in items" :key="c.id" class="group overflow-hidden rounded-xl border border-default bg-default transition hover:border-accented hover:shadow-sm">
        <NuxtLink :to="`/admin/collections/${c.id}`" class="block">
          <div class="flex h-28 items-center gap-2 bg-gradient-to-br from-primary/15 to-info/15 px-5">
            <template v-if="productsOf(c).length">
              <AdminDataThumb v-for="p in productsOf(c).slice(0, 4)" :key="p.id" :src="p.images?.[0]" :name="p.title" :size="44" class="ring-2 ring-default" />
              <span v-if="productsOf(c).length > 4" class="flex size-11 items-center justify-center rounded-lg bg-default text-xs font-medium text-muted ring-2 ring-default">+{{ productsOf(c).length - 4 }}</span>
            </template>
            <UIcon v-else name="i-lucide-layers" class="mx-auto size-9 text-primary/70" />
          </div>
          <div class="space-y-2 p-5 pb-3">
            <div class="flex items-start justify-between gap-2">
              <h3 class="font-semibold text-highlighted group-hover:text-primary">{{ c.name }}</h3>
              <AdminDataStatusBadge :status="c.status" size="sm" />
            </div>
            <p class="line-clamp-2 min-h-10 text-sm text-muted">{{ c.description || 'No description' }}</p>
          </div>
        </NuxtLink>
        <div class="flex items-center justify-between px-5 pb-4 text-xs text-muted">
          <span class="font-medium text-highlighted">{{ productsOf(c).length }} {{ productsOf(c).length === 1 ? 'product' : 'products' }}</span>
          <div class="flex items-center gap-1">
            <span>Updated {{ formatDate(c.updatedAt) }}</span>
            <AdminDataRowActions :items="menu(c)" />
          </div>
        </div>
      </article>
    </div>

    <AdminFormModal v-model:open="open" :title="isEdit ? 'Edit collection' : 'New collection'" description="Add products after creating it." :submit-label="isEdit ? 'Save changes' : 'Create collection'" @submit="save">
      <UFormField label="Name" required><UInput v-model="form.name" placeholder="e.g. Wedding Season" class="w-full" autofocus /></UFormField>
      <UFormField label="Description"><UTextarea v-model="form.description" :rows="3" class="w-full" /></UFormField>
      <UFormField label="Status"><USelect v-model="form.status" :items="statusItems" class="w-full" /></UFormField>
    </AdminFormModal>
    <AdminFeedbackConfirmModal v-model:open="confirmOpen" title="Delete this collection?" :description="`“${toDelete?.name}” will be removed. The products stay in your catalogue.`" @confirm="remove" />
  </AdminPageWrapper>
</template>
