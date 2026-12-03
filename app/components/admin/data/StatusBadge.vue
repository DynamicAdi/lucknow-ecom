<script setup>
/**
 * AdminDataStatusBadge — colours a status string consistently across the whole admin.
 * <AdminDataStatusBadge status="PENDING" />  → "Pending" (warning)
 * Add new statuses to `colors` below.
 */
const props = defineProps({
  status: { type: [String, Boolean], default: '' },
  label: { type: String, default: '' },
  size: { type: String, default: 'md' }
})

const colors = {
  // good
  ACTIVE: 'success', APPROVED: 'success', COMPLETED: 'success', DELIVERED: 'success', PAID: 'success',
  IN_STOCK: 'success', LIVE: 'success', PUBLISHED: 'success', CONNECTED: 'success', RESOLVED: 'success',
  // in progress
  PROCESSING: 'info', SHIPPED: 'info', IN_TRANSIT: 'info', SCHEDULED: 'info', OUT_FOR_DELIVERY: 'info', REFUND_INITIATED: 'info',
  // needs attention
  PENDING: 'warning', LOW_STOCK: 'warning', EXPIRING: 'warning', PACKED: 'warning', REVIEW: 'warning',
  // bad
  CANCELLED: 'error', FAILED: 'error', REJECTED: 'error', OUT_OF_STOCK: 'error', BANNED: 'error', EXPIRED: 'error',
  // quiet
  DRAFT: 'neutral', ARCHIVED: 'neutral', INACTIVE: 'neutral', REFUNDED: 'neutral', RETURNED: 'neutral', DISCONNECTED: 'neutral', ENDED: 'neutral'
}

const key = computed(() => {
  if (typeof props.status === 'boolean') return props.status ? 'ACTIVE' : 'INACTIVE'
  return String(props.status).toUpperCase().replace(/[\s-]+/g, '_')
})
const text = computed(() => props.label || humanize(key.value))
</script>

<template>
  <UBadge :color="colors[key] ?? 'neutral'" variant="subtle" :size="size">{{ text }}</UBadge>
</template>
