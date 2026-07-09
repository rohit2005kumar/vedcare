import { Link, useParams } from 'react-router-dom'
import { Badge } from '../components/ui/Badge'

const orders = [
  { id: 'MS-20260708-0001', status: 'RX_VERIFICATION', total: '856.00', items: 3 },
  { id: 'MS-20260707-0004', status: 'DELIVERED', total: '249.00', items: 1 },
]

export function OrdersPage() {
  const { id: detailId } = useParams()
  const visibleOrders = detailId ? orders.filter((order) => order.id === detailId) : orders

  return (
    <main className="container-page py-8">
      <h1 className="text-3xl font-bold text-slate-950">{detailId ? 'Order detail' : 'My orders'}</h1>
      <div className="mt-5 grid gap-4">
        {visibleOrders.map((order) => (
          <article className="surface-card interactive-card rounded-lg p-5" key={order.id}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-bold text-slate-950">{order.id}</p>
                <p className="mt-1 text-sm text-slate-600">
                  {order.items} items - Rs {order.total}
                </p>
              </div>
              <Badge tone={order.status === 'DELIVERED' ? 'teal' : 'amber'}>{order.status}</Badge>
            </div>
            {!detailId && (
              <Link
                className="focus-ring mt-4 inline-flex min-h-10 items-center justify-center rounded-md bg-white px-4 py-2 text-sm font-semibold text-slate-900 ring-1 ring-slate-200 transition hover:bg-slate-50"
                to={`/orders/${order.id}`}
              >
                View details
              </Link>
            )}
          </article>
        ))}
        {visibleOrders.length === 0 && (
          <div className="surface-card rounded-lg p-8 text-center">
            <p className="font-bold text-slate-950">Order not found</p>
            <Link
              className="focus-ring mt-4 inline-flex rounded-md bg-teal-700 px-4 py-2 text-sm font-bold text-white"
              to="/orders"
            >
              Back to orders
            </Link>
          </div>
        )}
      </div>
    </main>
  )
}
