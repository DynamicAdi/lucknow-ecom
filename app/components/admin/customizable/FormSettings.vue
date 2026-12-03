<script setup>
/** AdminCustomizableFormSettings — production rules for made-to-order pieces. */
const form = defineModel({ type: Object, required: true })
</script>

<template>
  <AdminFormCard id="sec-settings" class="scroll-mt-4" title="Made-to-order settings" description="Tell customers how long it takes and how much they can order.">
    <div class="grid gap-4 sm:grid-cols-3">
      <UFormField label="Lead time (days)" required help="Days to make and dispatch"><UInputNumber v-model="form.leadTimeDays" :min="1" class="w-full" /></UFormField>
      <UFormField label="Min. quantity"><UInputNumber v-model="form.minQuantity" :min="1" class="w-full" /></UFormField>
      <UFormField label="Max. quantity"><UInputNumber v-model="form.maxQuantity" :min="1" class="w-full" /></UFormField>
    </div>
    <UFormField label="Note shown to customers"><UTextarea v-model="form.madeToOrderNote" :rows="2" placeholder="Made to order — not eligible for return unless damaged." class="w-full" /></UFormField>
    <AdminFormToggleRow v-model="form.allowReferenceUpload" label="Let customers upload a reference image" description="Useful for custom designs and colour matching." />
    <AdminFormToggleRow v-model="form.returnable" label="Accept returns" description="Most made-to-order pieces are non-returnable." />
  </AdminFormCard>
</template>
