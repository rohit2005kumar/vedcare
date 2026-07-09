export function formatCurrency(value) {
  return `Rs ${Number(value).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`
}

export function getDiscountPercent(price, compareAtPrice) {
  if (!compareAtPrice) return 0
  return Math.round(((Number(compareAtPrice) - Number(price)) / Number(compareAtPrice)) * 100)
}

export function normalizePath(path) {
  if (!path || path === '#') return '/'
  return path.replace(/^#/, '') || '/'
}
