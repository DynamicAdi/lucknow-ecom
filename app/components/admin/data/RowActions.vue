<script setup>
/**
 * AdminDataRowActions — the "⋯" menu for a table row.
 * `items`: Nuxt UI dropdown items, either a flat array or an array of groups:
 *   [[{ label: 'Edit', icon: 'i-lucide-pencil', to: '/admin/…' }], [{ label: 'Delete', color: 'error', onSelect: () => … }]]
 */
defineProps({ items: { type: Array, default: () => [] } })
</script>

<template>
  <UDropdownMenu :items="items" :content="{ align: 'end' }">
    <UButton icon="i-lucide-ellipsis" color="neutral" variant="ghost" size="sm" aria-label="Row actions" />
  </UDropdownMenu>
</template>
