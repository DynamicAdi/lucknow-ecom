// Tiny CSV helpers used by the Import / Export buttons.

const escapeCell = (value) => {
  const text = Array.isArray(value) ? value.join('; ') : value ?? ''
  const str = String(text)
  return /[",\n]/.test(str) ? `"${str.replace(/"/g, '""')}"` : str
}

/** Download `rows` (array of objects) as a .csv file. `columns` = [{ key, label }] picks and names the columns. */
export function downloadCsv(filename, rows, columns) {
  const cols = columns ?? Object.keys(rows[0] ?? {}).map((key) => ({ key, label: key }))
  const getValue = (row, key) => key.split('.').reduce((v, part) => v?.[part], row)
  const lines = [cols.map((c) => escapeCell(c.label)).join(',')]
  for (const row of rows) lines.push(cols.map((c) => escapeCell(getValue(row, c.key))).join(','))
  const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = Object.assign(document.createElement('a'), { href: url, download: filename })
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

/** Parse CSV text into an array of objects keyed by the header row. Handles quoted cells. */
export function parseCsv(text) {
  const rows = []
  let row = []
  let cell = ''
  let quoted = false
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') { cell += '"'; i++ }
      else if (ch === '"') quoted = false
      else cell += ch
    } else if (ch === '"') quoted = true
    else if (ch === ',') { row.push(cell); cell = '' }
    else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++
      row.push(cell); cell = ''
      if (row.some((c) => c !== '')) rows.push(row)
      row = []
    } else cell += ch
  }
  row.push(cell)
  if (row.some((c) => c !== '')) rows.push(row)
  const [header = [], ...body] = rows
  const keys = header.map((h) => h.trim())
  return body.map((r) => Object.fromEntries(keys.map((k, i) => [k, (r[i] ?? '').trim()])))
}
