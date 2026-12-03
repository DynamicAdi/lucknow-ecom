<script setup>
// Wired to the real API: GET/POST/PUT/DELETE /api/coupon/coupon
// Note: PUT can't switch a coupon off (the handler uses `isActive || existing.isActive`).
const toast = useToast()
const { data, status, refresh, error } = await useFetch('/api/coupon/coupon', { query: { limit: 100 }, default: () => ({ data: [] }) })
const rows = computed(() => (Array.isArray(data.value?.data) ? data.value.data : []))

const search = ref('')
const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return q ? rows.value.filter((c) => `${c.code} ${c.description}`.toLowerCase().includes(q)) : rows.value
})

function couponState(c) {
  const now = Date.now()
  if (!c.isActive) return 'INACTIVE'
  if (new Date(c.validTo).getTime() < now) return 'EXPIRED'
  if (new Date(c.validFrom).getTime() > now) return 'SCHEDULED'
  return 'ACTIVE'
}
const count = (s) => rows.value.filter((c) => couponState(c) === s).length

const columns = [
  { key: 'code', label: 'Code', primary: true },
  { key: 'discount', label: 'Discount', align: 'right' },
  { key: 'minimumSpend', label: 'Min. spend', align: 'right', hideOnMobile: true },
  { key: 'validTo', label: 'Valid', hideOnMobile: true },
  { key: 'state', label: 'Status' }
]

// --- create / edit modal ---
const modalOpen = ref(false)
const saving = ref(false)
const blank = () => ({ id: null, code: '', description: '', discount: null, minimumSpend: null, maximumSpend: null, validFrom: '', validTo: '', isActive: true })
const form = reactive(blank())
const isEdit = computed(() => !!form.id)
const day = (iso) => (iso ? new Date(iso).toISOString().slice(0, 10) : '')

function openModal(coupon = null) {
  Object.assign(form, coupon ? { ...coupon, validFrom: day(coupon.validFrom), validTo: day(coupon.validTo) } : blank())
  modalOpen.value = true
}
async function submit() {
  if (!form.code || !form.description || !form.discount || !form.minimumSpend || !form.validFrom || !form.validTo) {
    return toast.add({ title: 'Please fill in every required field', color: 'warning' })
  }
  saving.value = true
  try {
    await $fetch('/api/coupon/coupon', {
      method: isEdit.value ? 'PUT' : 'POST',
      body: { ...form, code: form.code.trim().toUpperCase(), maximumSpend: form.maximumSpend || undefined, validFrom: new Date(form.validFrom).toISOString(), validTo: new Date(form.validTo).toISOString() }
    })
    toast.add({ title: isEdit.value ? 'Coupon updated' : 'Coupon created', color: 'success' })
    modalOpen.value = false
    await refresh()
  } catch {
    toast.add({ title: 'Could not save the coupon', description: 'Is the code already in use?', color: 'error' })
  } finally {
    saving.value = false
  }
}

const toDelete = ref(null)
const confirmOpen = computed({ get: () => !!toDelete.value, set: (v) => { if (!v) toDelete.value = null } })
async function remove() {
  try {
    await $fetch('/api/coupon/coupon', { method: 'DELETE', query: { id: toDelete.value.id } })
    toast.add({ title: 'Coupon deleted', color: 'success' })
    toDelete.value = null
    await refresh()
  } catch {
    toast.add({ title: 'Could not delete the coupon', color: 'error' })
  }
}
const menu = (row) => [
  [{ label: 'Edit', icon: 'i-lucide-pencil', onSelect: () => openModal(row) }],
  [{ label: 'Delete', icon: 'i-lucide-trash-2', color: 'error', onSelect: () => (toDelete.value = row) }]
]
</script>

