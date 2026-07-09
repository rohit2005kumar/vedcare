import { NavLink } from 'react-router-dom'

const ADMIN_LINKS = [
  { label: 'Dashboard', path: '/admin' },
  { label: 'Products', path: '/admin/products' },
  { label: 'Categories', path: '/admin/categories' },
  { label: 'Orders', path: '/admin/orders' },
  { label: 'Prescriptions', path: '/admin/prescriptions' },
  { label: 'Users', path: '/admin/users' },
  { label: 'Banners', path: '/admin/banners' },
]

export function AdminSidebar() {
  return (
    <aside className="surface-card h-fit rounded-lg p-3">
      <p className="px-3 pb-3 text-xs font-bold uppercase tracking-wide text-slate-500">Admin</p>
      <div className="grid gap-1">
        {ADMIN_LINKS.map((item) => (
          <NavLink
            className={({ isActive }) =>
              `focus-ring rounded-md px-3 py-2 text-left text-sm font-semibold ${
                isActive ? 'bg-teal-50 text-teal-800' : 'text-slate-700 hover:bg-slate-100'
              }`
            }
            end={item.path === '/admin'}
            key={item.path}
            to={item.path}
          >
            {item.label}
          </NavLink>
        ))}
      </div>
    </aside>
  )
}
