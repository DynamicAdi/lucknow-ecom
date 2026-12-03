<script setup>
/**
 * AdminRequestsList — product requests from customers, reused by All / Pending / Approved / Rejected.
 * Props: status ('' = all, or PENDING | APPROVED | REJECTED)
 *
 * Real API: GET /api/requests/request, DELETE /api/requests/request?id=
 * The ProductRequest model has no `status` column yet, so every row counts as PENDING and
 * Approve / Reject only last for this session. Add `status` to the model and send it from the PUT handler to persist.
 */
const props = defineProps({ status: { type: String, default: '' } })
const toast = useToast()

const { data, status: loadState, refresh, error } = await useFetch('/api/requests/request', { default: () => ({ data: [] }) })
const decisions = reactive({})
const all = computed(() => (Array.isArray(data.value?.data) ? data.value.data : []).map((r) => ({ ...r, status: decisions[r.id] ?? r.status ?? 'PENDING' })))
const rows = computed(() => (props.status ? all.value.filter((r) => r.status === props.status) : all.value))

function decide(row, status) {
  decisions[row.id] = status
  toast.add({ title: `Request ${status.toLowerCase()}`, description: 'Not saved yet — the table has no status column.', color: status === 'APPROVED' ? 'success' : 'warning' })
}

const toDelete = ref(null)
const confirmOpen = computed({ get: () => !!toDelete.value, set: (v) => { if (!v) toDelete.value = null } })
async function remove() {
  try {
    await $fetch('/api/requests/request', { method: 'DELETE', query: { id: toDelete.value.id } })
    toast.add({ title: 'Request deleted', color: 'success' })
    toDelete.value = null
    await refresh()
  } catch {
    toast.add({ title: 'Could not delete the request', color: 'error' })
  }
}

const columns = [
  { key: 'title', label: 'Request', primary: true },
  { key: 'userId', label: 'Requested by', hideOnMobile: true },
  { key: 'createdAt', label: 'Date', hideOnMobile: true },
  { key: 'status', label: 'Status' }
]
const counts = computed(() => ({ total: all.value.length, pending: all.value.filter((r) => r.status === 'PENDING').length, approved: all.value.filter((r) => r.status === 'APPROVED').length }))
defineExpose({ counts })
</script>

<template>
  <div class="space-y-6">
    <UAlert v-if="error" color="error" variant="subtle" icon="i-lucide-circle-alert" title="Couldn't load requests">
      <template #actions><UButton size="xs" color="error" variant="outline" @click="refresh()">Retry</UButton></template>
    </UAlert>

    <AdminDataTable :columns="columns" :rows="rows" :loading="loadState === 'pending'" :client-page-size="10" empty-title="No requests here" empty-description="Requests customers submit will show up in this list." empty-icon="i-lucide-clipboard-list">
      <template #cell-title="{ row }">
        <div class="flex min-w-0 items-start gap-3">
          <AdminDataThumb :src="row.images?.[0]" :name="row.title" />
          <div class="min-w-0">
            <p class="truncate font-medium text-highlighted">{{ row.title }}</p>
            <p class="line-clamp-1 text-xs text-muted">{{ row.description }}</p>
          </div>
        </div>
      </template>
      <template #cell-userId="{ value }"><code class="text-xs">{{ String(value).slice(0, 8) }}</code></template>
      <template #cell-createdAt="{ value }">{{ formatDate(value) }}</template>
      <template #cell-status="{ value }"><AdminDataStatusBadge :status="value" /></template>
      <template #actions="{ row }">
        <div class="flex items-center justify-end gap-1">
          <template v-if="row.status === 'PENDING'">
            <UButton size="sm" color="success" variant="soft" @click="decide(row, 'APPROVED')">Approve</UButton>
            <UButton size="sm" color="error" variant="ghost" @click="decide(row, 'REJECTED')">Reject</UButton>
          </template>
          <UButton icon="i-lucide-trash-2" size="sm" color="neutral" variant="ghost" aria-label="Delete request" @click="toDelete = row" />
        </div>
      </template>
    </AdminDataTable>

    <AdminFeedbackConfirmModal v-model:open="confirmOpen" title="Delete this request?" :description="`“${toDelete?.title}” will be removed.`" @confirm="remove" />
  </div>
</template>
