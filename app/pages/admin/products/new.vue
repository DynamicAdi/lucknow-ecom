<script setup>
const { form, saving, dirty, disCountPrice, checklist, progress, save, scrollTo } = useProductForm()
</script>

<template>
  <AdminPageWrapper title="Add new product" description="Fill in the details, then publish when you're ready." width="wide">
    <template #actions>
      <UButton color="neutral" variant="outline" to="/admin/products/customizable/new" icon="i-lucide-palette">Customisable product</UButton>
      <UButton color="neutral" variant="ghost" to="/admin/products">Discard</UButton>
    </template>

    <AdminProductsFormBasics v-model="form" />
    <AdminProductsFormMedia v-model="form" />
    <AdminProductsFormPricing v-model="form" :selling-price="disCountPrice" />
    <AdminProductsFormInventory v-model="form" />
    <AdminProductsFormAttributes v-model="form" />
    <AdminProductsFormSpecs v-model="form" />
    <AdminProductsFormShipping v-model="form" />
    <AdminProductsFormSeo v-model="form" />

    <template #aside>
      <AdminProductsFormOrganization v-model="form" />
      <AdminProductsFormChecklist :items="checklist" :progress="progress" @jump="scrollTo" />
    </template>

    <template #footer>
      <AdminFormActions dirty :loading="saving" save-label="Publish product" draft-label="Save as draft" cancel-label="Discard"
        @save="save('ACTIVE')" @draft="save('DRAFT')" @cancel="navigateTo('/admin/products')" />
    </template>
  </AdminPageWrapper>
</template>
