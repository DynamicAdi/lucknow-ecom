<script setup>
/** AdminProductsFormShipping — package size, dispatch time, COD and returns. */
const form = defineModel({ type: Object, required: true })
</script>

<template>
  <AdminFormCard id="sec-shipping" class="scroll-mt-4" title="Shipping & returns" description="Used for courier rates and the delivery promise.">
    <div class="grid gap-4 sm:grid-cols-4">
      <UFormField label="Weight (g)"><UInputNumber v-model="form.weightGrams" :min="0" class="w-full" /></UFormField>
      <UFormField label="Length (cm)"><UInputNumber v-model="form.lengthCm" :min="0" class="w-full" /></UFormField>
      <UFormField label="Width (cm)"><UInputNumber v-model="form.widthCm" :min="0" class="w-full" /></UFormField>
      <UFormField label="Height (cm)"><UInputNumber v-model="form.heightCm" :min="0" class="w-full" /></UFormField>
    </div>
    <UFormField label="Ships within (days)"><UInputNumber v-model="form.shipsInDays" :min="0" class="w-full sm:w-40" /></UFormField>
    <AdminFormToggleRow v-model="form.freeShipping" label="Free shipping" description="Always free, regardless of the cart total." />
    <AdminFormToggleRow v-model="form.codAvailable" label="Cash on delivery" />
    <AdminFormToggleRow v-model="form.returnable" label="Returnable" />
    <UFormField v-if="form.returnable" label="Return window (days)"><UInputNumber v-model="form.returnWindowDays" :min="1" class="w-full sm:w-40" /></UFormField>
  </AdminFormCard>
</template>
