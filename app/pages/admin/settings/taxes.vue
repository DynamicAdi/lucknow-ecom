<script setup>
const { form, dirty, saving, save, reset } = useSettingsForm({ gst: true, gstin: '', rate: 5, inclusive: true, showBreakdown: true })
</script>

<template>
  <AdminPageWrapper title="Tax settings" description="GST on your products." width="wide">
    <AdminFormCard title="GST">
      <AdminFormToggleRow v-model="form.gst" label="Charge GST" />
      <template v-if="form.gst">
        <UFormField label="GSTIN"><UInput v-model="form.gstin" placeholder="22AAAAA0000A1Z5" class="w-full uppercase" /></UFormField>
        <UFormField label="Default rate (%)" help="Apparel under ₹1,000 is usually 5%, above that 12%."><UInputNumber v-model="form.rate" :min="0" :max="28" class="w-full sm:w-40" /></UFormField>
      </template>
    </AdminFormCard>
    <AdminFormCard v-if="form.gst" title="Display" description="How tax appears to customers.">
      <AdminFormToggleRow v-model="form.inclusive" label="Prices include tax" description="Otherwise tax is added at checkout." />
      <AdminFormToggleRow v-model="form.showBreakdown" label="Show tax breakdown on invoices" />
    </AdminFormCard>
    <template #footer><AdminFormActions :dirty="dirty" :loading="saving" @save="save" @cancel="reset" /></template>
  </AdminPageWrapper>
</template>
