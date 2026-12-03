<script setup>
const { form, saving, disCountPrice, checklist, progress, save, scrollTo } = useProductForm(null, { type: 'CUSTOM' })
</script>

<template>
  <AdminPageWrapper title="New customisable product" description="Build a product customers can personalise on the storefront." width="wide">
    <template #actions><UButton color="neutral" variant="ghost" to="/admin/products/customizable">Discard</UButton></template>

    <AdminProductsFormBasics v-model="form" />
    <AdminProductsFormMedia v-model="form" />
    <AdminProductsFormPricing v-model="form" :selling-price="disCountPrice" />
    <AdminCustomizableFormSettings v-model="form" />
    <AdminCustomizableBuilder v-model="form" />

    <template #aside>
      <AdminProductsFormOrganization v-model="form" lock-type />
      <AdminPageSection title="Customer preview" description="Try the options as a customer would.">
        <AdminCustomizablePreview :title="form.title" :base-price="disCountPrice" :groups="form.customizations" />
      </AdminPageSection>
      <AdminProductsFormChecklist :items="checklist" :progress="progress" @jump="scrollTo" />
    </template>

    <template #footer>
      <AdminFormActions dirty :loading="saving" save-label="Publish product" draft-label="Save as draft" cancel-label="Discard"
        @save="save('ACTIVE')" @draft="save('DRAFT')" @cancel="navigateTo('/admin/products/customizable')" />
    </template>
  </AdminPageWrapper>
</template>
