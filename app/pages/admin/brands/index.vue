<script setup>
// TODO: replace with useFetch('/api/brands') — see the Brand model in prisma/schema.prisma
const products = useMockData('products')
const { items, open, form, isEdit, openCreate, openEdit, save, askDelete, confirmOpen, toDelete, remove } = useMockCrud(
  'brands', () => ({ name: '', origin: '', description: '', status: 'ACTIVE' }), { label: 'Brand', required: ['name'] }
)
const statusItems = [{ label: 'Active', value: 'ACTIVE' }, { label: 'Draft', value: 'DRAFT' }, { label: 'Inactive', value: 'INACTIVE' }]
const countFor = (b) => products.value.filter((p) => p.brand === b.name).length
</script>

<template>
  <AdminPageWrapper title="Brands" description="Labels and makers whose products you sell.">
    <template #actions><UButton icon="i-lucide-plus" @click="openCreate()">Add brand</UButton></template>

    <AdminPageSection v-if="!items.length"><AdminFeedbackEmptyState title="No brands yet" icon="i-lucide-badge"><UButton @click="openCreate()">Add brand</UButton></AdminFeedbackEmptyState></AdminPageSection>
    <div v-else class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <div v-for="b in items" :key="b.id" class="flex flex-col rounded-xl border border-default bg-default p-5">
        <div class="flex items-start gap-3">
          <AdminDataThumb :name="b.name" :size="48" />
          <div class="min-w-0 flex-1">
            <h3 class="truncate font-semibold text-highlighted">{{ b.name }}</h3>
            <p class="text-sm text-muted">{{ b.origin || '—' }}</p>
          </div>
          <AdminDataStatusBadge :status="b.status" />
        </div>
        <p v-if="b.description" class="mt-3 line-clamp-2 text-sm text-muted">{{ b.description }}</p>
        <div class="mt-4 flex items-center justify-between border-t border-default pt-4 text-sm">
          <NuxtLink :to="{ path: '/admin/products', query: { brand: b.name } }" class="text-muted hover:text-primary">{{ countFor(b) }} products</NuxtLink>
          <div class="flex gap-1">
            <UButton icon="i-lucide-pencil" color="neutral" variant="ghost" size="sm" :aria-label="`Edit ${b.name}`" @click="openEdit(b)" />
            <UButton icon="i-lucide-trash-2" color="error" variant="ghost" size="sm" :aria-label="`Delete ${b.name}`" @click="askDelete(b)" />
          </div>
        </div>
      </div>
    </div>

    <AdminFormModal v-model:open="open" :title="isEdit ? 'Edit brand' : 'Add brand'" :submit-label="isEdit ? 'Save changes' : 'Add brand'" @submit="save">
      <UFormField label="Brand name" required><UInput v-model="form.name" class="w-full" autofocus /></UFormField>
      <UFormField label="Origin" help="City or region the brand is from."><UInput v-model="form.origin" placeholder="Lucknow" class="w-full" /></UFormField>
      <UFormField label="Description"><UTextarea v-model="form.description" :rows="3" class="w-full" /></UFormField>
      <UFormField label="Status"><USelect v-model="form.status" :items="statusItems" class="w-full" /></UFormField>
    </AdminFormModal>
    <AdminFeedbackConfirmModal v-model:open="confirmOpen" title="Delete this brand?" :description="`“${toDelete?.name}” will be removed. Products keep their other details.`" @confirm="remove" />
  </AdminPageWrapper>
</template>
