function parseCatalogIdNumber(id) {
  const match = String(id ?? '').match(/(\d+)/)
  return match ? Number(match[1]) : 0
}

export function sortByCatalogIdDesc(rows) {
  return [...rows].sort(
    (a, b) => parseCatalogIdNumber(b.id) - parseCatalogIdNumber(a.id),
  )
}
