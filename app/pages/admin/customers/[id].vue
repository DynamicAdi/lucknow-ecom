<script setup>
// Wired to the real API: GET /api/user/user?id=  ·  PUT /api/user/user  ·  DELETE /api/user/user?id=
const route = useRoute()
const toast = useToast()

const { data, status, error } = await useFetch('/api/user/user', { query: { id: route.params.id }, default: () => ({ data: null }) })
const user = computed(() => data.value?.data ?? null)

const role = ref(user.value?.role ?? 'CUSTOMER')
const roleItems = ['CUSTOMER', 'ADMIN', 'ARTIST', 'INFLUENCER', 'DELIVERY_PARTNER'].map((r) => ({ label: humanize(r), value: r }))
const saving = ref(false)
const dirty = computed(() => user.value && role.value !== user.value.role)

async function save() {
  saving.value = true
  try {
    await $fetch('/api/user/user', { method: 'PUT', body: { id: user.value.id, email: user.value.email, role: role.value } })
    user.value.role = role.value
    toast.add({ title: 'Role updated', color: 'success' })
  } catch {
    toast.add({ title: 'Could not update the role', color: 'error' })
  } finally {
    saving.value = false
  }
}

const confirmOpen = ref(false)
async function remove() {
  try {
    await $fetch('/api/user/user', { method: 'DELETE', query: { id: user.value.id } })
    toast.add({ title: 'User deleted', color: 'success' })
    await navigateTo('/admin/customers')
  } catch {
    toast.add({ title: 'Could not delete the user', color: 'error' })
  }
}
const fields = computed(() => user.value && [
  ['Email', user.value.email], ['Username', `@${user.value.username}`], ['Phone', user.value.phone || '—'],
  ['Sign-in method', humanize(user.value.loginMethod ?? 'JWT')], ['Joined', formatDate(user.value.createdAt)]
])
</script>

<template>
  <AdminPageWrapper :title="user?.name ?? (status === 'pending' ? 'Loading…' : 'Customer not found')" :breadcrumb-label="user?.name ?? 'Customer'" width="wide">
    <AdminPageSection v-if="!user && status !== 'pending'">
      <AdminFeedbackEmptyState :title="error ? 'Couldn\'t load this customer' : 'We couldn\'t find that customer'" icon="i-lucide-user-x"><UButton to="/admin/customers">Back to customers</UButton></AdminFeedbackEmptyState>
    </AdminPageSection>

    <template v-else-if="user">
      <AdminPageSection title="Profile">
        <div class="flex items-center gap-4">
          <AdminDataThumb :name="user.name" :size="64" rounded="full" />
          <div class="min-w-0">
            <p class="truncate text-lg font-semibold text-highlighted">{{ user.name }}</p>
            <AdminDataStatusBadge :status="user.isBanned ? 'BANNED' : 'ACTIVE'" size="sm" />
          </div>
        </div>
        <dl class="mt-5 grid gap-4 sm:grid-cols-2">
          <div v-for="[label, value] in fields" :key="label" class="min-w-0">
            <dt class="text-xs text-muted">{{ label }}</dt>
            <dd class="truncate text-sm text-highlighted">{{ value }}</dd>
          </div>
        </dl>
      </AdminPageSection>

      <AdminPageSection title="Orders & addresses">
        <AdminFeedbackEmptyState title="Order history appears here" description="Once the orders API exists, this customer's orders and saved addresses will be listed." icon="i-lucide-shopping-bag" />
      </AdminPageSection>
    </template>

    <template v-if="user" #aside>
      <AdminFormCard title="Role & access" stacked>
        <UFormField label="Role"><USelect v-model="role" :items="roleItems" class="w-full" /></UFormField>
        <UButton block :disabled="!dirty" :loading="saving" @click="save">Save role</UButton>
      </AdminFormCard>
      <AdminFormCard title="Danger zone" description="Deleting removes the account and everything attached to it." stacked>
        <UButton block color="error" variant="outline" icon="i-lucide-trash-2" @click="confirmOpen = true">Delete user</UButton>
      </AdminFormCard>
    </template>

    <AdminFeedbackConfirmModal v-model:open="confirmOpen" title="Delete this user?" :description="`${user?.name} will be permanently removed.`" @confirm="remove" />
  </AdminPageWrapper>
</template>
