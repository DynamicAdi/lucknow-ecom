<script setup>
const { form, dirty, saving, save, reset } = useSettingsForm({ upi: true, cards: true, netbanking: true, cod: true, codLimit: 5000, codFee: 40, keyId: '', keySecret: '' })
</script>

<template>
  <AdminPageWrapper title="Payment settings" description="How customers can pay." width="wide">
    <AdminFormCard title="Payment methods" description="Turn off anything you don't want to offer.">
      <AdminFormToggleRow v-model="form.upi" label="UPI" description="GPay, PhonePe, Paytm and others." />
      <AdminFormToggleRow v-model="form.cards" label="Credit & debit cards" />
      <AdminFormToggleRow v-model="form.netbanking" label="Net banking" />
      <AdminFormToggleRow v-model="form.cod" label="Cash on delivery" description="Collected by the courier at the door." />
    </AdminFormCard>
    <AdminFormCard v-if="form.cod" title="Cash on delivery" description="Limits that keep COD risk in check.">
      <div class="grid gap-4 sm:grid-cols-2">
        <UFormField label="Maximum order value (₹)"><UInputNumber v-model="form.codLimit" :min="0" class="w-full" /></UFormField>
        <UFormField label="COD fee (₹)"><UInputNumber v-model="form.codFee" :min="0" class="w-full" /></UFormField>
      </div>
    </AdminFormCard>
    <AdminFormCard title="Payment gateway" description="API keys from your gateway dashboard.">
      <UFormField label="Key ID"><UInput v-model="form.keyId" class="w-full" autocomplete="off" /></UFormField>
      <UFormField label="Key secret" help="Stored server-side; never shown again after saving."><UInput v-model="form.keySecret" type="password" class="w-full" autocomplete="off" /></UFormField>
    </AdminFormCard>
    <template #footer><AdminFormActions :dirty="dirty" :loading="saving" @save="save" @cancel="reset" /></template>
  </AdminPageWrapper>
</template>