<template>
  <AdminPageWrapper title="Coupons" description="Codes customers type in at checkout.">
    <template #actions><UButton icon="i-lucide-plus" @click="openModal()">Create coupon</UButton></template>

    <template #stats>
      <AdminDataStatsGrid>
        <AdminDataStatCard label="Coupons" :value="rows.length" icon="i-lucide-ticket-percent" :loading="status === 'pending'" />
        <AdminDataStatCard label="Active" :value="count('ACTIVE')" icon="i-lucide-circle-check" tone="success" :loading="status === 'pending'" />
        <AdminDataStatCard label="Scheduled" :value="count('SCHEDULED')" icon="i-lucide-calendar-clock" tone="info" :loading="status === 'pending'" />
        <AdminDataStatCard label="Expired" :value="count('EXPIRED')" icon="i-lucide-calendar-x" tone="neutral" :loading="status === 'pending'" />
      </AdminDataStatsGrid>
    </template>

    <UAlert v-if="error" color="error" variant="subtle" icon="i-lucide-circle-alert" title="Couldn't load coupons">
      <template #actions><UButton size="xs" color="error" variant="outline" @click="refresh()">Retry</UButton></template>
    </UAlert>

    <AdminDataTable :columns="columns" :rows="filtered" :loading="status === 'pending'" :client-page-size="10" empty-title="No coupons yet" empty-description="Create a code to offer a discount." empty-icon="i-lucide-ticket-percent">
      <template #toolbar><AdminDataFilterBar v-model="search" placeholder="Search code or description" :dirty="!!search" @reset="search = ''" /></template>
      <template #cell-code="{ row }">
        <code class="rounded bg-elevated px-2 py-0.5 text-sm font-semibold text-highlighted">{{ row.code }}</code>
        <p class="mt-1 line-clamp-1 text-xs text-muted">{{ row.description }}</p>
      </template>
      <template #cell-discount="{ value }"><span class="font-medium text-highlighted">{{ value }}%</span></template>
      <template #cell-minimumSpend="{ value }">{{ formatCurrency(value) }}</template>
      <template #cell-validTo="{ row }">{{ formatDate(row.validFrom) }} → {{ formatDate(row.validTo) }}</template>
      <template #cell-state="{ row }"><AdminDataStatusBadge :status="couponState(row)" /></template>
      <template #actions="{ row }"><AdminDataRowActions :items="menu(row)" /></template>
    </AdminDataTable>

    <UModal v-model:open="modalOpen" :title="isEdit ? 'Edit coupon' : 'Create coupon'" description="Discount is a percentage of the cart total.">
      <template #body>
        <div class="space-y-4">
          <UFormField label="Code" required><UInput v-model="form.code" placeholder="FESTIVE20" class="w-full uppercase" /></UFormField>
          <UFormField label="Description" required><UInput v-model="form.description" placeholder="20% off festive collection" class="w-full" /></UFormField>
          <div class="grid gap-4 sm:grid-cols-3">
            <UFormField label="Discount (%)" required><UInputNumber v-model="form.discount" :min="1" :max="100" class="w-full" /></UFormField>
            <UFormField label="Min. spend (₹)" required><UInputNumber v-model="form.minimumSpend" :min="0" class="w-full" /></UFormField>
            <UFormField label="Max. spend (₹)"><UInputNumber v-model="form.maximumSpend" :min="0" class="w-full" /></UFormField>
          </div>
          <div class="grid gap-4 sm:grid-cols-2">
            <UFormField label="Valid from" required><UInput v-model="form.validFrom" type="date" class="w-full" /></UFormField>
            <UFormField label="Valid until" required><UInput v-model="form.validTo" type="date" class="w-full" /></UFormField>
          </div>
          <AdminFormToggleRow v-model="form.isActive" label="Active" description="Inactive coupons can't be redeemed." />
        </div>
      </template>
      <template #footer>
        <div class="flex w-full justify-end gap-2">
          <UButton color="neutral" variant="outline" @click="modalOpen = false">Cancel</UButton>
          <UButton :loading="saving" @click="submit">{{ isEdit ? 'Save changes' : 'Create coupon' }}</UButton>
        </div>
      </template>
    </UModal>

    <AdminFeedbackConfirmModal v-model:open="confirmOpen" title="Delete this coupon?" :description="`${toDelete?.code} will stop working immediately.`" @confirm="remove" />
  </AdminPageWrapper>
</template>
