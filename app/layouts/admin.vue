<script setup>
// The sidebar is generated from ADMIN_NAV (app/utils/adminNav.js) — edit the menu there.
const open = ref(false)
const close = () => { open.value = false }

// Items with children are collapsible triggers; picking a leaf closes the mobile drawer.
const toMenuItem = (item) =>
  item.children
    ? {
        ...item,
        type: 'trigger',
        defaultOpen: false,
        children: item.children.map((child) => ({
          ...child,
          // "All Products" lives at /admin/products, so it must only be active on that exact path
          exact: item.children.some((other) => other.to.startsWith(`${child.to}/`)),
          onSelect: close
        }))
      }
    : { ...item, onSelect: close }

const links = [ADMIN_NAV.map(toMenuItem), []]
</script>

<template>
  <UDashboardGroup unit="rem">
    <UDashboardSidebar id="default" v-model:open="open" collapsible resizable class="bg-elevated/25"
      :ui="{ footer: 'lg:border-t lg:border-default' }">
      <template #default="{ collapsed }">
        <div class="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto">
          <UDashboardSearchButton :collapsed="collapsed" class="bg-transparent ring-default" />
          <UNavigationMenu :collapsed="collapsed" :items="links[0]" orientation="vertical" tooltip popover class="w-full py-2" />
          <UNavigationMenu :collapsed="collapsed" :items="links[1]" orientation="vertical" tooltip popover class="mt-auto py-2 w-full" />
        </div>
      </template>
      <template #footer>
        <h1>Logout</h1>
      </template>
    </UDashboardSidebar>
    <UDashboardPanel class="min-w-0 flex-1">
      <slot />
    </UDashboardPanel>
    <NotificationsSlideover />
  </UDashboardGroup>
</template>
