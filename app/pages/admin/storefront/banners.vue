<script setup>
// TODO: replace with useFetch('/api/storefront/banners')
const tones = ['from-rose-500/20 to-amber-500/20', 'from-sky-500/20 to-emerald-500/20', 'from-violet-500/20 to-fuchsia-500/20', 'from-amber-500/20 to-orange-500/20']
const { items, open, form, isEdit, openCreate, openEdit, save, duplicate, askDelete, confirmOpen, toDelete, remove, patch } = useMockCrud(
  'banners', () => ({ title: '', placement: 'Hero', link: '', status: 'DRAFT', order: 0, tone: tones[0], clicks: 0, image: '' }), { label: 'Banner', required: ['title', 'link'] }
)
const placements = ['Hero', 'Top bar', 'Mid-page', 'Footer']
const statusItems = [{ label: 'Draft', value: 'DRAFT' }, { label: 'Scheduled', value: 'SCHEDULED' }, { label: 'Live', value: 'LIVE' }]
const toggle = (b, live) => patch(b.id, { status: live ? 'LIVE' : 'DRAFT' })
const menu = (b) => [[{ label: 'Edit', icon: 'i-lucide-pencil', onSelect: () => openEdit(b) }, { label: 'Duplicate', icon: 'i-lucide-copy', onSelect: () => duplicate(b) }], [{ label: 'Delete', icon: 'i-lucide-trash-2', color: 'error', onSelect: () => askDelete(b) }]]
</script>

<template>
  <AdminPageWrapper title="Homepage banners" description="Hero images and strips on the storefront.">
    <template #actions><UButton icon="i-lucide-plus" @click="openCreate({ tone: tones[items.length % tones.length] })">Add banner</UButton></template>
    <AdminPageSection v-if="!items.length"><AdminFeedbackEmptyState title="No banners" icon="i-lucide-image"><UButton @click="openCreate()">Add banner</UButton></AdminFeedbackEmptyState></AdminPageSection>
    <div v-else class="grid gap-4 md:grid-cols-2">
      <article v-for="b in items" :key="b.id" class="overflow-hidden rounded-xl border border-default bg-default">
        <div :class="['flex h-36 items-end bg-gradient-to-br bg-cover bg-center p-4', b.tone]" :style="b.image ? { backgroundImage: `url(${b.image})` } : {}">
          <p class="rounded bg-default/80 px-2 py-1 text-lg font-semibold text-highlighted">{{ b.title }}</p>
        </div>
        <div class="flex items-center gap-3 p-4">
          <div class="min-w-0 flex-1 text-sm">
            <p class="truncate text-muted">{{ b.placement }} · <span class="text-highlighted">{{ b.link }}</span></p>
            <p class="text-xs text-muted">{{ formatNumber(b.clicks) }} clicks</p>
          </div>
          <AdminDataStatusBadge :status="b.status" size="sm" />
          <USwitch :model-value="b.status === 'LIVE'" :aria-label="`Show ${b.title}`" @update:model-value="toggle(b, $event)" />
          <AdminDataRowActions :items="menu(b)" />
        </div>
      </article>
    </div>

    <AdminFormModal v-model:open="open" :title="isEdit ? 'Edit banner' : 'Add banner'" :submit-label="isEdit ? 'Save changes' : 'Add banner'" @submit="save">
      <UFormField label="Headline" required><UInput v-model="form.title" placeholder="Wedding Season — up to 25% off" class="w-full" autofocus /></UFormField>
      <UFormField label="Links to" required><UInput v-model="form.link" placeholder="/collections/wedding-season" class="w-full" /></UFormField>
      <div class="grid gap-4 sm:grid-cols-2">
        <UFormField label="Placement"><USelect v-model="form.placement" :items="placements" class="w-full" /></UFormField>
        <UFormField label="Status"><USelect v-model="form.status" :items="statusItems" class="w-full" /></UFormField>
      </div>
      <UFormField label="Image URL" help="Optional — otherwise a soft gradient is used."><UInput v-model="form.image" placeholder="https://…" class="w-full" /></UFormField>
    </AdminFormModal>
    <AdminFeedbackConfirmModal v-model:open="confirmOpen" title="Delete this banner?" :description="`“${toDelete?.title}” will be removed from the homepage.`" @confirm="remove" />
  </AdminPageWrapper>
</template>
