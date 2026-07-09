// import { Link, useParams } from 'react-router-dom'
// import { PRODUCTS } from '../lib/constants'
// import { useCart } from '../hooks/useCart'
// import { formatCurrency } from '../lib/utils'
// import { Button } from '../components/ui/Button'
// import { RxBadge } from '../components/product/RxBadge'

// export function ProductDetailPage() {
//   const { slug } = useParams()
//   const product = PRODUCTS.find((item) => item.slug === slug)
//   const { addItem } = useCart()

//   if (!product) {
//     return (
//       <main className="container-page py-12">
//         <div className="surface-card rounded-lg p-8 text-center">
//           <h1 className="text-2xl font-bold text-slate-950">Product not found</h1>
//           <Link
//             className="focus-ring mt-5 inline-flex min-h-10 items-center justify-center rounded-md bg-teal-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800"
//             to="/products"
//           >
//             Back to products
//           </Link>
//         </div>
//       </main>
//     )
//   }

//   return (
//     <main className="container-page grid gap-8 py-8 lg:grid-cols-[0.9fr_1.1fr]">
//       <div className="surface-card overflow-hidden rounded-lg p-2">
//         <img alt={product.name} className="h-[420px] w-full rounded-md object-cover" src={product.image} />
//       </div>
//       <section className="surface-card rounded-lg p-6">
//         <div className="flex flex-wrap items-center gap-3">
//           <RxBadge required={product.prescription_required} />
//           <span className="text-sm font-semibold text-slate-500">{product.manufacturer}</span>
//         </div>
//         <h1 className="mt-4 text-4xl font-bold text-slate-950">{product.name}</h1>
//         <p className="mt-3 text-slate-600">{product.composition}</p>
//         <div className="mt-6 flex items-baseline gap-3">
//           <span className="text-3xl font-bold text-slate-950">{formatCurrency(product.price)}</span>
//           <span className="text-slate-400 line-through">{formatCurrency(product.compare_at_price)}</span>
//         </div>
//         <dl className="mt-6 grid gap-3 rounded-lg bg-slate-50 p-4 text-sm sm:grid-cols-2">
//           <div>
//             <dt className="font-semibold text-slate-500">Pack size</dt>
//             <dd className="mt-1 font-bold text-slate-900">{product.pack_size}</dd>
//           </div>
//           <div>
//             <dt className="font-semibold text-slate-500">Dosage form</dt>
//             <dd className="mt-1 font-bold capitalize text-slate-900">{product.dosage_form}</dd>
//           </div>
//           <div>
//             <dt className="font-semibold text-slate-500">Stock</dt>
//             <dd className="mt-1 font-bold text-slate-900">{product.stock_quantity} available</dd>
//           </div>
//           <div>
//             <dt className="font-semibold text-slate-500">Prescription</dt>
//             <dd className="mt-1 font-bold text-slate-900">
//               {product.prescription_required ? 'Upload required at checkout' : 'Not required'}
//             </dd>
//           </div>
//         </dl>
//         <div className="mt-6 flex flex-wrap gap-3">
//           <Button onClick={() => addItem(product)}>Add to cart</Button>
//           <Link
//             className="focus-ring inline-flex min-h-10 items-center justify-center rounded-md bg-white px-4 py-2 text-sm font-semibold text-slate-900 ring-1 ring-slate-200 transition hover:bg-slate-50"
//             to="/cart"
//           >
//             Go to cart
//           </Link>
//         </div>
//       </section>
//     </main>
//   )
// }
import { Link, useParams } from 'react-router-dom'
import { PRODUCTS } from '../lib/constants'
import { useCart } from '../hooks/useCart'
import { formatCurrency } from '../lib/utils'
import { Button } from '../components/ui/Button'
import { RxBadge } from '../components/product/RxBadge'

