import { PRODUCTS } from '../lib/constants'

export function useProducts({ query = '', category = 'all', rx = 'all', sort = 'featured' } = {}) {
  const normalizedQuery = query.trim().toLowerCase()

  const products = PRODUCTS.filter((product) => {
    const matchesQuery =
      !normalizedQuery ||
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.composition.toLowerCase().includes(normalizedQuery)
    const matchesCategory = category === 'all' || product.category === category
    const matchesRx =
      rx === 'all' ||
      (rx === 'rx' && product.prescription_required) ||
      (rx === 'otc' && !product.prescription_required)

    return matchesQuery && matchesCategory && matchesRx
  }).sort((a, b) => {
    if (sort === 'price-low') return Number(a.price) - Number(b.price)
    if (sort === 'price-high') return Number(b.price) - Number(a.price)
    return Number(b.is_featured) - Number(a.is_featured)
  })

  return { products, total: products.length }
}
