<script setup>
/** AdminProductsFormChecklist — completeness meter. Props: items [{ key, label, done, target }] · progress (0–100). Emits `jump` (target id). */
defineProps({ items: { type: Array, required: true }, progress: { type: Number, default: 0 } })
defineEmits(['jump'])
</script>

<template>
  <AdminPageSection title="Listing quality">
    <div class="mb-4">
      <div class="mb-1 flex justify-between text-xs"><span class="text-muted">Completeness</span><span class="font-medium text-highlighted">{{ progress }}%</span></div>
      <div class="h-1.5 overflow-hidden rounded-full bg-elevated"><div class="h-full rounded-full bg-primary transition-all" :style="{ width: `${progress}%` }" /></div>
    </div>
    <ul class="space-y-1">
      <li v-for="item in items" :key="item.key">
        <button type="button" class="flex w-full items-center gap-2 rounded px-1 py-1 text-left text-sm hover:bg-elevated" @click="$emit('jump', item.target)">
          <UIcon :name="item.done ? 'i-lucide-circle-check' : 'i-lucide-circle'" :class="['size-4 shrink-0', item.done ? 'text-success' : 'text-muted']" />
          <span :class="item.done ? 'text-muted' : 'text-highlighted'">{{ item.label }}</span>
        </button>
      </li>
    </ul>
  </AdminPageSection>
</template>
