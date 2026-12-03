<script setup>
const toast = useToast()
// TODO: load real connection state from your integrations API
const items = ref([
  { id: 'razorpay', name: 'Razorpay', description: 'Accept UPI, cards and net banking.', icon: 'i-lucide-credit-card', connected: true },
  { id: 'delhivery', name: 'Delhivery', description: 'Create shipments and track parcels.', icon: 'i-lucide-truck', connected: true },
  { id: 'ga', name: 'Google Analytics', description: 'Traffic and conversion reporting.', icon: 'i-lucide-chart-line', connected: false },
  { id: 'whatsapp', name: 'WhatsApp Business', description: 'Order updates over WhatsApp.', icon: 'i-lucide-message-circle', connected: false },
  { id: 'mail', name: 'Email (SMTP)', description: 'Transactional emails via nodemailer.', icon: 'i-lucide-mail', connected: true },
  { id: 'insta', name: 'Instagram Shop', description: 'Sync products to Instagram.', icon: 'i-lucide-instagram', connected: false }
])
const toggle = (i) => {
  i.connected = !i.connected
  toast.add({ title: `${i.name} ${i.connected ? 'connected' : 'disconnected'}`, description: 'Demo only.', color: i.connected ? 'success' : 'neutral' })
}
</script>

<template>
  <AdminPageWrapper title="Integrations" description="Connect the tools your store runs on.">
    <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      <article v-for="i in items" :key="i.id" class="flex flex-col rounded-xl border border-default bg-default p-5">
        <div class="flex items-start gap-3">
          <span class="flex size-10 shrink-0 items-center justify-center rounded-lg bg-elevated text-muted"><UIcon :name="i.icon" class="size-5" /></span>
          <div class="min-w-0 flex-1"><h3 class="font-semibold text-highlighted">{{ i.name }}</h3><p class="text-sm text-muted">{{ i.description }}</p></div>
        </div>
        <div class="mt-4 flex items-center justify-between border-t border-default pt-4">
          <AdminDataStatusBadge :status="i.connected ? 'CONNECTED' : 'DISCONNECTED'" size="sm" />
          <UButton size="sm" :color="i.connected ? 'neutral' : 'primary'" :variant="i.connected ? 'outline' : 'solid'" @click="toggle(i)">{{ i.connected ? 'Disconnect' : 'Connect' }}</UButton>
        </div>
      </article>
    </div>
  </AdminPageWrapper>
</template>
