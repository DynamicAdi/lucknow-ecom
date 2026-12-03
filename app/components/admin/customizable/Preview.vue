<script setup>
/**
 * AdminCustomizablePreview — a live, interactive mock of what the customer sees on the product page.
 * Props: title · basePrice (selling price) · groups (same shape the builder edits).
 */
const props = defineProps({
  title: { type: String, default: 'Your product' },
  basePrice: { type: Number, default: 0 },
  groups: { type: Array, default: () => [] }
})

const sel = reactive({}) // groupId → option id | option id[] | { [optionId]: text }
function sync() {
  const ids = new Set(props.groups.map((g) => g.id))
  for (const k of Object.keys(sel)) if (!ids.has(k)) delete sel[k]
  for (const g of props.groups) {
    if (g.id in sel) continue
    if (g.optionType === 'SELECT') sel[g.id] = (g.options.find((o) => o.isDefault && o.isAvailable) ?? (g.isRequired ? g.options.find((o) => o.isAvailable) : null))?.id ?? ''
    else if (g.optionType === 'MULTI_SELECT') sel[g.id] = g.options.filter((o) => o.isDefault).map((o) => o.id)
    else sel[g.id] = {}
  }
}
watch(() => props.groups.map((g) => g.id + g.optionType + g.options.length).join('|'), sync, { immediate: true })

const extras = computed(() => {
  let sum = 0
  for (const g of props.groups) {
    const v = sel[g.id]
    if (g.optionType === 'SELECT') sum += g.options.find((o) => o.id === v)?.price ?? 0
    else if (g.optionType === 'MULTI_SELECT') sum += g.options.filter((o) => v?.includes(o.id)).reduce((s, o) => s + (o.price || 0), 0)
    else sum += g.options.filter((o) => String(v?.[o.id] ?? '').trim()).reduce((s, o) => s + (o.price || 0), 0)
  }
  return sum
})
const toggleMulti = (g, id) => {
  const list = sel[g.id]
  const i = list.indexOf(id)
  if (i >= 0) list.splice(i, 1)
  else list.push(id)
}
const chosenLabel = (g) => g.options.find((o) => o.id === sel[g.id])?.title
</script>

<template>
  <div class="space-y-5">
    <div>
      <p class="truncate font-semibold text-highlighted">{{ title || 'Your product' }}</p>
      <p class="text-sm text-muted">Customise it your way</p>
    </div>

    <p v-if="!groups.length" class="rounded-lg border border-dashed border-default p-4 text-center text-sm text-muted">Add a customisation group to see how it looks to customers.</p>

    <div v-for="g in groups" :key="g.id" class="space-y-2">
      <div class="flex items-baseline justify-between gap-2">
        <p class="text-sm font-medium text-highlighted">{{ g.title || 'Untitled' }}<span v-if="g.isRequired" class="text-error"> *</span></p>
        <span v-if="g.optionType === 'SELECT' && chosenLabel(g)" class="truncate text-xs text-muted">{{ chosenLabel(g) }}</span>
      </div>
      <p v-if="g.description" class="text-xs text-muted">{{ g.description }}</p>

      <!-- choose one / many -->
      <div v-if="g.optionType === 'SELECT' || g.optionType === 'MULTI_SELECT'" class="flex flex-wrap gap-2">
        <template v-for="o in g.options.filter((x) => x.isAvailable)" :key="o.id">
          <button
            v-if="g.type.includes('COLOR')"
            type="button" :title="`${o.title}${o.price ? ` (+${formatCurrency(o.price)})` : ''}`" :aria-label="o.title"
            :class="['size-8 rounded-full border-2 transition', (g.optionType === 'SELECT' ? sel[g.id] === o.id : sel[g.id]?.includes(o.id)) ? 'border-primary ring-2 ring-primary/30' : 'border-default']"
            :style="{ backgroundColor: o.colorHex || '#ccc' }"
            @click="g.optionType === 'SELECT' ? (sel[g.id] = o.id) : toggleMulti(g, o.id)"
          />
          <button
            v-else
            type="button"
            :class="['rounded-lg border px-3 py-1.5 text-left text-xs transition', (g.optionType === 'SELECT' ? sel[g.id] === o.id : sel[g.id]?.includes(o.id)) ? 'border-primary bg-primary/10 text-highlighted' : 'border-default text-default hover:border-accented']"
            @click="g.optionType === 'SELECT' ? (sel[g.id] = o.id) : toggleMulti(g, o.id)"
          >
            <img v-if="o.image" :src="o.image" alt="" class="mb-1 h-10 w-full rounded object-cover">
            <span class="block font-medium">{{ o.title || 'Option' }}</span>
            <span v-if="o.price" class="text-muted">+{{ formatCurrency(o.price) }}</span>
          </button>
        </template>
      </div>

      <!-- text boxes -->
      <div v-else class="space-y-2">
        <div v-for="o in g.options" :key="o.id">
          <UInput v-model="sel[g.id][o.id]" :placeholder="o.placeholder || o.title" :maxlength="o.maxLength || undefined" class="w-full" :aria-label="o.title">
            <template v-if="o.title && g.optionType === 'MULTI_INPUT'" #leading><span class="text-xs text-muted">{{ o.title }}</span></template>
          </UInput>
          <p v-if="o.price || o.subtitle" class="mt-0.5 text-xs text-muted">{{ o.subtitle }} <span v-if="o.price">(+{{ formatCurrency(o.price) }})</span></p>
        </div>
      </div>
    </div>

    <div class="space-y-1 border-t border-default pt-4 text-sm">
      <div class="flex justify-between text-muted"><span>Base price</span><span>{{ formatCurrency(basePrice) }}</span></div>
      <div class="flex justify-between text-muted"><span>Customisation</span><span>+{{ formatCurrency(extras) }}</span></div>
      <div class="flex justify-between text-base font-semibold text-highlighted"><span>Total</span><span>{{ formatCurrency(basePrice + extras) }}</span></div>
    </div>
  </div>
</template>
