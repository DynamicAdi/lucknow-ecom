// Reads ADMIN_NAV and the current route to produce breadcrumbs + sub-navigation tabs.
// Used by <AdminPageWrapper>; you rarely need to call it yourself.

const normalize = (path = '') => (path.length > 1 ? path.replace(/\/+$/, '') : path)
const matches = (path, to) => path === to || path.startsWith(`${to}/`)

export function useAdminNav() {
  const route = useRoute()
  const path = computed(() => normalize(route.path))

  // The nav group (sidebar item) the current route belongs to.
  const group = computed(() => {
    let best = null
    let bestLength = -1
    for (const item of ADMIN_NAV) {
      if (item.to === '/admin') continue
      const candidates = [item.to, ...(item.children?.map((child) => child.to) ?? [])]
      for (const to of candidates) {
        if (matches(path.value, to) && to.length > bestLength) {
          best = item
          bestLength = to.length
        }
      }
    }
    return best
  })

  // The most specific child of the group that matches the current path.
  const child = computed(() => {
    const children = group.value?.children ?? []
    return children
      .filter((c) => matches(path.value, c.to))
      .sort((a, b) => b.to.length - a.to.length)[0] ?? null
  })

  // Sub-navigation for parent routes (Products > All / New / Variants …).
  const tabs = computed(() =>
    (group.value?.children ?? []).map((c) => ({
      label: c.label,
      to: c.to,
      active: child.value?.to === c.to
    }))
  )

  // `current` is the page title, used as the last crumb on detail pages (e.g. /admin/products/abc123).
  const buildBreadcrumbs = (current) => {
    const crumbs = [{ label: 'Dashboard', to: '/admin', icon: 'i-lucide-house' }]
    if (!group.value) return crumbs
    crumbs.push({ label: group.value.label, to: group.value.children ? undefined : group.value.to })
    if (child.value) {
      crumbs.push({ label: child.value.label, to: child.value.to })
    }
    const onChildRoot = child.value?.to === path.value || group.value.to === path.value
    if (current && !onChildRoot) crumbs.push({ label: current })
    // On the child's own page the last crumb is the page itself, so it shouldn't be a link.
    if (onChildRoot && crumbs.length > 1) delete crumbs[crumbs.length - 1].to
    return crumbs
  }

  return { group, child, tabs, buildBreadcrumbs }
}
