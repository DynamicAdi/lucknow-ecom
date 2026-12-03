<script setup>
/**
 * AdminChartDonutChart — share-of-total ring with a legend.
 * Props: data [{ label, value, color? }] (color: emerald|sky|amber|rose|violet|teal or a Nuxt UI colour) · size (px) · centerLabel / centerValue (text in the hole)
 */
const props = defineProps({
  data: { type: Array, required: true },
  size: { type: Number, default: 160 },
  centerLabel: { type: String, default: '' },
  centerValue: { type: [String, Number], default: '' }
})
// Distinct hues (the theme's primary/success and info/secondary look identical, so the default palette avoids them).
const palette = ['emerald', 'sky', 'amber', 'rose', 'violet', 'teal']
const text = {
  emerald: 'text-emerald-500', sky: 'text-sky-500', amber: 'text-amber-500', rose: 'text-rose-500', violet: 'text-violet-500', teal: 'text-teal-500',
  primary: 'text-primary', info: 'text-info', success: 'text-success', warning: 'text-warning', error: 'text-error', secondary: 'text-secondary'
}
const R = 40
const C = 2 * Math.PI * R
const total = computed(() => props.data.reduce((sum, d) => sum + d.value, 0) || 1)
const segments = computed(() => {
  let offset = 0
  return props.data.map((d, i) => {
    const length = (d.value / total.value) * C
    const seg = { ...d, color: d.color ?? palette[i % palette.length], dash: `${length} ${C - length}`, offset: -offset }
    offset += length
    return seg
  })
})
</script>

<template>
  <div class="flex flex-col items-center gap-5 sm:flex-row">
    <div class="relative shrink-0" :style="{ width: `${size}px`, height: `${size}px` }">
      <svg viewBox="0 0 100 100" class="size-full -rotate-90">
        <circle cx="50" cy="50" :r="R" fill="none" stroke="currentColor" stroke-width="12" class="text-elevated" />
        <circle
          v-for="seg in segments"
          :key="seg.label"
          cx="50" cy="50" :r="R" fill="none" stroke="currentColor" stroke-width="12"
          :class="text[seg.color]"
          :stroke-dasharray="seg.dash"
          :stroke-dashoffset="seg.offset"
        />
      </svg>
      <div v-if="centerValue !== ''" class="absolute inset-0 flex flex-col items-center justify-center">
        <span class="text-xl font-semibold text-highlighted">{{ centerValue }}</span>
        <span class="text-xs text-muted">{{ centerLabel }}</span>
      </div>
    </div>
    <ul class="w-full space-y-2 text-sm">
      <li v-for="seg in segments" :key="seg.label" class="flex items-center gap-2">
        <span :class="['size-2.5 shrink-0 rounded-full bg-current', text[seg.color]]" />
        <span class="min-w-0 flex-1 truncate text-default">{{ seg.label }}</span>
        <span class="font-medium text-highlighted">{{ Math.round((seg.value / total) * 100) }}%</span>
      </li>
    </ul>
  </div>
</template>
