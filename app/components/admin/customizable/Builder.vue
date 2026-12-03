<script setup>
/**
 * AdminCustomizableBuilder — the list of customisation groups for a product (design, colour, fabric, text, measurements …).
 * v-model = the product form from useProductForm(); it edits `form.customizations`.
 * Groups can start from the library (data/customizable.js → customizationTemplates) or blank.
 */
import { customizationTemplates, groupFromTemplate } from '~/data/customizable'

const form = defineModel({ type: Object, required: true })
const groups = computed(() => form.value.customizations)

const blankGroup = () => ({ id: newId('grp'), title: '', description: '', type: ['DESIGN'], optionType: 'SELECT', isRequired: true, options: [] })
const addBlank = () => groups.value.push(blankGroup())
const addFromLibrary = (title) => { const g = groupFromTemplate(title); if (g) groups.value.push(g) }
const unused = computed(() => customizationTemplates.map((t) => t.title).filter((t) => !groups.value.some((g) => g.title === t)))
const menu = computed(() => [
  [{ label: 'Blank group', icon: 'i-lucide-plus', onSelect: addBlank }],
  unused.value.map((title) => ({ label: title, icon: 'i-lucide-copy-plus', onSelect: () => addFromLibrary(title) }))
])
function move(i, step) {
  const t = i + step
  if (t < 0 || t >= groups.value.length) return
  const list = [...groups.value]
  ;[list[i], list[t]] = [list[t], list[i]]
  form.value.customizations = list
}
</script>

<template>
  <AdminPageSection id="sec-options" class="scroll-mt-4" title="Customisation options" description="Everything the customer can change before ordering.">
    <template #actions>
      <UDropdownMenu :items="menu" :content="{ align: 'end' }">
        <UButton size="sm" icon="i-lucide-plus" trailing-icon="i-lucide-chevron-down">Add group</UButton>
      </UDropdownMenu>
    </template>

    <div class="space-y-4">
      <AdminFeedbackEmptyState v-if="!groups.length" title="No options yet" description="Start from a ready-made group (design, colour, fabric, neckline, text, measurements) or create your own." icon="i-lucide-palette">
        <UButton v-for="t in ['Embroidery pattern', 'Colour', 'Fabric', 'Embroidery text', 'Body measurements']" :key="t" size="sm" color="neutral" variant="outline" @click="addFromLibrary(t)">+ {{ t }}</UButton>
      </AdminFeedbackEmptyState>

      <AdminCustomizableOptionGroupEditor
        v-for="(g, i) in groups" :key="g.id" v-model="groups[i]" :index="i" :count="groups.length"
        @remove="groups.splice(i, 1)" @move="move(i, $event)"
      />

      <div v-if="groups.length && unused.length" class="flex flex-wrap items-center gap-2 border-t border-default pt-4">
        <span class="text-xs text-muted">Quick add:</span>
        <UButton v-for="t in unused.slice(0, 6)" :key="t" size="xs" color="neutral" variant="ghost" @click="addFromLibrary(t)">+ {{ t }}</UButton>
      </div>
    </div>
  </AdminPageSection>
</template>