export function ProductDetailPage() {
  const { slug } = useParams()
  const product = PRODUCTS.find((item) => item.slug === slug)
  const { addItem } = useCart()

  if (!product) {
    return (
      <main className="container-page py-16">
        <div className="rounded-3xl border border-emerald-100 bg-white/90 p-12 text-center shadow-xl shadow-emerald-100/40 backdrop-blur">
          <h1 className="text-3xl font-black text-stone-900">
            Product not found
          </h1>

          <p className="mt-3 text-stone-600">
            The product you're looking for doesn't exist.
          </p>

          <Link
            className="focus-ring mt-8 inline-flex min-h-12 items-center justify-center rounded-xl bg-gradient-to-r from-emerald-600 via-green-600 to-lime-500 px-8 py-3 text-sm font-bold text-white shadow-xl shadow-emerald-400/30 transition-all duration-300 hover:-translate-y-1 hover:scale-105"
            to="/products"
          >
            Back to Products
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="container-page py-12">
      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        {/* Product Image */}
        <div className="overflow-hidden rounded-[2rem] border border-emerald-100 bg-white p-4 shadow-2xl shadow-emerald-100">
          <img
            alt={product.name}
            className="h-[520px] w-full rounded-[1.5rem] object-cover transition duration-700 hover:scale-105"
            src={product.image}
          />
        </div>

        {/* Product Details */}
        <section className="rounded-[2rem] border border-emerald-100 bg-white/90 p-8 shadow-2xl shadow-emerald-100/40 backdrop-blur">
          <div className="flex flex-wrap items-center gap-3">
            <RxBadge required={product.prescription_required} />

            <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
              {product.manufacturer}
            </span>
          </div>

          <h1 className="mt-5 text-4xl font-black leading-tight text-stone-900 md:text-5xl">
            {product.name}
          </h1>

          <p className="mt-5 text-lg leading-8 text-stone-600">
            {product.composition}
          </p>

          {/* Price */}
          <div className="mt-8 flex items-end gap-4">
            <span className="text-5xl font-black text-emerald-700">
              {formatCurrency(product.price)}
            </span>

            <span className="text-2xl text-stone-400 line-through">
              {formatCurrency(product.compare_at_price)}
            </span>
          </div>

          {/* Product Information */}
          <dl className="mt-8 grid gap-5 rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-lime-50 p-6 sm:grid-cols-2">
            <div>
              <dt className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
                Pack Size
              </dt>

              <dd className="mt-2 text-lg font-bold text-stone-900">
                {product.pack_size}
              </dd>
            </div>

            <div>
              <dt className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
                Dosage Form
              </dt>

              <dd className="mt-2 text-lg font-bold capitalize text-stone-900">
                {product.dosage_form}
              </dd>
            </div>

            <div>
              <dt className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
                Availability
              </dt>

              <dd className="mt-2 text-lg font-bold text-stone-900">
                {product.stock_quantity} Available
              </dd>
            </div>

            <div>
              <dt className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
                Prescription
              </dt>

              <dd className="mt-2 text-lg font-bold text-stone-900">
                {product.prescription_required
                  ? 'Upload required at checkout'
                  : 'Not required'}
              </dd>
            </div>
          </dl>

          {/* Buttons */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button
              className="flex-1 rounded-xl bg-gradient-to-r from-emerald-600 via-green-600 to-lime-500 py-3 text-sm font-bold text-white shadow-xl shadow-emerald-400/30 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02]"
              onClick={() => addItem(product)}
            >
              Add to Cart
            </Button>

            <Link
              className="focus-ring inline-flex min-h-12 flex-1 items-center justify-center rounded-xl border border-emerald-200 bg-white px-6 py-3 text-sm font-bold text-emerald-700 shadow-md transition-all duration-300 hover:bg-emerald-50 hover:shadow-lg"
              to="/cart"
            >
              Go to Cart
            </Link>
          </div>

          {/* Trust Section */}
          <div className="mt-10 rounded-3xl bg-gradient-to-r from-emerald-50 to-lime-50 p-6">
            <div className="grid gap-4 text-sm text-stone-700 sm:grid-cols-3">
              <div className="text-center">
                <p className="text-2xl">🌿</p>
                <p className="mt-2 font-semibold">
                  Natural Ingredients
                </p>
              </div>

              <div className="text-center">
                <p className="text-2xl">🚚</p>
                <p className="mt-2 font-semibold">
                  Fast Delivery
                </p>
              </div>

              <div className="text-center">
                <p className="text-2xl">🔒</p>
                <p className="mt-2 font-semibold">
                  Secure Purchase
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
