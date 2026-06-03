/** Sheet value 'O' means memorized; blank means not yet. */
export function isMemorized(row) {
  return String(row?.암기여부 ?? '').trim().toUpperCase() === 'O'
}

export function filterByMemorization(rows, unmemorizedOnly) {
  if (!unmemorizedOnly) return rows
  return rows.filter((row) => !isMemorized(row))
}
