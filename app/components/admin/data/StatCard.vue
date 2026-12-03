<script setup>
/**
 * AdminDataStatCard — one KPI tile.
 * Props: label · value · delta (percent, +/-) · deltaLabel · icon · tone · hint · loading
 * Slots: chart (small visual under the value) · default (extra content)
 */
const props = defineProps({
  label: { type: String, required: true },
  value: { type: [String, Number], default: '—' },
  delta: { type: Number, default: null },
  deltaLabel: { type: String, default: 'vs last month' },
  icon: { type: String, default: '' },
  tone: { type: String, default: 'primary' },
  hint: { type: String, default: '' },
  loading: { type: Boolean, default: false }
})

// Full class strings so Tailwind can see them.
const tones = {
  primary: 'bg-primary/10 text-primary',
  success: 'bg-success/10 text-success',
  warning: 'bg-warning/10 text-warning',
  error: 'bg-error/10 text-error',
  info: 'bg-info/10 text-info',
  neutral: 'bg-elevated text-muted'
}
const up = computed(() => props.delta !== null && props.delta >= 0)
</script>

<template>
  <div class="rounded-xl border border-default bg-default p-3 sm:p-5">
    <div class="flex items-start justify-between gap-3">
      <div class="min-w-0">
        <p class="truncate text-sm text-muted">{{ label }}</p>
        <USkeleton v-if="loading" class="mt-2 h-8 w-24" />
        <p v-else class="mt-1 truncate text-xl font-semibold text-highlighted sm:text-2xl">{{ value }}</p>
      </div>
      <span v-if="icon" :class="['hidden size-10 shrink-0 items-center justify-center rounded-lg sm:flex', tones[tone] ?? tones.primary]">
        <UIcon :name="icon" class="size-5" />
      </span>
    </div>

    <p v-if="delta !== null || hint" class="mt-3 flex flex-wrap items-center gap-x-2 text-xs text-muted">
      <span v-if="delta !== null" :class="['inline-flex items-center gap-0.5 font-medium', up ? 'text-success' : 'text-error']">
        <UIcon :name="up ? 'i-lucide-trending-up' : 'i-lucide-trending-down'" class="size-3.5" />
        {{ Math.abs(delta) }}%
      </span>
      <span>{{ delta !== null ? deltaLabel : hint }}</span>
    </p>

    <div v-if="$slots.chart" class="mt-3"><slot name="chart" /></div>
    <slot />
  </div>
</template>
