<script setup>
// TODO: replace with useFetch('/api/campaigns')
const { items, open, form, isEdit, openCreate, openEdit, save, duplicate, askDelete, confirmOpen, toDelete, remove } = useMockCrud(
  'campaigns', () => ({ name: '', channel: 'Email', audience: 'All customers', starts: '', ends: '', status: 'DRAFT' }), { label: 'Campaign', required: ['name', 'starts', 'ends'] }
)
const sorted = computed(() => [...items.value].sort((a, b) => new Date(a.starts) - new Date(b.starts)))
const channels = ['Email', 'Email + WhatsApp', 'Email + SMS', 'Instagram', 'WhatsApp', 'SMS']
const audiences = ['All customers', 'Newsletter', 'Cart abandoners', 'Followers', 'First-time buyers']
const statusItems = [{ label: 'Draft', value: 'DRAFT' }, { label: 'Scheduled', value: 'SCHEDULED' }, { label: 'Live', value: 'LIVE' }, { label: 'Ended', value: 'ENDED' }]
const openEditCampaign = (c) => { openEdit(c); form.starts = String(c.starts).slice(0, 10); form.ends = String(c.ends).slice(0, 10) }
const menu = (c) => [
  [{ label: 'Edit', icon: 'i-lucide-pencil', onSelect: () => openEditCampaign(c) }, { label: 'Duplicate', icon: 'i-lucide-copy', onSelect: () => duplicate(c) }],
  [{ label: 'Delete', icon: 'i-lucide-trash-2', color: 'error', onSelect: () => askDelete(c) }]
]
function submit() {
  if (form.starts && form.ends && form.ends < form.starts) return useToast().add({ title: 'The end date must be after the start date', color: 'warning' })
  save()
}
</script>

<template>
  <AdminPageWrapper title="Campaign scheduling" description="What's running, what's next." width="wide">
    <template #actions><UButton icon="i-lucide-calendar-plus" @click="openCreate()">Schedule campaign</UButton></template>
    <AdminPageSection flush>
      <ul v-if="sorted.length" class="divide-y divide-default">
        <li v-for="c in sorted" :key="c.id" class="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:px-5">
          <div class="w-full shrink-0 text-sm sm:w-44">
            <p class="font-medium text-highlighted">{{ formatDate(c.starts, { year: undefined }) }}</p>
            <p class="text-xs text-muted">to {{ formatDate(c.ends, { year: undefined }) }}</p>
          </div>
          <div class="min-w-0 flex-1">
            <p class="truncate font-medium text-highlighted">{{ c.name }}</p>
            <p class="text-sm text-muted">{{ c.channel }} · {{ c.audience }}</p>
          </div>
          <div class="flex items-center gap-2"><AdminDataStatusBadge :status="c.status" /><AdminDataRowActions :items="menu(c)" /></div>
        </li>
      </ul>
      <AdminFeedbackEmptyState v-else title="No campaigns scheduled" icon="i-lucide-calendar"><UButton @click="openCreate()">Schedule campaign</UButton></AdminFeedbackEmptyState>
    </AdminPageSection>

    <AdminFormModal v-model:open="open" :title="isEdit ? 'Edit campaign' : 'Schedule campaign'" :submit-label="isEdit ? 'Save changes' : 'Schedule'" @submit="submit">
      <UFormField label="Campaign name" required><UInput v-model="form.name" placeholder="Wedding Season push" class="w-full" autofocus /></UFormField>
      <div class="grid gap-4 sm:grid-cols-2">
        <UFormField label="Channel"><USelect v-model="form.channel" :items="channels" class="w-full" /></UFormField>
        <UFormField label="Audience"><USelect v-model="form.audience" :items="audiences" class="w-full" /></UFormField>
        <UFormField label="Starts" required><UInput v-model="form.starts" type="date" class="w-full" /></UFormField>
        <UFormField label="Ends" required><UInput v-model="form.ends" type="date" class="w-full" /></UFormField>
      </div>
      <UFormField label="Status"><USelect v-model="form.status" :items="statusItems" class="w-full" /></UFormField>
    </AdminFormModal>
    <AdminFeedbackConfirmModal v-model:open="confirmOpen" title="Delete this campaign?" :description="`“${toDelete?.name}” will be removed from the schedule.`" @confirm="remove" />
  </AdminPageWrapper>
</template>
