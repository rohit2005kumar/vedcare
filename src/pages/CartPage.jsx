// import { Link } from 'react-router-dom'
// import { CartItem } from '../components/cart/CartItem'
// import { Badge } from '../components/ui/Badge'
// import { useCart } from '../hooks/useCart'
// import { formatCurrency } from '../lib/utils'

// // export function CartPage() {
// //   const { items, subtotal, updateQuantity } = useCart()
// //   const hasRx = items.some((item) => item.product.prescription_required)

// //   return (
// //     <main className="container-page grid gap-6 py-8 lg:grid-cols-[1fr_360px]">
// //       <section>
// //         <h1 className="text-3xl font-bold text-slate-950">Cart</h1>
// //         <div className="mt-5 grid gap-4">
// //           {items.map((item) => (
// //             <CartItem item={item} key={item.product.id} onQuantityChange={updateQuantity} />
// //           ))}
// //           {items.length === 0 && (
// //             <div className="surface-card rounded-lg border-dashed p-8 text-center">
// //               <p className="font-bold text-slate-950">Your cart is empty</p>
// //               <Link
// //                 className="focus-ring mt-5 inline-flex min-h-10 items-center justify-center rounded-md bg-teal-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800"
// //                 to="/products"
// //               >
// //                 Browse products
// //               </Link>
// //             </div>
// //           )}
// //         </div>
// //       </section>
// //       <aside className="surface-card h-fit rounded-lg p-5">
// //         <h2 className="text-xl font-bold text-slate-950">Order summary</h2>
// //         {hasRx && (
// //           <div className="mt-4 rounded-md bg-amber-50 p-3 text-sm text-amber-900">
// //             <Badge tone="amber">Rx upload needed</Badge>
// //             <p className="mt-2">Prescription products will be reviewed before fulfilment.</p>
// //           </div>
// //         )}
// //         <div className="mt-5 flex justify-between border-t border-slate-200 pt-4 font-bold">
// //           <span>Subtotal</span>
// //           <span>{formatCurrency(subtotal)}</span>
// //         </div>
// //         <p className="mt-2 text-xs text-slate-500">Final totals are calculated by the backend at checkout.</p>
// //         <Link
// //           aria-disabled={items.length === 0}
// //           className={`focus-ring mt-5 inline-flex min-h-10 w-full items-center justify-center rounded-md px-4 py-2 text-sm font-semibold shadow-sm transition ${
// //             items.length === 0
// //               ? 'pointer-events-none bg-slate-200 text-slate-500'
// //               : 'bg-teal-700 text-white hover:bg-teal-800'
// //           }`}
// //           to="/checkout"
// //         >
// //           Continue to checkout
// //         </Link>
// //       </aside>
// //     </main>
// //   )
// // }
import { Link } from 'react-router-dom'
import { CartItem } from '../components/cart/CartItem'
import { Badge } from '../components/ui/Badge'
import { useCart } from '../hooks/useCart'
import { formatCurrency } from '../lib/utils'

export function CartPage() {
  const { items, subtotal, updateQuantity } = useCart()
  const hasRx = items.some((item) => item.product.prescription_required)

  return (
    <main className="container-page grid gap-8 py-10 lg:grid-cols-[1fr_380px]">
      {/* Cart Items */}
      <section>
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-700">
            Shopping Cart
          </p>

          <h1 className="mt-2 text-4xl font-black tracking-tight text-stone-900">
            Your Cart
          </h1>
        </div>

        <div className="grid gap-6">
          {items.map((item) => (
            <CartItem
              key={item.product.id}
              item={item}
              onQuantityChange={updateQuantity}
            />
          ))}

          {items.length === 0 && (
            <div className="rounded-3xl border-2 border-dashed border-emerald-200 bg-gradient-to-br from-white to-emerald-50 p-12 text-center shadow-lg">
              <h2 className="text-2xl font-bold text-stone-900">
                Your cart is empty
              </h2>

              <p className="mt-3 text-stone-600">
                Discover premium Ayurvedic products and start your wellness journey.
              </p>

              <Link
                className="focus-ring mt-8 inline-flex min-h-12 items-center justify-center rounded-xl bg-gradient-to-r from-emerald-600 via-green-600 to-lime-500 px-8 py-3 text-sm font-bold text-white shadow-xl shadow-emerald-400/30 transition-all duration-300 hover:-translate-y-1 hover:scale-105"
                to="/products"
              >
                Browse Products
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Order Summary */}
      <aside className="sticky top-24 h-fit rounded-3xl border border-emerald-100 bg-white/90 p-6 shadow-2xl shadow-emerald-100/40 backdrop-blur">
        <h2 className="text-2xl font-black text-stone-900">
          Order Summary
        </h2>

        {hasRx && (
          <div className="mt-6 rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-yellow-50 p-4">
            <Badge tone="amber">Rx upload needed</Badge>

            <p className="mt-3 text-sm leading-6 text-amber-900">
              Prescription products will be reviewed before fulfilment.
            </p>
          </div>
        )}

        <div className="mt-8 space-y-4 border-t border-emerald-100 pt-6">
          <div className="flex items-center justify-between">
            <span className="text-lg font-semibold text-stone-700">
              Subtotal
            </span>

            <span className="text-3xl font-black text-emerald-700">
              {formatCurrency(subtotal)}
            </span>
          </div>
        </div>

        <p className="mt-4 text-sm leading-6 text-stone-500">
          Final totals are calculated securely during checkout.
        </p>

        <Link
          aria-disabled={items.length === 0}
          className={`focus-ring mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-xl px-6 py-3 text-sm font-bold shadow-xl transition-all duration-300 ${
            items.length === 0
              ? 'pointer-events-none bg-stone-200 text-stone-500'
              : 'bg-gradient-to-r from-emerald-600 via-green-600 to-lime-500 text-white hover:-translate-y-1 hover:scale-[1.02] hover:shadow-2xl hover:shadow-emerald-300/40'
          }`}
          to="/checkout"
        >
          Continue to Checkout
        </Link>
      </aside>
    </main>
  )
}
