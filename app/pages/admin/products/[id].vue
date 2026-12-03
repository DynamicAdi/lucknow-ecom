<script setup>
const route = useRoute()
const products = useMockData('products')
// TODO: replace with useFetch(`/api/products?id=${route.params.id}`)
const product = products.value.find((p) => p.id === route.params.id) ?? null

// Customisable products are edited in the builder.
if (product?.type === 'CUSTOM') await navigateTo(`/admin/products/customizable/${product.id}`, { replace: true })

const { form, saving, dirty, disCountPrice, checklist, progress, save, scrollTo } = useProductForm(product)
</script>

<template>
  <AdminPageWrapper
    :title="product ? 'Edit product' : 'Product not found'"
    :breadcrumb-label="product?.title ?? 'Not found'"
    :description="product?.title"
    width="wide"
  >
    <AdminPageSection v-if="!product">
      <AdminFeedbackEmptyState title="We couldn't find that product" description="It may have been deleted." icon="i-lucide-package-x">
        <UButton to="/admin/products">Back to products</UButton>
      </AdminFeedbackEmptyState>
    </AdminPageSection>

    <template v-else>
      <AdminProductsFormBasics v-model="form" />
      <AdminProductsFormMedia v-model="form" />
      <AdminProductsFormPricing v-model="form" :selling-price="disCountPrice" />
      <AdminProductsFormInventory v-model="form" />
      <AdminProductsFormAttributes v-model="form" />
      <AdminProductsFormSpecs v-model="form" />
      <AdminProductsFormShipping v-model="form" />
      <AdminProductsFormSeo v-model="form" />
    </template>

    <template v-if="product" #aside>
      <AdminProductsFormOrganization v-model="form" />
      <AdminProductsFormChecklist :items="checklist" :progress="progress" @jump="scrollTo" />
    </template>

    <template v-if="product" #footer>
      <AdminFormActions :dirty="dirty" :loading="saving" @save="save()" @cancel="navigateTo('/admin/products')" />
    </template>
  </AdminPageWrapper>
</template>
