<script setup>
/** AdminProductsFormAttributes — material, craft, fit details, sizes, colours, highlights. */
const form = defineModel({ type: Object, required: true })
const quickSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free']
const toggleSize = (s) => {
  const list = form.value.sizes
  const i = list.indexOf(s)
  if (i >= 0) list.splice(i, 1)
  else list.push(s)
}
const materials = ['Cotton', 'Mulmul', 'Georgette', 'Organza', 'Rayon', 'Silk Blend', 'Chiffon', 'Linen']
const works = ['Chikankari', 'Zardozi', 'Block print', 'Bandhani', 'Gota patti', 'Plain']
const necklines = ['Round', 'V-neck', 'Boat', 'Collar', 'Keyhole', 'Square']
const sleeves = ['Sleeveless', 'Short', 'Three-quarter', 'Full', 'Bell']
const lengths = ['Short', 'Knee', 'Calf', 'Ankle', 'Floor']
const fits = ['Slim', 'Regular', 'Relaxed', 'Flared']
</script>

<template>
  <AdminFormCard id="sec-attributes" class="scroll-mt-4" title="Attributes" description="Shown as filters and in the product details.">
    <div class="grid gap-4 sm:grid-cols-2">
      <UFormField label="Material" required><USelect v-model="form.material" :items="materials" placeholder="Choose" class="w-full" /></UFormField>
      <UFormField label="Craft / work"><USelect v-model="form.work" :items="works" placeholder="Choose" class="w-full" /></UFormField>
      <UFormField label="Pattern"><UInput v-model="form.pattern" placeholder="Floral, geometric, plain…" class="w-full" /></UFormField>
      <UFormField label="Occasion"><UInputTags v-model="form.occasion" placeholder="Casual, Festive, Wedding" class="w-full" /></UFormField>
    </div>
    <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <UFormField label="Neckline"><USelect v-model="form.neckline" :items="necklines" placeholder="—" class="w-full" /></UFormField>
      <UFormField label="Sleeves"><USelect v-model="form.sleeveType" :items="sleeves" placeholder="—" class="w-full" /></UFormField>
      <UFormField label="Length"><USelect v-model="form.length" :items="lengths" placeholder="—" class="w-full" /></UFormField>
      <UFormField label="Fit"><USelect v-model="form.fit" :items="fits" placeholder="—" class="w-full" /></UFormField>
    </div>
    <UFormField label="Sizes" help="Tap to toggle, or type your own below.">
      <div class="mb-2 flex flex-wrap gap-2">
        <UButton v-for="s in quickSizes" :key="s" size="sm" :color="form.sizes.includes(s) ? 'primary' : 'neutral'" :variant="form.sizes.includes(s) ? 'solid' : 'outline'" @click="toggleSize(s)">{{ s }}</UButton>
      </div>
      <UInputTags v-model="form.sizes" placeholder="Add a size" class="w-full" />
    </UFormField>
    <UFormField label="Colours"><UInputTags v-model="form.colors" placeholder="Ivory, Peach…" class="w-full" /></UFormField>
    <UFormField label="Highlights" help="Short selling points shown as bullets."><UInputTags v-model="form.highlights" placeholder="Hand-embroidered, side pockets…" class="w-full" /></UFormField>
  </AdminFormCard>
</template>
