// import { useMemo, useState } from 'react'
// import { useNavigate, useParams } from 'react-router-dom'
// import { ProductFilters } from '../components/product/ProductFilters'
// import { ProductCard } from '../components/product/ProductCard'
// import { useProducts } from '../hooks/useProducts'
// import { CATEGORIES } from '../lib/constants'

// export function ProductsPage() {
//   const { slug } = useParams()
//   const navigate = useNavigate()
//   const [selectedCategory, setSelectedCategory] = useState('all')
//   const [filterState, setFilterState] = useState({
//     query: '',
//     rx: 'all',
//     sort: 'featured',
//   })
//   const filters = {
//     ...filterState,
//     category: slug || selectedCategory,
//   }
//   const { products, total } = useProducts(filters)
//   const activeCategory = useMemo(
//     () => CATEGORIES.find((category) => category.slug === filters.category),
//     [filters.category],
//   )

//   function handleFilterChange(next) {
//     if (next.category) {
//       setSelectedCategory(next.category)
//       navigate(next.category === 'all' ? '/products' : `/category/${next.category}`)
//       return
//     }

//     setFilterState((current) => ({ ...current, ...next }))
//   }

//   return (
//     <main className="container-page py-8">
//       <div className="mb-6 rounded-lg border border-teal-900/10 bg-white p-6 shadow-sm">
//         <p className="text-sm font-bold uppercase tracking-wide text-teal-700">Catalog</p>
//         <div className="mt-1 flex flex-wrap items-end justify-between gap-4">
//           <div>
//             <h1 className="text-3xl font-bold text-slate-950">
//               {activeCategory ? activeCategory.name : 'Products'}
//             </h1>
//             <p className="mt-2 text-slate-600">{total} products available with search, filters, and sorting.</p>
//           </div>
//           <div className="rounded-md bg-teal-50 px-4 py-3 text-sm font-bold text-teal-800">
//             {filters.rx === 'rx' ? 'Rx only' : filters.rx === 'otc' ? 'OTC only' : 'All medicines'}
//           </div>
//         </div>
//       </div>
//       <ProductFilters filters={filters} onChange={handleFilterChange} />
//       <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
//         {products.map((product) => (
//           <ProductCard key={product.id} product={product} />
//         ))}
//       </div>
//       {products.length === 0 && (
//         <div className="mt-6 rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center">
//           <p className="font-bold text-slate-950">No products found</p>
//           <p className="mt-2 text-slate-600">Adjust filters or search another medicine name.</p>
//         </div>
//       )}
//     </main>
//   )
// }
import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ProductFilters } from '../components/product/ProductFilters'
import { ProductCard } from '../components/product/ProductCard'
import { useProducts } from '../hooks/useProducts'
import { CATEGORIES } from '../lib/constants'

export function ProductsPage() {
  const { slug } = useParams()
  const navigate = useNavigate()

  const [selectedCategory, setSelectedCategory] = useState('all')

  const [filterState, setFilterState] = useState({
    query: '',
    rx: 'all',
    sort: 'featured',
  })

  const filters = {
    ...filterState,
    category: slug || selectedCategory,
  }

  const { products, total } = useProducts(filters)

  const activeCategory = useMemo(
    () => CATEGORIES.find((category) => category.slug === filters.category),
    [filters.category],
  )

  function handleFilterChange(next) {
    if (next.category) {
      setSelectedCategory(next.category)
      navigate(next.category === 'all' ? '/products' : `/category/${next.category}`)
      return
    }

    setFilterState((current) => ({
      ...current,
      ...next,
    }))
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-lime-50">
      <div className="container-page py-10">

        {/* Header */}
        <section className="relative overflow-hidden rounded-[2rem] border border-emerald-100 bg-white/90 p-8 shadow-2xl shadow-emerald-100/40 backdrop-blur">

          <div className="absolute -right-24 -top-24 h-56 w-56 rounded-full bg-emerald-200/20 blur-3xl"></div>

          <div className="absolute -left-16 bottom-0 h-40 w-40 rounded-full bg-lime-200/20 blur-3xl"></div>

          <p className="text-sm font-bold uppercase tracking-[0.35em] text-emerald-700">
            Product Catalog
          </p>

          <div className="mt-3 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">

            <div>
              <h1 className="text-4xl font-black tracking-tight text-stone-900 md:text-5xl">
                {activeCategory ? activeCategory.name : 'Products'}
              </h1>

              <p className="mt-4 max-w-2xl text-lg leading-8 text-stone-600">
                {total} premium Ayurvedic products available with smart
                filtering, searching, and sorting.
              </p>
            </div>

            <div className="rounded-full bg-gradient-to-r from-emerald-100 to-lime-100 px-6 py-3 text-sm font-bold text-emerald-700 shadow">

              {filters.rx === 'rx'
                ? 'Prescription Products'
                : filters.rx === 'otc'
                ? 'OTC Products'
                : 'All Products'}

            </div>

          </div>
        </section>

        {/* Filters */}

        <div className="mt-8">
          <ProductFilters
            filters={filters}
            onChange={handleFilterChange}
          />
        </div>

        {/* Products */}

        <section className="mt-10">

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

          </div>

          {products.length === 0 && (
            <div className="mt-12 rounded-[2rem] border-2 border-dashed border-emerald-200 bg-white p-12 text-center shadow-lg">

              <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-4xl">
                🌿
              </div>

              <h2 className="text-3xl font-black text-stone-900">
                No Products Found
              </h2>

              <p className="mx-auto mt-4 max-w-lg text-lg leading-8 text-stone-600">
                We couldn't find any products matching your search.
                Try changing the category, prescription type,
                or search keyword.
              </p>

            </div>
          )}

        </section>

      </div>
    </main>
  )
}
