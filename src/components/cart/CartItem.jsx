// import { formatCurrency } from '../../lib/utils'
// import { Button } from '../ui/Button'

// export function CartItem({ item, onQuantityChange }) {
//   return (
//     <article className="grid gap-4 rounded-lg border border-slate-200 bg-white p-4 sm:grid-cols-[96px_1fr_auto]">
//       <img alt={item.product.name} className="h-24 w-24 rounded-md object-cover" src={item.product.image} />
//       <div>
//         <p className="font-bold text-slate-950">{item.product.name}</p>
//         <p className="mt-1 text-sm text-slate-600">{item.product.pack_size}</p>
//         <p className="mt-2 text-sm font-semibold text-slate-900">{formatCurrency(item.product.price)}</p>
//       </div>
//       <div className="flex items-center gap-2">
//         <Button onClick={() => onQuantityChange(item.product.id, item.quantity - 1)} variant="secondary">
//           -
//         </Button>
//         <span className="min-w-8 text-center font-bold">{item.quantity}</span>
//         <Button onClick={() => onQuantityChange(item.product.id, item.quantity + 1)} variant="secondary">
//           +
//         </Button>
//       </div>
//     </article>
//   )
// }
import { formatCurrency } from '../../lib/utils'
import { Button } from '../ui/Button'

export function CartItem({ item, onQuantityChange }) {
  return (
    <article className="group grid gap-5 rounded-4xl border border-emerald-100 bg-white/90 p-5 shadow-lg shadow-emerald-100/40 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-emerald-200/40 sm:grid-cols-[120px_1fr_auto]">

      {/* Product Image */}
      <div className="overflow-hidden rounded-2xl bglinear-to-br from-emerald-50 to-lime-50">
        <img
          alt={item.product.name}
          className="h-28 w-full object-cover transition-all duration-500 group-hover:scale-110 sm:h-28 sm:w-28"
          src={item.product.image}
        />
      </div>

      {/* Product Details */}
      <div className="flex flex-col justify-center">
        <h3 className="text-lg font-bold leading-7 text-stone-900">
          {item.product.name}
        </h3>

        <p className="mt-2 inline-flex w-fit rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
          {item.product.pack_size}
        </p>

        <p className="mt-4 text-2xl font-black text-emerald-700">
          {formatCurrency(item.product.price)}
        </p>
      </div>

      {/* Quantity Controls */}
      <div className="flex flex-row items-center justify-between gap-3 sm:flex-col sm:justify-center">

        <div className="flex items-center rounded-2xl border border-emerald-100 bg-emerald-50 p-2 shadow-sm">

          <Button
            variant="secondary"
            className="h-10 w-10 rounded-xl border-0 bg-white text-lg font-bold text-emerald-700 shadow transition-all duration-300 hover:scale-105 hover:bg-emerald-100"
            onClick={() =>
              onQuantityChange(item.product.id, item.quantity - 1)
            }
          >
            −
          </Button>

          <span className="mx-4 min-w-8 text-center text-lg font-black text-stone-900">
            {item.quantity}
          </span>

          <Button
            variant="secondary"
            className="h-10 w-10 rounded-xl border-0 bg-white text-lg font-bold text-emerald-700 shadow transition-all duration-300 hover:scale-105 hover:bg-emerald-100"
            onClick={() =>
              onQuantityChange(item.product.id, item.quantity + 1)
            }
          >
            +
          </Button>

        </div>

      </div>

    </article>
  )
}