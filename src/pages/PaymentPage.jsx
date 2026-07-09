import { Link } from 'react-router-dom'

export function PaymentPage({ status = 'success' }) {
  const success = status === 'success'

  return (
    <main className="container-page flex min-h-[70vh] items-center justify-center py-10">
      <section className="surface-card max-w-lg rounded-lg p-8 text-center">
        <p className={`text-sm font-bold uppercase tracking-wide ${success ? 'text-teal-700' : 'text-rose-700'}`}>
          {success ? 'Payment received' : 'Payment failed'}
        </p>
        <h1 className="mt-3 text-3xl font-bold text-slate-950">
          {success ? 'Your order is being processed.' : 'We could not complete the payment.'}
        </h1>
        <p className="mt-3 text-slate-600">
          {success
            ? 'Order and prescription status will be visible in your account.'
            : 'No payment success is accepted without backend verification.'}
        </p>
        <Link
          className="focus-ring mt-6 inline-flex min-h-10 items-center justify-center rounded-md bg-teal-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800"
          to="/orders"
        >
          View orders
        </Link>
      </section>
    </main>
  )
}
