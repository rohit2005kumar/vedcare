import { ADMIN_STATS, PRODUCTS } from '../lib/constants'
import { AdminSidebar } from '../components/layout/AdminSidebar'
import { StatCard } from '../components/admin/StatCard'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'

export function AdminPage() {
  return (
    <main className="container-page grid gap-6 py-8 lg:grid-cols-[260px_1fr]">
      <AdminSidebar />
      <section className="grid gap-6">
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-teal-700">Operations</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-950">Admin dashboard</h1>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {ADMIN_STATS.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </div>
        <section className="overflow-hidden rounded-lg border border-slate-200 bg-white">
          <div className="flex items-center justify-between gap-4 border-b border-slate-200 p-5">
            <h2 className="text-xl font-bold text-slate-950">Product management</h2>
            <Button>New product</Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-slate-50 text-slate-500">
                <tr>
                  <th className="px-5 py-3">Product</th>
                  <th className="px-5 py-3">Stock</th>
                  <th className="px-5 py-3">Rx</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {PRODUCTS.map((product) => (
                  <tr key={product.id}>
                    <td className="px-5 py-4 font-semibold text-slate-900">{product.name}</td>
                    <td className="px-5 py-4">{product.stock_quantity}</td>
                    <td className="px-5 py-4">{product.prescription_required ? 'Required' : 'No'}</td>
                    <td className="px-5 py-4"><Badge tone="teal">Active</Badge></td>
                    <td className="px-5 py-4"><Button variant="secondary">Edit</Button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </section>
    </main>
  )
}
