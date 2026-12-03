<script setup>
/** AdminProductsFormSpecs — specifications, fit notes and care instructions. */
const form = defineModel({ type: Object, required: true })
</script>

<template>
  <AdminFormCard id="sec-details" class="scroll-mt-4" title="Specifications & care" description="The detail tables on the product page.">
    <UFormField label="Specifications">
      <AdminFormKeyValueList v-model="form.specifications" label-placeholder="e.g. Fabric" value-placeholder="e.g. 100% cotton" add-label="Add specification" :suggestions="['Fabric', 'Work', 'Lining', 'Closure', 'Pack contains']" />
    </UFormField>
    <UFormField label="Fit notes">
      <AdminFormKeyValueList v-model="form.fitInstructions" label-placeholder="e.g. Model height" value-placeholder="e.g. 5'7&quot;" add-label="Add fit note" :suggestions="['Model height', 'Model wears', 'Bust', 'Length']" />
    </UFormField>
    <UFormField label="Care instructions"><UInputTags v-model="form.careInstructions" placeholder="Hand wash cold, dry in shade…" class="w-full" /></UFormField>
  </AdminFormCard>
</template>
