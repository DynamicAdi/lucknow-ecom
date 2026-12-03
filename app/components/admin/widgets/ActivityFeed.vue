<script setup>
/** AdminWidgetsActivityFeed — vertical timeline. Props: items [{ icon?, title, description?, time, tone? }] */
defineProps({ items: { type: Array, required: true } })
const tones = { primary: 'bg-primary/10 text-primary', success: 'bg-success/10 text-success', warning: 'bg-warning/10 text-warning', error: 'bg-error/10 text-error', info: 'bg-info/10 text-info', neutral: 'bg-elevated text-muted' }
</script>

<template>
  <ol class="relative space-y-5">
    <li v-for="(item, i) in items" :key="i" class="relative flex gap-3">
      <span v-if="i < items.length - 1" class="absolute left-4 top-9 -bottom-5 w-px bg-(--ui-border)" />
      <span :class="['z-10 flex size-8 shrink-0 items-center justify-center rounded-full', tones[item.tone ?? 'neutral']]">
        <UIcon :name="item.icon ?? 'i-lucide-circle-dot'" class="size-4" />
      </span>
      <div class="min-w-0 flex-1 pt-0.5">
        <p class="text-sm font-medium text-highlighted">{{ item.title }}</p>
        <p v-if="item.description" class="text-sm text-muted">{{ item.description }}</p>
        <p class="mt-0.5 text-xs text-muted">{{ item.time }}</p>
      </div>
    </li>
  </ol>
</template>
