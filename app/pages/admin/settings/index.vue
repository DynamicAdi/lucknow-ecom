<script setup>
const { form, dirty, saving, save, reset } = useSettingsForm({
  name: 'Chikankari Co.', tagline: 'Handcrafted chikankari from Lucknow', email: 'hello@example.com', phone: '', address: '',
  currency: 'INR', timezone: 'Asia/Kolkata', maintenance: false
})
const currencies = [{ label: 'Indian Rupee (₹)', value: 'INR' }, { label: 'US Dollar ($)', value: 'USD' }]
const timezones = ['Asia/Kolkata', 'Asia/Dubai', 'Europe/London', 'America/New_York']
</script>

<template>
  <AdminPageWrapper title="General settings" description="Your store's identity and basics." width="wide">
    <AdminFormCard title="Store details" description="Shown in emails, invoices and the storefront footer.">
      <UFormField label="Store name"><UInput v-model="form.name" class="w-full" /></UFormField>
      <UFormField label="Tagline"><UInput v-model="form.tagline" class="w-full" /></UFormField>
      <div class="grid gap-4 sm:grid-cols-2">
        <UFormField label="Support email"><UInput v-model="form.email" type="email" class="w-full" /></UFormField>
        <UFormField label="Phone"><UInput v-model="form.phone" type="tel" class="w-full" /></UFormField>
      </div>
      <UFormField label="Business address"><UTextarea v-model="form.address" :rows="3" class="w-full" /></UFormField>
    </AdminFormCard>
    <AdminFormCard title="Regional" description="Prices and dates follow these settings.">
      <div class="grid gap-4 sm:grid-cols-2">
        <UFormField label="Currency"><USelect v-model="form.currency" :items="currencies" class="w-full" /></UFormField>
        <UFormField label="Time zone"><USelect v-model="form.timezone" :items="timezones" class="w-full" /></UFormField>
      </div>
    </AdminFormCard>
    <AdminFormCard title="Store status">
      <AdminFormToggleRow v-model="form.maintenance" label="Maintenance mode" description="Customers see a “back soon” page. Admins can still log in." />
    </AdminFormCard>

    <template #footer><AdminFormActions :dirty="dirty" :loading="saving" @save="save" @cancel="reset" /></template>
  </AdminPageWrapper>
</template>
