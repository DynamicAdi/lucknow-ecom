<script setup>
/** AdminProductsFormInventory — stock rules and a size × colour variant matrix. */
const form = defineModel({ type: Object, required: true })

function generate() {
  const f = form.value
  const sizes = f.sizes.length ? f.sizes : ['Free']
  const colors = f.colors.length ? f.colors : ['Default']
  const existing = new Map(f.variants.map((v) => [`${v.size}|${v.color}`, v]))
  const base = f.sku || 'SKU'
  f.variants = sizes.flatMap((size) =>
    colors.map((color) => existing.get(`${size}|${color}`) ?? { size, color, sku: `${base}-${size}-${color.slice(0, 3)}`.toUpperCase().replace(/\s+/g, ''), price: null, stock: 0 })
  )
}
const total = computed(() => form.value.variants.reduce((s, v) => s + (Number(v.stock) || 0), 0))
</script>

<template>
  <AdminFormCard id="sec-inventory" class="scroll-mt-4" title="Inventory" description="Stock levels and per-variant counts.">
    <AdminFormToggleRow v-model="form.trackInventory" label="Track inventory" description="Turn off for items you can always make or restock." />
    <template v-if="form.trackInventory">
      <div class="grid gap-4 sm:grid-cols-3">
        <UFormField v-if="!form.variants.length" label="Stock on hand"><UInputNumber v-model="form.stock" :min="0" class="w-full" /></UFormField>
        <UFormField v-else label="Total across variants"><UInput :model-value="total" readonly class="w-full" /></UFormField>
        <UFormField label="Low-stock alert at"><UInputNumber v-model="form.lowStockThreshold" :min="0" class="w-full" /></UFormField>
      </div>
      <AdminFormToggleRow v-model="form.allowBackorder" label="Allow backorders" description="Keep selling when stock reaches zero." />
    </template>

    <div class="space-y-3 border-t border-default pt-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p class="text-sm font-medium text-highlighted">Variants</p>
          <p class="text-xs text-muted">One row per size × colour. Add sizes and colours under Attributes first.</p>
        </div>
        <UButton size="sm" color="neutral" variant="outline" icon="i-lucide-wand-sparkles" @click="generate">Generate from sizes & colours</UButton>
      </div>

      <div v-if="form.variants.length" class="overflow-x-auto rounded-lg border border-default">
        <table class="w-full min-w-[34rem] text-sm">
          <thead class="bg-elevated/40 text-left text-xs uppercase tracking-wide text-muted">
            <tr><th class="px-3 py-2">Variant</th><th class="px-3 py-2">SKU</th><th class="px-3 py-2">Price override</th><th class="px-3 py-2">Stock</th><th class="w-px" /></tr>
          </thead>
          <tbody class="divide-y divide-default">
            <tr v-for="(v, i) in form.variants" :key="v.sku + i">
              <td class="whitespace-nowrap px-3 py-2 text-highlighted">{{ v.size }} / {{ v.color }}</td>
              <td class="px-3 py-2"><UInput v-model="v.sku" size="sm" class="w-36" :aria-label="`SKU for ${v.size} ${v.color}`" /></td>
              <td class="px-3 py-2"><UInput v-model.number="v.price" type="number" min="0" size="sm" placeholder="Same" class="w-28" :aria-label="`Price for ${v.size} ${v.color}`" /></td>
              <td class="px-3 py-2"><UInput v-model.number="v.stock" type="number" min="0" size="sm" class="w-24" :aria-label="`Stock for ${v.size} ${v.color}`" /></td>
              <td class="px-2"><UButton icon="i-lucide-x" color="neutral" variant="ghost" size="xs" aria-label="Remove variant" @click="form.variants.splice(i, 1)" /></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </AdminFormCard>
</template>
