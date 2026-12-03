<script setup>
const { form, dirty, saving, save, reset } = useSettingsForm({ newOrder: true, lowStock: true, lowStockAt: 10, returnRequest: true, newCustomer: false, productRequest: true, dailySummary: false })
</script>

<template>
  <AdminPageWrapper title="Notification settings" description="What should land in your inbox." width="wide">
    <AdminFormCard title="Orders" description="Email alerts for sales activity.">
      <AdminFormToggleRow v-model="form.newOrder" label="New order" />
      <AdminFormToggleRow v-model="form.returnRequest" label="Return or cancellation request" />
      <AdminFormToggleRow v-model="form.dailySummary" label="Daily sales summary" description="One email each morning at 8 AM." />
    </AdminFormCard>
    <AdminFormCard title="Inventory">
      <AdminFormToggleRow v-model="form.lowStock" label="Low stock alert" />
      <UFormField v-if="form.lowStock" label="Alert when stock is at or below"><UInputNumber v-model="form.lowStockAt" :min="1" class="w-full sm:w-40" /></UFormField>
    </AdminFormCard>
    <AdminFormCard title="Community">
      <AdminFormToggleRow v-model="form.newCustomer" label="New customer sign-up" />
      <AdminFormToggleRow v-model="form.productRequest" label="New product request" />
    </AdminFormCard>
    <template #footer><AdminFormActions :dirty="dirty" :loading="saving" @save="save" @cancel="reset" /></template>
  </AdminPageWrapper>
</template>
