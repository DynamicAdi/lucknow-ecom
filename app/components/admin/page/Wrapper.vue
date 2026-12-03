<script setup>
/**
 * AdminPageWrapper — the shell every admin page is built with.
 *
 * Layout (top to bottom):  navbar (breadcrumbs) → tabs → header → stats → filters → body (+ aside) → footer
 * Every region is a slot, so a page only fills in what it needs.
 *
 * Props
 *  - title / description : page heading (or use the #title / #description slots)
 *  - breadcrumbLabel     : last breadcrumb on detail pages (defaults to `title`)
 *  - tabs                : show the sub-navigation of the parent route (default true)
 *  - width               : 'full' | 'wide' | 'narrow'  → max width of the content area
 *
 * Slots
 *  navbar-right · header · title · description · actions · tabs · stats · filters · default · aside · footer
 */
const props = defineProps({
  title: { type: String, default: '' },
  description: { type: String, default: '' },
  breadcrumbLabel: { type: String, default: '' },
  tabs: { type: Boolean, default: true },
  width: { type: String, default: 'full', validator: (v) => ['full', 'wide', 'narrow'].includes(v) }
})

const { tabs: navTabs, buildBreadcrumbs } = useAdminNav()
const breadcrumbs = computed(() => buildBreadcrumbs(props.breadcrumbLabel || props.title))

const widthClass = computed(
  () => ({ full: 'max-w-none', wide: 'max-w-7xl', narrow: 'max-w-4xl' })[props.width]
)
</script>

<template>
  <div class="flex min-h-0 flex-1 flex-col">
    <!-- Top bar: sidebar toggle (mobile) + breadcrumbs -->
    <UDashboardNavbar :ui="{ root: 'shrink-0' }">
      <template #title>
        <AdminPageBreadcrumbs :items="breadcrumbs" />
      </template>
      <template #right>
        <slot name="navbar-right" />
      </template>
    </UDashboardNavbar>

    <!-- Sub-navigation for parent routes -->
    <slot name="tabs">
      <AdminPageTabs v-if="tabs && navTabs.length > 1" :items="navTabs" />
    </slot>

    <!-- Scrollable content -->
    <div class="min-h-0 flex-1 overflow-y-auto">
      <div :class="['mx-auto w-full space-y-6 p-4 sm:p-6', widthClass]">
        <slot name="header">
          <AdminPageHeader :title="title" :description="description">
            <template v-if="$slots.title" #title><slot name="title" /></template>
            <template v-if="$slots.description" #description><slot name="description" /></template>
            <template v-if="$slots.actions" #actions><slot name="actions" /></template>
          </AdminPageHeader>
        </slot>

        <slot name="stats" />
        <slot name="filters" />

        <div :class="$slots.aside ? 'grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]' : ''">
          <div class="min-w-0 space-y-6">
            <slot />
          </div>
          <aside v-if="$slots.aside" class="min-w-0 space-y-6">
            <slot name="aside" />
          </aside>
        </div>
      </div>
    </div>

    <!-- Sticky action bar (forms) -->
    <div v-if="$slots.footer" class="shrink-0 border-t border-default bg-default/90 px-4 py-3 backdrop-blur sm:px-6">
      <div :class="['mx-auto w-full', widthClass]">
        <slot name="footer" />
      </div>
    </div>
  </div>
</template>
