<script setup>
const route = useRoute()
const toast = useToast()
// TODO: replace with useFetch(`/api/orders?id=${route.params.id}`)
const orders = useMockData('orders')
const order = computed(() => orders.value.find((o) => o.id === route.params.id) ?? null)

const statusMenu = [
  ['PENDING', 'PROCESSING', 'COMPLETED', 'CANCELLED'].map((s) => ({
    label: `Mark as ${humanize(s)}`,
    onSelect: () => setStatus(s)
  }))
]
function setStatus(status) {
  orders.value = orders.value.map((o) => (o.id === order.value.id ? { ...o, status, payments: o.payments.map((p, i) => (i ? p : { ...p, status: status === 'CANCELLED' ? 'REFUNDED' : status === 'COMPLETED' ? 'PAID' : p.status })) } : o))
  toast.add({ title: `Order marked as ${humanize(status)}`, color: 'success', icon: 'i-lucide-check' })
}
const print = () => window.print()
const timeline = computed(() => {
  const o = order.value
  if (!o) return []
  return [
    { icon: 'i-lucide-shopping-bag', tone: 'info', title: 'Order placed', time: formatDateTime(o.createdAt) },
    { icon: 'i-lucide-credit-card', tone: o.payments[0].status === 'PAID' ? 'success' : 'warning', title: `Payment ${humanize(o.payments[0].status).toLowerCase()}`, description: o.payments[0].method, time: formatDateTime(o.createdAt) },
    ...(o.status === 'PROCESSING' ? [{ icon: 'i-lucide-package', tone: 'info', title: 'Being packed', time: 'In progress' }] : []),
    ...(o.status === 'COMPLETED' ? [{ icon: 'i-lucide-circle-check', tone: 'success', title: 'Delivered', time: 'Completed' }] : []),
    ...(o.status === 'CANCELLED' ? [{ icon: 'i-lucide-circle-x', tone: 'error', title: 'Cancelled', time: 'Refund issued' }] : [])
  ]
})
</script>

<template>
  <AdminPageWrapper :title="order ? order.id : 'Order not found'" :description="order ? `Placed ${formatDateTime(order.createdAt)}` : ''" width="wide">
    <template v-if="order" #actions>
      <AdminDataStatusBadge :status="order.status" size="lg" />
      <UDropdownMenu :items="statusMenu" :content="{ align: 'end' }">
        <UButton color="neutral" variant="outline" trailing-icon="i-lucide-chevron-down">Update status</UButton>
      </UDropdownMenu>
      <UButton color="neutral" variant="outline" icon="i-lucide-printer" @click="print()">Invoice</UButton>
    </template>

    <AdminPageSection v-if="!order">
      <AdminFeedbackEmptyState title="We couldn't find that order" icon="i-lucide-shopping-cart"><UButton to="/admin/orders">Back to orders</UButton></AdminFeedbackEmptyState>
    </AdminPageSection>

    <template v-else>
      <AdminPageSection title="Items" flush>
        <div class="flex items-center gap-4 p-4 sm:p-5">
          <AdminDataThumb :name="order.product.title" :size="56" />
          <div class="min-w-0 flex-1">
            <NuxtLink :to="`/admin/products/${order.product.id}`" class="block truncate font-medium text-highlighted hover:text-primary">{{ order.product.title }}</NuxtLink>
            <p class="text-xs text-muted">{{ order.product.sku }} · Qty {{ order.quantity }}</p>
          </div>
          <p class="font-semibold text-highlighted">{{ formatCurrency(order.total) }}</p>
        </div>
        <template #footer>
          <dl class="ml-auto w-full max-w-xs space-y-1 text-sm">
            <div class="flex justify-between"><dt class="text-muted">Subtotal</dt><dd>{{ formatCurrency(order.total) }}</dd></div>
            <div class="flex justify-between"><dt class="text-muted">Shipping</dt><dd>Free</dd></div>
            <div class="flex justify-between border-t border-default pt-2 font-semibold text-highlighted"><dt>Total</dt><dd>{{ formatCurrency(order.total) }}</dd></div>
          </dl>
        </template>
      </AdminPageSection>

      <AdminPageSection title="Timeline"><AdminWidgetsActivityFeed :items="timeline" /></AdminPageSection>
    </template>

    <template v-if="order" #aside>
      <AdminPageSection title="Customer">
        <div class="flex items-center gap-3">
          <AdminDataThumb :name="order.user.name" rounded="full" />
          <div class="min-w-0"><p class="truncate font-medium text-highlighted">{{ order.user.name }}</p><p class="truncate text-sm text-muted">{{ order.user.email }}</p></div>
        </div>
      </AdminPageSection>
      <AdminPageSection title="Payment">
        <dl class="space-y-2 text-sm">
          <div class="flex justify-between"><dt class="text-muted">Method</dt><dd>{{ order.payments[0].method }}</dd></div>
          <div class="flex justify-between"><dt class="text-muted">Status</dt><dd><AdminDataStatusBadge :status="order.payments[0].status" size="sm" /></dd></div>
          <div class="flex justify-between"><dt class="text-muted">Amount</dt><dd>{{ formatCurrency(order.payments[0].amount) }}</dd></div>
        </dl>
      </AdminPageSection>
    </template>
  </AdminPageWrapper>
</template>
