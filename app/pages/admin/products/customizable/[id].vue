<script setup>
const route = useRoute()
const products = useMockData('products')
// TODO: replace with useFetch(`/api/products?id=${route.params.id}`)
const product = products.value.find((p) => p.id === route.params.id && p.type === 'CUSTOM') ?? null
const { form, saving, dirty, disCountPrice, checklist, progress, save, scrollTo } = useProductForm(product, { type: 'CUSTOM' })
</script>

<template>
  <AdminPageWrapper
    :title="product ? 'Edit customisable product' : 'Product not found'"
    :breadcrumb-label="product?.title ?? 'Not found'"
    :description="product?.title"
    width="wide"
  >
    <AdminPageSection v-if="!product">
      <AdminFeedbackEmptyState title="We couldn't find that product" icon="i-lucide-package-x"><UButton to="/admin/products/customizable">Back to customisable products</UButton></AdminFeedbackEmptyState>
    </AdminPageSection>

    <template v-else>
      <AdminProductsFormBasics v-model="form" />
      <AdminProductsFormMedia v-model="form" />
      <AdminProductsFormPricing v-model="form" :selling-price="disCountPrice" />
      <AdminCustomizableFormSettings v-model="form" />
      <AdminCustomizableBuilder v-model="form" />
    </template>

    <template v-if="product" #aside>
      <AdminProductsFormOrganization v-model="form" lock-type />
      <AdminPageSection title="Customer preview" description="Try the options as a customer would.">
        <AdminCustomizablePreview :title="form.title" :base-price="disCountPrice" :groups="form.customizations" />
      </AdminPageSection>
      <AdminProductsFormChecklist :items="checklist" :progress="progress" @jump="scrollTo" />
    </template>

    <template v-if="product" #footer>
      <AdminFormActions :dirty="dirty" :loading="saving" @save="save()" @cancel="navigateTo('/admin/products/customizable')" />
    </template>
  </AdminPageWrapper>
</template>
