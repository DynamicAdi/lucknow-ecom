<script setup>
/**
 * AdminPageTabs — horizontal, scrollable sub-navigation.
 * `items`: [{ label, to, active }] — normally produced by useAdminNav().
 */
defineProps({ items: { type: Array, default: () => [] } })
</script>

<template>
  <UDashboardToolbar class="overflow-x-auto">
    <UNavigationMenu :items="items" orientation="horizontal" highlight variant="link" class="-mb-px min-w-max" />
  </UDashboardToolbar>
</template>
