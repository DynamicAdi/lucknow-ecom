<script setup>
/**
 * AdminFormKeyValueList — editable list of { label, value } rows (specifications, fit notes …).
 * v-model is an array of { label, value }. Props: labelPlaceholder · valuePlaceholder · addLabel · suggestions (string[] of quick-add labels)
 */
const props = defineProps({
  labelPlaceholder: { type: String, default: 'Label' },
  valuePlaceholder: { type: String, default: 'Value' },
  addLabel: { type: String, default: 'Add row' },
  suggestions: { type: Array, default: () => [] }
})
const rows = defineModel({ type: Array, default: () => [] })
const add = (label = '') => rows.value.push({ label, value: '' })
const unused = computed(() => props.suggestions.filter((s) => !rows.value.some((r) => r.label === s)))
</script>

<template>
  <div class="space-y-2">
    <div v-for="(row, i) in rows" :key="i" class="flex items-start gap-2">
      <UInput v-model="row.label" :placeholder="labelPlaceholder" class="w-2/5" :aria-label="`${labelPlaceholder} ${i + 1}`" />
      <UInput v-model="row.value" :placeholder="valuePlaceholder" class="flex-1" :aria-label="`${valuePlaceholder} ${i + 1}`" />
      <UButton icon="i-lucide-trash-2" color="neutral" variant="ghost" aria-label="Remove row" @click="rows.splice(i, 1)" />
    </div>
    <p v-if="!rows.length" class="text-sm text-muted">Nothing added yet.</p>
    <div class="flex flex-wrap items-center gap-2 pt-1">
      <UButton size="sm" color="neutral" variant="outline" icon="i-lucide-plus" @click="add()">{{ addLabel }}</UButton>
      <UButton v-for="s in unused.slice(0, 5)" :key="s" size="xs" color="neutral" variant="ghost" @click="add(s)">+ {{ s }}</UButton>
    </div>
  </div>
</template>
