// import { useNavigate } from 'react-router-dom'
// import { AddressForm } from '../components/checkout/AddressForm'
// import { Button } from '../components/ui/Button'
// import { useCart } from '../hooks/useCart'
// import { formatCurrency } from '../lib/utils'
// import { trackEvent } from '../lib/meta-pixel'

// export function CheckoutPage() {
//   const navigate = useNavigate()
//   const { items, subtotal } = useCart()

//   return (
//     <main className="container-page grid gap-6 py-8 lg:grid-cols-[1fr_360px]">
//       <div className="grid gap-5">
//         <h1 className="text-3xl font-bold text-slate-950">Checkout</h1>
//         <AddressForm />
//         <section className="surface-card rounded-lg p-5">
//           <h2 className="text-xl font-bold text-slate-950">Prescription upload</h2>
//           <label className="mt-4 flex cursor-pointer flex-col items-center rounded-lg border border-dashed border-slate-300 p-8 text-center text-sm text-slate-600">
//             <span className="font-bold text-slate-900">Upload prescription files</span>
//             <span className="mt-1">JPG, PNG, or PDF up to 5 MB each</span>
//             <input className="sr-only" multiple type="file" />
//           </label>
//         </section>
//       </div>
//       <aside className="surface-card h-fit rounded-lg p-5">
//         <h2 className="text-xl font-bold text-slate-950">Review</h2>
//         <div className="mt-4 grid gap-3 text-sm">
//           {items.map((item) => (
//             <div className="flex justify-between gap-4" key={item.product.id}>
//               <span>{item.product.name} x {item.quantity}</span>
//               <span className="font-semibold">{formatCurrency(Number(item.product.price) * item.quantity)}</span>
//             </div>
//           ))}
//         </div>
//         <div className="mt-5 flex justify-between border-t border-slate-200 pt-4 font-bold">
//           <span>Estimated subtotal</span>
//           <span>{formatCurrency(subtotal)}</span>
//         </div>
//         <Button
//           className="mt-5 w-full"
//           onClick={() => {
//             trackEvent('InitiateCheckout', { value: subtotal, currency: 'INR' })
//             navigate('/payment/success')
//           }}
//         >
//           Pay with Razorpay
//         </Button>
//       </aside>
//     </main>
//   )
// }
import { useNavigate } from 'react-router-dom'
import { AddressForm } from '../components/checkout/AddressForm'
import { Button } from '../components/ui/Button'
import { useCart } from '../hooks/useCart'
import { formatCurrency } from '../lib/utils'
import { trackEvent } from '../lib/meta-pixel'

export function CheckoutPage() {
  const navigate = useNavigate()
  const { items, subtotal } = useCart()

  return (
    <main className="container-page grid gap-8 py-10 lg:grid-cols-[1fr_380px]">
      {/* Left Section */}
      <div className="space-y-8">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-700">
            Secure Checkout
          </p>

          <h1 className="mt-2 text-4xl font-black tracking-tight text-stone-900 md:text-5xl">
            Checkout
          </h1>
        </div>

        {/* Address Form */}
        <div className="rounded-3xl border border-emerald-100 bg-white/90 p-6 shadow-xl shadow-emerald-100/40 backdrop-blur">
          <AddressForm />
        </div>

        {/* Prescription Upload */}
        <section className="rounded-3xl border border-emerald-100 bg-white/90 p-6 shadow-xl shadow-emerald-100/40 backdrop-blur">
          <h2 className="text-2xl font-bold text-stone-900">
            Prescription Upload
          </h2>

          <p className="mt-2 text-sm text-stone-500">
            Upload your prescription if any selected medicine requires it.
          </p>

          <label className="mt-6 flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-emerald-300 bg-gradient-to-br from-emerald-50 to-lime-50 p-10 text-center transition-all duration-300 hover:border-emerald-500 hover:bg-emerald-100/40">
            <div className="mb-4 rounded-full bg-emerald-100 p-4">
              <svg
                className="h-8 w-8 text-emerald-700"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                />
              </svg>
            </div>

            <span className="text-lg font-bold text-stone-900">
              Upload Prescription
            </span>

            <span className="mt-2 text-sm text-stone-500">
              JPG, PNG or PDF • Maximum 5 MB
            </span>

            <input className="sr-only" multiple type="file" />
          </label>
        </section>
      </div>

      {/* Right Section */}
      <aside className="sticky top-24 h-fit rounded-3xl border border-emerald-100 bg-white/90 p-6 shadow-2xl shadow-emerald-100/40 backdrop-blur">
        <h2 className="text-2xl font-black text-stone-900">
          Order Review
        </h2>

        <div className="mt-6 space-y-4">
          {items.map((item) => (
            <div
              key={item.product.id}
              className="flex items-start justify-between gap-4 border-b border-emerald-100 pb-3"
            >
              <div>
                <p className="font-semibold text-stone-800">
                  {item.product.name}
                </p>

                <p className="text-sm text-stone-500">
                  Qty: {item.quantity}
                </p>
              </div>

              <span className="font-bold text-emerald-700">
                {formatCurrency(Number(item.product.price) * item.quantity)}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-6 border-t border-emerald-100 pt-6">
          <div className="flex items-center justify-between">
            <span className="text-lg font-semibold text-stone-700">
              Estimated Subtotal
            </span>

            <span className="text-3xl font-black text-emerald-700">
              {formatCurrency(subtotal)}
            </span>
          </div>

          <p className="mt-3 text-sm text-stone-500">
            Taxes and delivery charges will be calculated during payment.
          </p>
        </div>

        <Button
          className="mt-8 w-full rounded-xl bg-gradient-to-r from-emerald-600 via-green-600 to-lime-500 py-3 text-sm font-bold text-white shadow-xl shadow-emerald-400/30 transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-2xl hover:shadow-emerald-300/40"
          onClick={() => {
            trackEvent('InitiateCheckout', {
              value: subtotal,
              currency: 'INR',
            })

            navigate('/payment/success')
          }}
        >
          Pay with Razorpay
        </Button>

        <div className="mt-5 rounded-2xl bg-emerald-50 p-4 text-center">
          <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
            🔒 100% Secure Payment
          </p>

          <p className="mt-2 text-sm text-stone-600">
            Your payment is encrypted and protected.
          </p>
        </div>
      </aside>
    </main>
  )
}
