<script setup>
/**
 * AdminDataTable — responsive table. A real <table> from `md` up, stacked cards on phones.
 *
 * Props
 *  columns   [{ key, label, align?: 'left'|'right'|'center', class?, hideOnMobile?, primary? }]
 *            `key` supports dot paths ("user.name"). `primary` marks the card title on mobile (default: first column)
 *  rows      array of objects
 *  rowKey    unique field (default "id")
 *  loading   shows skeleton rows
 *  selectable + v-model:selected (array of row keys)
 *  page / pageSize / total  → server-side pagination footer (v-model:page)
 *  clientPageSize           → OR let the table paginate `rows` itself (no total/page needed)
 *
 * Slots
 *  cell-<key>   { row, value, index }   custom cell, e.g. #cell-status
 *  actions      { row }                 right-hand actions column
 *  bulk         { selected }            shown above the table while rows are selected
 *  toolbar                              area above the table (inside the card)
 *  empty                                replaces the empty state
 */
const props = defineProps({
  columns: { type: Array, required: true },
  rows: { type: Array, default: () => [] },
  rowKey: { type: String, default: 'id' },
  loading: { type: Boolean, default: false },
  selectable: { type: Boolean, default: false },
  page: { type: Number, default: 1 },
  pageSize: { type: Number, default: 10 },
  total: { type: Number, default: undefined },
  clientPageSize: { type: Number, default: 0 },
  emptyTitle: { type: String, default: 'Nothing here yet' },
  emptyDescription: { type: String, default: '' },
  emptyIcon: { type: String, default: 'i-lucide-inbox' }
})
const emit = defineEmits(['update:page', 'row-click'])
const selected = defineModel('selected', { type: Array, default: () => [] })

// Pagination: "server" (parent passes page/total and refetches) or "client" (table slices `rows`).
const localPage = ref(1)
const isClient = computed(() => props.clientPageSize > 0)
const page = computed({
  get: () => (isClient.value ? localPage.value : props.page),
  set: (v) => (isClient.value ? (localPage.value = v) : emit('update:page', v))
})
const perPage = computed(() => (isClient.value ? props.clientPageSize : props.pageSize))
const totalRows = computed(() => (isClient.value ? props.rows.length : props.total))
const visibleRows = computed(() =>
  isClient.value ? props.rows.slice((localPage.value - 1) * props.clientPageSize, localPage.value * props.clientPageSize) : props.rows
)
watch(() => props.rows.length, () => { if (isClient.value) localPage.value = 1 })

const getValue = (row, key) => key.split('.').reduce((value, part) => value?.[part], row)
const keyOf = (row, index) => row[props.rowKey] ?? index
const alignClass = (col) => ({ right: 'text-right', center: 'text-center' })[col.align] ?? 'text-left'

const slots = useSlots()
const hasActions = computed(() => !!slots.actions)
const primaryColumn = computed(() => props.columns.find((c) => c.primary) ?? props.columns[0])
const mobileColumns = computed(() => props.columns.filter((c) => c !== primaryColumn.value && !c.hideOnMobile))

const allSelected = computed(() => visibleRows.value.length > 0 && visibleRows.value.every((r, i) => selected.value.includes(keyOf(r, i))))
const someSelected = computed(() => selected.value.length > 0)
const headerState = computed(() => (allSelected.value ? true : someSelected.value ? 'indeterminate' : false))

function toggleAll(checked) {
  selected.value = checked ? visibleRows.value.map((r, i) => keyOf(r, i)) : []
}
function toggleRow(key, checked) {
  selected.value = checked ? [...new Set([...selected.value, key])] : selected.value.filter((k) => k !== key)
}

const from = computed(() => (totalRows.value ? (page.value - 1) * perPage.value + 1 : 0))
const to = computed(() => Math.min(page.value * perPage.value, totalRows.value ?? 0))
</script>

