// Category names for <USelect>s. Uses the real /api/category list; falls back to the sample names
// when the API is empty or unreachable so forms still work during UI development.
import { productCategories } from '~/data/catalog'

export function useCategoryOptions() {
  const { data } = useFetch('/api/category', { query: { limit: 100 }, lazy: true, default: () => ({ data: [] }) })
  return computed(() => {
    const names = (Array.isArray(data.value?.data) ? data.value.data : []).map((c) => c.name)
    return names.length ? names : productCategories
  })
}
