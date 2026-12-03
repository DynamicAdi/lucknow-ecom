<script setup>
/** AdminDataStatsGrid — responsive grid for <AdminDataStatCard>s. `cols`: 2 | 3 | 4 (columns on large screens) */
const props = defineProps({ cols: { type: Number, default: 4 } })
const colClass = computed(
  () => ({ 2: 'xl:grid-cols-2', 3: 'xl:grid-cols-3', 4: 'xl:grid-cols-4' })[props.cols] ?? 'xl:grid-cols-4'
)
</script>

<template>
  <div :class="['grid grid-cols-2 gap-3 sm:gap-4', colClass]"><slot /></div>
</template>
