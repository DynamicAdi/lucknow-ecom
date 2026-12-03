// Single source of truth for the super-admin navigation.
//
// - layouts/admin.vue reads it to build the sidebar
// - useAdminNav() reads it to build breadcrumbs and the sub-navigation tabs
//
// To add a page: add an item here, then create the matching file in app/pages/admin/.
// Items with `children` are "parent routes" (they get a nested route file, see GUIDE.md).

export const ADMIN_NAV = [
  { label: 'Dashboard', icon: 'ion:analytics-outline', to: '/admin', exact: true },
  {
    label: 'Products',
    icon: 'i-lucide-package',
    to: '/admin/products',
    children: [
      { label: 'All Products', to: '/admin/products' },
      { label: 'Add New Product', to: '/admin/products/new' },
      { label: 'Customizable Products', to: '/admin/products/customizable' },
      { label: 'Product Variants', to: '/admin/products/variants' },
      { label: 'Featured Products', to: '/admin/products/featured' },
      { label: 'Product Status', to: '/admin/products/status' },
      { label: 'Bulk Actions', to: '/admin/products/bulk-actions' }
    ]
  },
  {
    label: 'Catalog',
    icon: 'i-lucide-folders',
    to: '/admin/categories',
    children: [
      { label: 'Categories', to: '/admin/categories' },
      { label: 'Subcategories', to: '/admin/categories/sub-categories' },
      { label: 'Brands', to: '/admin/brands' },
      { label: 'Attributes', to: '/admin/attributes' },
      { label: 'Collections', to: '/admin/collections' }
    ]
  },
  {
    label: 'Inventory',
    icon: 'i-lucide-warehouse',
    to: '/admin/inventory',
    children: [
      { label: 'Stock Overview', to: '/admin/inventory' },
      { label: 'Stock Adjustments', to: '/admin/inventory/adjustments' },
      { label: 'Low Stock', to: '/admin/inventory/low-stock' },
      { label: 'Out of Stock', to: '/admin/inventory/out-of-stock' },
      { label: 'Inventory History', to: '/admin/inventory/history' }
    ]
  },
  {
    label: 'Orders',
    icon: 'i-lucide-shopping-cart',
    to: '/admin/orders',
    children: [
      { label: 'All Orders', to: '/admin/orders' },
      { label: 'Pending Orders', to: '/admin/orders/pending' },
      { label: 'Processing', to: '/admin/orders/processing' },
      { label: 'Completed', to: '/admin/orders/completed' },
      { label: 'Payments', to: '/admin/orders/payments' },
      { label: 'Shipping & Tracking', to: '/admin/orders/shipping' },
      { label: 'Cancellations & Returns', to: '/admin/orders/returns' }
    ]
  },
  { label: 'Customers', icon: 'i-lucide-users', to: '/admin/customers' },
  {
    label: 'Marketing & Promotions',
    icon: 'i-lucide-megaphone',
    to: '/admin/marketing',
    children: [
      { label: 'Coupons', to: '/admin/marketing/coupons' },
      { label: 'Automatic Discounts', to: '/admin/marketing/automatic-discounts' },
      { label: 'Promotional Offers', to: '/admin/marketing/offers' },
      { label: 'Campaign Scheduling', to: '/admin/marketing/campaigns' },
      { label: 'Usage Limits', to: '/admin/marketing/usage-limits' }
    ]
  },
  {
    label: 'Storefront',
    icon: 'i-lucide-panels-top-left',
    to: '/admin/storefront',
    children: [
      { label: 'Homepage Banners', to: '/admin/storefront/banners' },
      { label: 'Homepage Sections', to: '/admin/storefront/sections' },
      { label: 'Deals & Offers', to: '/admin/storefront/deals' },
      { label: 'Landing Pages', to: '/admin/storefront/landing-pages' },
      { label: 'Navigation Menus', to: '/admin/storefront/navigation' },
      { label: 'Content Pages', to: '/admin/storefront/pages' }
    ]
  },
  {
    label: 'Product Requests',
    icon: 'i-lucide-clipboard-list',
    to: '/admin/product-requests',
    children: [
      { label: 'All Requests', to: '/admin/product-requests' },
      { label: 'Pending Requests', to: '/admin/product-requests/pending' },
      { label: 'Approved Requests', to: '/admin/product-requests/approved' },
      { label: 'Rejected Requests', to: '/admin/product-requests/rejected' }
    ]
  },
  {
    label: 'Analytics & Reports',
    icon: 'i-lucide-chart-no-axes-combined',
    to: '/admin/analytics',
    children: [
      { label: 'Sales Reports', to: '/admin/analytics/sales' },
      { label: 'Product Reports', to: '/admin/analytics/products' },
      { label: 'Customer Reports', to: '/admin/analytics/customers' },
      { label: 'Inventory Reports', to: '/admin/analytics/inventory' },
      { label: 'Discount Reports', to: '/admin/analytics/discounts' }
    ]
  },
  {
    label: 'Settings',
    icon: 'i-lucide-settings',
    to: '/admin/settings',
    children: [
      { label: 'General', to: '/admin/settings' },
      { label: 'Payments', to: '/admin/settings/payments' },
      { label: 'Shipping', to: '/admin/settings/shipping' },
      { label: 'Taxes', to: '/admin/settings/taxes' },
      { label: 'Notifications', to: '/admin/settings/notifications' },
      { label: 'SEO', to: '/admin/settings/seo' },
      { label: 'Integrations', to: '/admin/settings/integrations' },
      { label: 'Security', to: '/admin/settings/security' }
    ]
  }
]
