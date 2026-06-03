export function memorizedCardClass(memorized, baseClass) {
  if (!memorized) return baseClass
  return `${baseClass} relative border-slate-300 bg-slate-100 opacity-75`
}
