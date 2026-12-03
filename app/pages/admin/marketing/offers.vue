<script setup>
// TODO: replace with useFetch('/api/offers')
const { items, open, form, isEdit, openCreate, openEdit, save, duplicate, askDelete, confirmOpen, toDelete, remove } = useMockCrud(
  'offers', () => ({ title: '', tagline: '', discount: '', starts: '', ends: '', status: 'DRAFT', reach: 0 }), { label: 'Offer', required: ['title', 'discount', 'starts', 'ends'] }
)
const statusItems = [{ label: 'Draft', value: 'DRAFT' }, { label: 'Scheduled', value: 'SCHEDULED' }, { label: 'Live', value: 'LIVE' }, { label: 'Ended', value: 'ENDED' }]
const day = (iso) => (iso ? String(iso).slice(0, 10) : '')
// the modal edits plain dates; convert on the way in and out
const openEditOffer = (o) => { openEdit(o); form.starts = day(o.starts); form.ends = day(o.ends) }
const menu = (o) => [
  [{ label: 'Edit', icon: 'i-lucide-pencil', onSelect: () => openEditOffer(o) }, { label: 'Duplicate', icon: 'i-lucide-copy', onSelect: () => duplicate(o) }],
  [{ label: 'Delete', icon: 'i-lucide-trash-2', color: 'error', onSelect: () => askDelete(o) }]
]
</script>

<template>
  <AdminPageWrapper title="Promotional offers" description="Sales and seasonal promotions shown on the storefront.">
    <template #actions><UButton icon="i-lucide-plus" @click="openCreate()">New offer</UButton></template>
    <AdminPageSection v-if="!items.length"><AdminFeedbackEmptyState title="No offers yet" icon="i-lucide-tags"><UButton @click="openCreate()">New offer</UButton></AdminFeedbackEmptyState></AdminPageSection>
    <div v-else class="grid gap-4 md:grid-cols-2">
      <article v-for="o in items" :key="o.id" class="flex gap-4 rounded-xl border border-default bg-default p-5">
        <div class="flex size-16 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-lg font-bold text-primary">{{ o.discount }}</div>
        <div class="min-w-0 flex-1">
          <div class="flex items-start justify-between gap-2">
            <h3 class="truncate font-semibold text-highlighted">{{ o.title }}</h3>
            <div class="flex items-center gap-1"><AdminDataStatusBadge :status="o.status" size="sm" /><AdminDataRowActions :items="menu(o)" /></div>
          </div>
          <p class="text-sm text-muted">{{ o.tagline }}</p>
          <p class="mt-3 text-xs text-muted">{{ formatDate(o.starts) }} → {{ formatDate(o.ends) }}<span v-if="o.reach"> · {{ formatNumber(o.reach) }} reached</span></p>
        </div>
      </article>
    </div>

    <AdminFormModal v-model:open="open" :title="isEdit ? 'Edit offer' : 'New offer'" :submit-label="isEdit ? 'Save changes' : 'Create offer'" @submit="save">
      <UFormField label="Title" required><UInput v-model="form.title" placeholder="Wedding Season Sale" class="w-full" autofocus /></UFormField>
      <UFormField label="Tagline"><UInput v-model="form.tagline" placeholder="Up to 25% off lehengas & sarees" class="w-full" /></UFormField>
      <div class="grid gap-4 sm:grid-cols-3">
        <UFormField label="Badge text" required help="e.g. 25% or B2G1"><UInput v-model="form.discount" class="w-full" /></UFormField>
        <UFormField label="Starts" required><UInput v-model="form.starts" type="date" class="w-full" /></UFormField>
        <UFormField label="Ends" required><UInput v-model="form.ends" type="date" class="w-full" /></UFormField>
      </div>
      <UFormField label="Status"><USelect v-model="form.status" :items="statusItems" class="w-full" /></UFormField>
    </AdminFormModal>
    <AdminFeedbackConfirmModal v-model:open="confirmOpen" title="Delete this offer?" :description="`“${toDelete?.title}” will be removed.`" @confirm="remove" />
  </AdminPageWrapper>
</template>
