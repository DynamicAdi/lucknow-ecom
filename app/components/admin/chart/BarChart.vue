<script setup>
/**
 * AdminChartBarChart — simple vertical bars (pure CSS, responsive).
 * Props: data [{ label, value }] · height (px) · color (Nuxt UI colour) · formatter (fn)
 */
const props = defineProps({
  data: { type: Array, required: true },
  height: { type: Number, default: 200 },
  color: { type: String, default: 'primary' },
  formatter: { type: Function, default: (v) => formatNumber(v) }
})
const bg = { primary: 'bg-primary', info: 'bg-info', success: 'bg-success', warning: 'bg-warning', error: 'bg-error', secondary: 'bg-secondary' }
const max = computed(() => Math.max(1, ...props.data.map((d) => d.value)))
</script>

<template>
  <div>
    <div class="flex items-end gap-1.5 sm:gap-2" :style="{ height: `${height}px` }">
      <div v-for="d in data" :key="d.label" class="group relative flex h-full flex-1 items-end">
        <div
          :class="['w-full rounded-t-md opacity-80 transition-opacity group-hover:opacity-100', bg[color] ?? bg.primary]"
          :style="{ height: `${Math.max(2, (d.value / max) * 100)}%` }"
        />
        <span class="pointer-events-none absolute -top-7 left-1/2 z-10 hidden -translate-x-1/2 whitespace-nowrap rounded bg-inverted px-2 py-1 text-xs text-inverted group-hover:block">
          {{ formatter(d.value) }}
        </span>
      </div>
    </div>
    <div class="mt-2 flex gap-1.5 sm:gap-2">
      <span v-for="d in data" :key="d.label" class="flex-1 truncate text-center text-[10px] text-muted sm:text-xs">{{ d.label }}</span>
    </div>
  </div>
</template>