<template>
  <div class="overflow-hidden rounded-xl border border-default bg-default">
    <div v-if="$slots.toolbar" class="border-b border-default p-3 sm:p-4"><slot name="toolbar" /></div>

    <!-- Bulk bar -->
    <div v-if="selectable && someSelected" class="flex flex-wrap items-center gap-3 border-b border-default bg-primary/5 px-4 py-2 text-sm">
      <span class="font-medium text-highlighted">{{ selected.length }} selected</span>
      <slot name="bulk" :selected="selected" />
      <UButton color="neutral" variant="link" size="sm" class="ml-auto" @click="selected = []">Clear</UButton>
    </div>

    <!-- Loading -->
    <div v-if="loading" class="divide-y divide-default">
      <div v-for="n in 5" :key="n" class="flex items-center gap-4 px-4 py-4">
        <USkeleton class="size-10 shrink-0 rounded-lg" />
        <div class="flex-1 space-y-2"><USkeleton class="h-4 w-1/3" /><USkeleton class="h-3 w-1/4" /></div>
      </div>
    </div>

    <!-- Empty -->
    <template v-else-if="!rows.length">
      <slot name="empty">
        <AdminFeedbackEmptyState :title="emptyTitle" :description="emptyDescription" :icon="emptyIcon" />
      </slot>
    </template>

    <template v-else>
      <!-- Desktop table -->
      <div class="hidden overflow-x-auto md:block">
        <table class="w-full text-sm">
          <thead class="border-b border-default bg-elevated/40 text-xs uppercase tracking-wide text-muted">
            <tr>
              <th v-if="selectable" class="w-10 px-4 py-3">
                <UCheckbox :model-value="headerState" aria-label="Select all rows" @update:model-value="toggleAll(!!$event)" />
              </th>
              <th v-for="col in columns" :key="col.key" :class="['whitespace-nowrap px-4 py-3 font-medium', alignClass(col), col.class]">
                {{ col.label }}
              </th>
              <th v-if="hasActions" class="w-px px-4 py-3" />
            </tr>
          </thead>
          <tbody class="divide-y divide-default">
            <tr
              v-for="(row, index) in visibleRows"
              :key="keyOf(row, index)"
              class="transition-colors hover:bg-elevated/40"
              @click="emit('row-click', row)"
            >
              <td v-if="selectable" class="px-4 py-3" @click.stop>
                <UCheckbox
                  :model-value="selected.includes(keyOf(row, index))"
                  aria-label="Select row"
                  @update:model-value="toggleRow(keyOf(row, index), !!$event)"
                />
              </td>
              <td v-for="col in columns" :key="col.key" :class="['px-4 py-3 align-middle text-default', alignClass(col), col.class]">
                <slot :name="`cell-${col.key}`" :row="row" :value="getValue(row, col.key)" :index="index">
                  {{ getValue(row, col.key) ?? '—' }}
                </slot>
              </td>
              <td v-if="hasActions" class="px-4 py-3 text-right" @click.stop>
                <slot name="actions" :row="row" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Mobile cards -->
      <ul class="divide-y divide-default md:hidden">
        <li v-for="(row, index) in visibleRows" :key="keyOf(row, index)" class="space-y-3 p-4" @click="emit('row-click', row)">
          <div class="flex items-start gap-3">
            <UCheckbox
              v-if="selectable"
              class="mt-1"
              :model-value="selected.includes(keyOf(row, index))"
              aria-label="Select row"
              @click.stop
              @update:model-value="toggleRow(keyOf(row, index), !!$event)"
            />
            <div class="min-w-0 flex-1 font-medium text-highlighted">
              <slot :name="`cell-${primaryColumn.key}`" :row="row" :value="getValue(row, primaryColumn.key)" :index="index">
                {{ getValue(row, primaryColumn.key) ?? '—' }}
              </slot>
            </div>
            <div v-if="hasActions" class="shrink-0" @click.stop><slot name="actions" :row="row" /></div>
          </div>
          <dl v-if="mobileColumns.length" class="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            <div v-for="col in mobileColumns" :key="col.key" class="min-w-0">
              <dt class="text-xs text-muted">{{ col.label }}</dt>
              <dd class="truncate text-default">
                <slot :name="`cell-${col.key}`" :row="row" :value="getValue(row, col.key)" :index="index">
                  {{ getValue(row, col.key) ?? '—' }}
                </slot>
              </dd>
            </div>
          </dl>
        </li>
      </ul>
    </template>

    <!-- Pagination -->
    <div
      v-if="totalRows !== undefined && totalRows > 0 && !loading"
      class="flex flex-col items-center justify-between gap-3 border-t border-default px-4 py-3 sm:flex-row"
    >
      <p class="text-xs text-muted">Showing {{ from }}–{{ to }} of {{ totalRows }}</p>
      <UPagination v-if="totalRows > perPage" v-model:page="page" :items-per-page="perPage" :total="totalRows" size="sm" />
    </div>
  </div>
</template>
