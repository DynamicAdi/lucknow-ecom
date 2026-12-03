<script setup>
/**
 * AdminPageSection — a titled card for grouping content inside a page.
 * Slots: header (replaces title block) · actions · default · footer
 * `flush` removes body padding (use it when the body is a table).
 */
defineProps({
  title: { type: String, default: '' },
  description: { type: String, default: '' },
  flush: { type: Boolean, default: false }
})
</script>

<template>
  <section class="overflow-hidden rounded-xl border border-default bg-default">
    <header
      v-if="title || $slots.header || $slots.actions"
      class="flex flex-wrap items-center justify-between gap-3 border-b border-default px-4 py-3 sm:px-5"
    >
      <slot name="header">
        <div class="min-w-0">
          <h2 class="text-sm font-semibold text-highlighted">{{ title }}</h2>
          <p v-if="description" class="text-xs text-muted">{{ description }}</p>
        </div>
      </slot>
      <div v-if="$slots.actions" class="flex flex-wrap items-center gap-2"><slot name="actions" /></div>
    </header>
    <div :class="flush ? '' : 'p-4 sm:p-5'"><slot /></div>
    <footer v-if="$slots.footer" class="border-t border-default px-4 py-3 sm:px-5"><slot name="footer" /></footer>
  </section>
</template>
