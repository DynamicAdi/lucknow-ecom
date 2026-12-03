<script setup>
/**
 * AdminChartLineChart — dependency-free SVG line/area chart that scales with its container.
 * Props: series [{ name, data: number[], color? }] · labels string[] · height (px) · formatter (fn for tooltips)
 * `color` is a Nuxt UI colour name: primary | info | success | warning | error | secondary
 */
const props = defineProps({
  series: { type: Array, required: true },
  labels: { type: Array, default: () => [] },
  height: { type: Number, default: 220 },
  formatter: { type: Function, default: (v) => formatNumber(v) }
})

const W = 600
const H = 200
const pad = 8
const textColors = { primary: 'text-primary', info: 'text-info', success: 'text-success', warning: 'text-warning', error: 'text-error', secondary: 'text-secondary' }

const max = computed(() => Math.max(1, ...props.series.flatMap((s) => s.data)))
const points = (data) =>
  data.map((v, i) => [
    pad + (i * (W - pad * 2)) / Math.max(1, data.length - 1),
    H - pad - (v / max.value) * (H - pad * 2)
  ])
const line = (data) => points(data).map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
const area = (data) => `${line(data)} L${W - pad},${H - pad} L${pad},${H - pad} Z`

const hover = ref(null)
const count = computed(() => props.series[0]?.data.length ?? 0)
const hoverX = computed(() => (hover.value === null ? 0 : pad + (hover.value * (W - pad * 2)) / Math.max(1, count.value - 1)))
function onMove(event) {
  const rect = event.currentTarget.getBoundingClientRect()
  const ratio = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
  hover.value = Math.round(ratio * (count.value - 1))
}
</script>

<template>
  <div>
    <div class="relative" :style="{ height: `${height}px` }">
      <svg
        :viewBox="`0 0 ${W} ${H}`"
        preserveAspectRatio="none"
        class="size-full overflow-visible"
        role="img"
        @mousemove="onMove"
        @mouseleave="hover = null"
      >
        <line v-for="n in 4" :key="n" x1="0" :x2="W" :y1="(H / 4) * n - 4" :y2="(H / 4) * n - 4" class="stroke-default" stroke="currentColor" stroke-dasharray="3 5" vector-effect="non-scaling-stroke" opacity="0.5" />
        <g v-for="(s, i) in series" :key="s.name ?? i" :class="textColors[s.color ?? ['primary', 'info', 'warning'][i % 3]]">
          <path :d="area(s.data)" fill="currentColor" opacity="0.08" />
          <path :d="line(s.data)" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke" />
        </g>
        <line v-if="hover !== null" :x1="hoverX" :x2="hoverX" y1="0" :y2="H" stroke="currentColor" class="text-muted" stroke-dasharray="3 3" vector-effect="non-scaling-stroke" />
      </svg>
      <div
        v-if="hover !== null"
        class="pointer-events-none absolute top-0 z-10 -translate-x-1/2 rounded-lg border border-default bg-default px-3 py-2 text-xs shadow-lg"
        :style="{ left: `${(hoverX / W) * 100}%` }"
      >
        <p v-if="labels[hover]" class="mb-1 font-medium text-highlighted">{{ labels[hover] }}</p>
        <p v-for="(s, i) in series" :key="s.name ?? i" class="flex items-center gap-2 text-muted">
          <span :class="['size-2 rounded-full bg-current', textColors[s.color ?? ['primary', 'info', 'warning'][i % 3]]]" />
          {{ s.name }}: <span class="font-medium text-highlighted">{{ formatter(s.data[hover]) }}</span>
        </p>
      </div>
    </div>
    <div v-if="labels.length" class="mt-2 flex justify-between text-xs text-muted">
      <span v-for="(label, i) in labels" :key="i" :class="{ 'hidden sm:inline': i % 2 === 1 }">{{ label }}</span>
    </div>
  </div>
</template>
