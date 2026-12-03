<script setup>
/**
 * AdminWidgetsTopList — ranked list with proportional bars (top products, top cities, …).
 * Props: items [{ label, sublabel?, value, display? }] · color
 * `value` drives the bar; `display` (optional) is the text shown on the right.
 */
const props = defineProps({
  items: { type: Array, required: true },
  color: { type: String, default: 'primary' }
})
const bg = { primary: 'bg-primary', info: 'bg-info', success: 'bg-success', warning: 'bg-warning', error: 'bg-error', secondary: 'bg-secondary' }
const max = computed(() => Math.max(1, ...props.items.map((i) => i.value)))
</script>

<template>
  <ul class="space-y-4">
    <li v-for="(item, i) in items" :key="item.label">
      <div class="flex items-baseline justify-between gap-3 text-sm">
        <span class="min-w-0 truncate text-highlighted"><span class="mr-2 text-muted">{{ i + 1 }}.</span>{{ item.label }}</span>
        <span class="shrink-0 font-medium text-highlighted">{{ item.display ?? item.value }}</span>
      </div>
      <p v-if="item.sublabel" class="text-xs text-muted">{{ item.sublabel }}</p>
      <div class="mt-1.5 h-1.5 overflow-hidden rounded-full bg-elevated">
        <div :class="['h-full rounded-full', bg[color] ?? bg.primary]" :style="{ width: `${(item.value / max) * 100}%` }" />
      </div>
    </li>
  </ul>
</template>
