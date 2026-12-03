<script setup>
// Wired to the real API: GET /api/user/user?page=&limit=  ·  DELETE /api/user/user?id=
const toast = useToast()
const page = ref(1)
const limit = 10

const { data, status, refresh, error } = await useFetch('/api/user/user', {
  query: { page, limit },
  default: () => ({ data: [], pagination: { total: 0 } })
})
const rows = computed(() => (Array.isArray(data.value?.data) ? data.value.data : []))
const total = computed(() => data.value?.pagination?.total ?? 0)

// The API has no search/role filter, so these filter the page you're looking at.
const search = ref('')
const role = ref('all')
const roleItems = [{ label: 'All roles', value: 'all' }, ...['CUSTOMER', 'ADMIN', 'ARTIST', 'INFLUENCER', 'DELIVERY_PARTNER'].map((r) => ({ label: humanize(r), value: r }))]
const filtered = computed(() => {
  const q = search.value.trim().toLowerCase()
  return rows.value.filter((u) => (role.value === 'all' || u.role === role.value) && (!q || `${u.name} ${u.email} ${u.username}`.toLowerCase().includes(q)))
})
const dirty = computed(() => !!search.value || role.value !== 'all')

const columns = [
  { key: 'name', label: 'Customer', primary: true },
  { key: 'username', label: 'Username', hideOnMobile: true },
  { key: 'role', label: 'Role' },
  { key: 'isBanned', label: 'Status' },
  { key: 'createdAt', label: 'Joined', hideOnMobile: true }
]

const toDelete = ref(null)
const confirmOpen = computed({ get: () => !!toDelete.value, set: (v) => { if (!v) toDelete.value = null } })
async function remove() {
  try {
    await $fetch('/api/user/user', { method: 'DELETE', query: { id: toDelete.value.id } })
    toast.add({ title: 'User deleted', color: 'success' })
    toDelete.value = null
    await refresh()
  } catch {
    toast.add({ title: 'Could not delete the user', color: 'error' })
  }
}
const menu = (row) => [
  [{ label: 'View profile', icon: 'i-lucide-user', to: `/admin/customers/${row.id}` }],
  [{ label: 'Delete', icon: 'i-lucide-trash-2', color: 'error', onSelect: () => (toDelete.value = row) }]
]
</script>

<template>
  <AdminPageWrapper title="Customers" description="Everyone with an account on your store.">
    <template #actions>
      <UButton color="neutral" variant="outline" icon="i-lucide-download" @click="downloadCsv('customers.csv', filtered, [{ key: 'name', label: 'name' }, { key: 'email', label: 'email' }, { key: 'username', label: 'username' }, { key: 'role', label: 'role' }, { key: 'createdAt', label: 'joined' }])">Export</UButton>
    </template>

    <template #stats>
      <AdminDataStatsGrid :cols="3">
        <AdminDataStatCard label="Total accounts" :value="formatNumber(total)" icon="i-lucide-users" :loading="status === 'pending'" />
        <AdminDataStatCard label="Customers on this page" :value="rows.filter((u) => u.role === 'CUSTOMER').length" icon="i-lucide-user-round" tone="info" :loading="status === 'pending'" />
        <AdminDataStatCard label="Team & partners on this page" :value="rows.filter((u) => u.role !== 'CUSTOMER').length" icon="i-lucide-shield-user" tone="warning" :loading="status === 'pending'" />
      </AdminDataStatsGrid>
    </template>

    <UAlert v-if="error" color="error" variant="subtle" icon="i-lucide-circle-alert" title="Couldn't load customers"
      description="Check that the database is running and DATABASE_URL is set.">
      <template #actions><UButton size="xs" color="error" variant="outline" @click="refresh()">Retry</UButton></template>
    </UAlert>

    <AdminDataTable v-model:page="page" :columns="columns" :rows="filtered" :loading="status === 'pending'" :page-size="limit" :total="total"
      empty-title="No customers found" empty-icon="i-lucide-users" @row-click="(row) => navigateTo(`/admin/customers/${row.id}`)">
      <template #toolbar>
        <AdminDataFilterBar v-model="search" placeholder="Search name, email or username" :dirty="dirty" @reset="search = ''; role = 'all'">
          <template #filters><USelect v-model="role" :items="roleItems" class="w-44" /></template>
        </AdminDataFilterBar>
      </template>
      <template #cell-name="{ row }">
        <div class="flex min-w-0 items-center gap-3">
          <AdminDataThumb :name="row.name" rounded="full" />
          <div class="min-w-0">
            <p class="truncate font-medium text-highlighted">{{ row.name }}</p>
            <p class="truncate text-xs text-muted">{{ row.email }}</p>
          </div>
        </div>
      </template>
      <template #cell-username="{ value }">@{{ value }}</template>
      <template #cell-role="{ value }"><UBadge :color="value === 'ADMIN' ? 'primary' : 'neutral'" variant="subtle">{{ humanize(value) }}</UBadge></template>
      <template #cell-isBanned="{ value }"><AdminDataStatusBadge :status="value ? 'BANNED' : 'ACTIVE'" /></template>
      <template #cell-createdAt="{ value }">{{ formatDate(value) }}</template>
      <template #actions="{ row }"><AdminDataRowActions :items="menu(row)" /></template>
    </AdminDataTable>

    <AdminFeedbackConfirmModal v-model:open="confirmOpen" title="Delete this user?"
      :description="`${toDelete?.name} and their cart, wishlist and addresses will be removed.`" @confirm="remove" />
  </AdminPageWrapper>
</template>
