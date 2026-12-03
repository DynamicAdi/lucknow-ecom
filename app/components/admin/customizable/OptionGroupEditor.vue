<script setup>
/**
 * AdminCustomizableOptionGroupEditor — edits one customisation group (a Prisma `Customization` + its `customisationOptions`).
 * v-model = group { title, description, type[], optionType, isRequired, options[] }.  Emits: remove · move (-1 | 1)
 *
 * A SELECT / MULTI_SELECT group lists the choices (swatches, designs, fabrics …).
 * An INPUT / MULTI_INPUT group lists the text boxes the customer fills in (embroidery text, measurements …).
 */
defineProps({ index: { type: Number, default: 0 }, count: { type: Number, default: 1 } })
defineEmits(['remove', 'move'])
const group = defineModel({ type: Object, required: true })

const typeItems = [{ label: 'Colour', value: 'COLOR' }, { label: 'Size', value: 'SIZE' }, { label: 'Design', value: 'DESIGN' }, { label: 'Material', value: 'MATERIAL' }]
const kindItems = [
  { label: 'Choose one', value: 'SELECT' }, { label: 'Choose many', value: 'MULTI_SELECT' },
  { label: 'One text box', value: 'INPUT' }, { label: 'Several text boxes', value: 'MULTI_INPUT' }
]
const isInput = computed(() => ['INPUT', 'MULTI_INPUT'].includes(group.value.optionType))
const hasColor = computed(() => group.value.type.includes('COLOR'))
const hasImage = computed(() => group.value.type.some((t) => ['DESIGN', 'MATERIAL'].includes(t)))
const canAdd = computed(() => !(group.value.optionType === 'INPUT' && group.value.options.length >= 1))
const open = ref(true)

function addOption() {
  group.value.options.push({
    id: newId('opt'), title: '', subtitle: '', price: 0, colorHex: hasColor.value ? '#cccccc' : '', image: '',
    placeholder: '', maxLength: null, isDefault: false, isAvailable: true
  })
}
function setDefault(opt) {
  if (group.value.optionType === 'SELECT') for (const o of group.value.options) o.isDefault = o === opt ? !o.isDefault : false
  else opt.isDefault = !opt.isDefault
}
// Switching to a single-input group keeps only the first field.
watch(() => group.value.optionType, (kind) => { if (kind === 'INPUT') group.value.options = group.value.options.slice(0, 1) })
</script>

<template>
  <div class="overflow-hidden rounded-xl border border-default bg-default">
    <div class="flex flex-wrap items-center gap-2 border-b border-default bg-elevated/30 px-3 py-2 sm:px-4">
      <UButton :icon="open ? 'i-lucide-chevron-down' : 'i-lucide-chevron-right'" color="neutral" variant="ghost" size="sm" :aria-label="open ? 'Collapse group' : 'Expand group'" @click="open = !open" />
      <div class="min-w-0 flex-1">
        <p class="truncate text-sm font-semibold text-highlighted">{{ group.title || 'Untitled group' }}</p>
        <p class="text-xs text-muted">{{ group.options.length }} {{ isInput ? 'field' : 'option' }}{{ group.options.length === 1 ? '' : 's' }} · {{ kindItems.find((k) => k.value === group.optionType)?.label }}<span v-if="group.isRequired"> · Required</span></p>
      </div>
      <UButton icon="i-lucide-arrow-up" color="neutral" variant="ghost" size="sm" :disabled="index === 0" aria-label="Move group up" @click="$emit('move', -1)" />
      <UButton icon="i-lucide-arrow-down" color="neutral" variant="ghost" size="sm" :disabled="index === count - 1" aria-label="Move group down" @click="$emit('move', 1)" />
      <UButton icon="i-lucide-trash-2" color="error" variant="ghost" size="sm" aria-label="Delete group" @click="$emit('remove')" />
    </div>

    <div v-show="open" class="space-y-4 p-4">
      <div class="grid gap-4 sm:grid-cols-2">
        <UFormField label="Group title" required><UInput v-model="group.title" placeholder="e.g. Neckline" class="w-full" /></UFormField>
        <UFormField label="How customers answer"><USelect v-model="group.optionType" :items="kindItems" class="w-full" /></UFormField>
        <UFormField label="Kind of customisation" help="Controls swatches (colour) and preview images (design, material)."><USelect v-model="group.type" multiple :items="typeItems" placeholder="Choose" class="w-full" /></UFormField>
        <UFormField label="Help text"><UInput v-model="group.description" placeholder="Shown under the group title" class="w-full" /></UFormField>
      </div>
      <AdminFormToggleRow v-model="group.isRequired" label="Required" description="Customers must answer before adding to cart." />

      <div class="space-y-2">
        <p class="text-sm font-medium text-highlighted">{{ isInput ? 'Fields' : 'Options' }}</p>
        <div v-for="(opt, i) in group.options" :key="opt.id" class="rounded-lg border border-default p-3">
          <div class="grid gap-3 sm:grid-cols-12">
            <UFormField :label="isInput ? 'Field label' : 'Option'" class="sm:col-span-5"><UInput v-model="opt.title" :placeholder="isInput ? 'e.g. Bust' : 'e.g. V-neck'" class="w-full" /></UFormField>
            <UFormField label="Extra charge (₹)" class="sm:col-span-3"><UInputNumber v-model="opt.price" :min="0" class="w-full" /></UFormField>
            <UFormField v-if="isInput" label="Max characters" class="sm:col-span-3"><UInputNumber v-model="opt.maxLength" :min="1" class="w-full" /></UFormField>
            <UFormField v-else-if="hasColor" label="Swatch" class="sm:col-span-3">
              <div class="flex items-center gap-2"><input v-model="opt.colorHex" type="color" class="h-8 w-10 cursor-pointer rounded border border-default bg-transparent" :aria-label="`Colour for ${opt.title}`"><UInput v-model="opt.colorHex" class="flex-1" /></div>
            </UFormField>
            <div class="flex items-end justify-end sm:col-span-1"><UButton icon="i-lucide-x" color="neutral" variant="ghost" aria-label="Remove" @click="group.options.splice(i, 1)" /></div>
            <UFormField v-if="isInput" label="Placeholder" class="sm:col-span-6"><UInput v-model="opt.placeholder" placeholder="e.g. inches" class="w-full" /></UFormField>
            <UFormField v-if="!isInput" label="Short note" class="sm:col-span-6"><UInput v-model="opt.subtitle" placeholder="Optional" class="w-full" /></UFormField>
            <UFormField v-if="!isInput && hasImage" label="Preview image URL" class="sm:col-span-6"><UInput v-model="opt.image" placeholder="https://…" class="w-full" /></UFormField>
          </div>
          <div v-if="!isInput" class="mt-3 flex flex-wrap gap-4 text-sm">
            <label class="flex items-center gap-2"><USwitch :model-value="opt.isDefault" size="sm" @update:model-value="setDefault(opt)" /> Pre-selected</label>
            <label class="flex items-center gap-2"><USwitch v-model="opt.isAvailable" size="sm" /> Available</label>
          </div>
        </div>
        <UButton v-if="canAdd" size="sm" color="neutral" variant="outline" icon="i-lucide-plus" @click="addOption">{{ isInput ? 'Add field' : 'Add option' }}</UButton>
      </div>
    </div>
  </div>
</template>
