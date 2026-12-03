<script setup>
/** AdminPageBreadcrumbs — thin wrapper around Nuxt UI's UBreadcrumb. `items`: [{ label, to?, icon? }] */
defineProps({ items: { type: Array, default: () => [] } })
</script>

<template>
  <UBreadcrumb :items="items" class="min-w-0" />
</template>
