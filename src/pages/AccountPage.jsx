import { NavLink } from 'react-router-dom'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'

export function AccountPage({ section = 'profile' }) {
  const sections = [
    { label: 'Profile', path: '/account', value: 'profile' },
    { label: 'Addresses', path: '/account/addresses', value: 'addresses' },
    { label: 'Prescriptions', path: '/account/prescriptions', value: 'prescriptions' },
  ]

  return (
    <main className="container-page grid gap-6 py-8 lg:grid-cols-[260px_1fr]">
      <aside className="surface-card h-fit rounded-lg p-3">
        {sections.map((item) => (
          <NavLink
            className={`focus-ring block w-full rounded-md px-3 py-2 text-left text-sm font-semibold capitalize ${
              section === item.value ? 'bg-teal-700 text-white' : 'text-slate-700 hover:bg-slate-100'
            }`}
            end={item.path === '/account'}
            key={item.value}
            to={item.path}
          >
            {item.label}
          </NavLink>
        ))}
      </aside>
      <section className="surface-card rounded-lg p-6">
        <h1 className="text-3xl font-bold capitalize text-slate-950">{section}</h1>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <Input id="accountName" label="Full name" placeholder="Customer name" />
          <Input id="accountPhone" label="Phone" placeholder="Mobile number" />
          <Input id="accountEmail" label="Email" placeholder="customer@example.com" type="email" />
        </div>
        <Button className="mt-5">Save changes</Button>
      </section>
    </main>
  )
}
