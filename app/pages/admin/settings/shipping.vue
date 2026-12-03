<script setup>
const { form, dirty, saving, save, reset } = useSettingsForm({ freeAbove: 1999, flatRate: 79, expressRate: 149, processingDays: 2, delhivery: true, bluedart: true, indiapost: false, international: false })
</script>

<template>
  <AdminPageWrapper title="Shipping settings" description="Rates, handling time and couriers." width="wide">
    <AdminFormCard title="Rates" description="What customers pay at checkout.">
      <div class="grid gap-4 sm:grid-cols-3">
        <UFormField label="Free shipping above (₹)"><UInputNumber v-model="form.freeAbove" :min="0" class="w-full" /></UFormField>
        <UFormField label="Standard rate (₹)"><UInputNumber v-model="form.flatRate" :min="0" class="w-full" /></UFormField>
        <UFormField label="Express rate (₹)"><UInputNumber v-model="form.expressRate" :min="0" class="w-full" /></UFormField>
      </div>
    </AdminFormCard>
    <AdminFormCard title="Handling" description="Shown to customers as the dispatch estimate.">
      <UFormField label="Processing time (days)"><UInputNumber v-model="form.processingDays" :min="0" class="w-full sm:w-40" /></UFormField>
    </AdminFormCard>
    <AdminFormCard title="Couriers">
      <AdminFormToggleRow v-model="form.delhivery" label="Delhivery" />
      <AdminFormToggleRow v-model="form.bluedart" label="Bluedart" />
      <AdminFormToggleRow v-model="form.indiapost" label="India Post" />
      <AdminFormToggleRow v-model="form.international" label="Ship internationally" description="Needs an international courier connected under Integrations." />
    </AdminFormCard>
    <template #footer><AdminFormActions :dirty="dirty" :loading="saving" @save="save" @cancel="reset" /></template>
  </AdminPageWrapper>
</template>
