// import { Link } from 'react-router-dom'
// import { useCart } from '../../hooks/useCart'
// import { formatCurrency, getDiscountPercent } from '../../lib/utils'
// import { Button } from '../ui/Button'
// import { RxBadge } from './RxBadge'

// export function ProductCard({ product }) {
//   const { addItem } = useCart()
//   const discount = getDiscountPercent(product.price, product.compare_at_price)
//   const lowStock = product.stock_quantity <= 15

//   return (
//     <article className="surface-card interactive-card group overflow-hidden rounded-lg">
//       <Link className="focus-ring relative block overflow-hidden bg-slate-100" to={`/product/${product.slug}`}>
//         <img
//           alt={product.name}
//           className="h-48 w-full object-cover transition duration-300 group-hover:scale-105"
//           src={product.image}
//         />
//         <span className="absolute left-3 top-3">
//           <RxBadge required={product.prescription_required} />
//         </span>
//         {discount > 0 && (
//           <span className="absolute right-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-bold text-emerald-700 shadow-sm">
//             {discount}% off
//           </span>
//         )}
//       </Link>
//       <div className="grid gap-3 p-4">
//         <div className="flex items-start justify-between gap-2">
//           <Link
//             className="focus-ring min-h-12 text-left font-bold leading-snug text-slate-950 hover:text-teal-800"
//             to={`/product/${product.slug}`}
//           >
//             {product.name}
//           </Link>
//         </div>
//         <p className="line-clamp-1 text-sm text-slate-600">{product.composition}</p>
//         <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500">
//           <span className="rounded-full bg-slate-100 px-2.5 py-1">{product.pack_size}</span>
//           <span className={`rounded-full px-2.5 py-1 ${lowStock ? 'bg-amber-50 text-amber-800' : 'bg-teal-50 text-teal-800'}`}>
//             {lowStock ? 'Low stock' : 'In stock'}
//           </span>
//         </div>
//         <div className="flex flex-wrap items-end justify-between gap-3 border-t border-slate-100 pt-3">
//           <div>
//             <span className="block text-xl font-bold text-slate-950">{formatCurrency(product.price)}</span>
//           <span className="text-sm text-slate-400 line-through">
//             {formatCurrency(product.compare_at_price)}
//           </span>
//           </div>
//           <span className="text-xs font-semibold text-slate-500">{product.manufacturer}</span>
//         </div>
//         <Button className="w-full" onClick={() => addItem(product)}>
//           Add to cart
//         </Button>
//       </div>
//     </article>
//   )
// }
import { Link } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'
import { formatCurrency, getDiscountPercent } from '../../lib/utils'
import { Button } from '../ui/Button'
import { RxBadge } from './RxBadge'

export function ProductCard({ product }) {
  const { addItem } = useCart()
  const discount = getDiscountPercent(product.price, product.compare_at_price)
  const lowStock = product.stock_quantity <= 15

  return (
    <article className="group overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-lg shadow-emerald-100/40 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-emerald-200/60">
      <Link
        className="focus-ring relative block overflow-hidden bg-gradient-to-br from-emerald-50 to-lime-50"
        to={`/product/${product.slug}`}
      >
        <img
          alt={product.name}
          className="h-52 w-full object-cover transition-all duration-700 group-hover:scale-110"
          src={product.image}
        />

        <div className="absolute left-3 top-3">
          <RxBadge required={product.prescription_required} />
        </div>

        {discount > 0 && (
          <span className="absolute right-3 top-3 rounded-full bg-gradient-to-r from-emerald-600 to-green-600 px-3 py-1 text-xs font-bold text-white shadow-lg">
            {discount}% OFF
          </span>
        )}
      </Link>

      <div className="space-y-4 p-5">
        <div>
          <Link
            className="focus-ring line-clamp-2 text-lg font-bold leading-7 text-stone-900 transition-colors duration-300 hover:text-emerald-700"
            to={`/product/${product.slug}`}
          >
            {product.name}
          </Link>

          <p className="mt-2 line-clamp-2 text-sm leading-6 text-stone-600">
            {product.composition}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
            {product.pack_size}
          </span>

          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              lowStock
                ? 'bg-amber-100 text-amber-700'
                : 'bg-green-100 text-green-700'
            }`}
          >
            {lowStock ? 'Low Stock' : 'In Stock'}
          </span>
        </div>

        <div className="flex items-end justify-between border-t border-emerald-100 pt-4">
          <div>
            <p className="text-2xl font-black text-emerald-700">
              {formatCurrency(product.price)}
            </p>

            <p className="text-sm text-stone-400 line-through">
              {formatCurrency(product.compare_at_price)}
            </p>
          </div>

          <div className="max-w-[120px] text-right text-xs font-semibold uppercase tracking-wide text-stone-500">
            {product.manufacturer}
          </div>
        </div>

        <Button
          className="w-full rounded-xl bg-gradient-to-r from-emerald-600 via-green-600 to-lime-500 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-400/30 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl"
          onClick={() => addItem(product)}
        >
          Add to Cart
        </Button>
      </div>
    </article>
  )
}
