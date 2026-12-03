<script setup>
/**
 * AdminFormCard — a settings-style block: title + description on the left, fields on the right (stacked on mobile).
 * Slots: default (fields) · footer (e.g. a Save button for just this block)
 * Set `stacked` to put the title above the fields at every width (good inside narrow asides).
 */
defineProps({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  stacked: { type: Boolean, default: false }
})
</script>

<template>
  <section class="overflow-hidden rounded-xl border border-default bg-default">
    <div :class="['gap-6 p-4 sm:p-5', stacked ? 'space-y-4' : 'grid lg:grid-cols-[16rem_minmax(0,1fr)]']">
      <div>
        <h2 class="text-sm font-semibold text-highlighted">{{ title }}</h2>
        <p v-if="description" class="mt-1 text-sm text-muted">{{ description }}</p>
      </div>
      <div class="min-w-0 space-y-4"><slot /></div>
    </div>
    <footer v-if="$slots.footer" class="flex justify-end gap-2 border-t border-default bg-elevated/30 px-4 py-3 sm:px-5">
      <slot name="footer" />
    </footer>
  </section>
</template>
