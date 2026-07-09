import { Input } from '../ui/Input'

export function AddressForm() {
  return (
    <section className="grid gap-4 rounded-lg border border-slate-200 bg-white p-5">
      <h2 className="text-xl font-bold text-slate-950">Delivery address</h2>
      <div className="grid gap-4 md:grid-cols-2">
        <Input id="fullName" label="Full name" placeholder="Customer name" />
        <Input id="phone" label="Phone" placeholder="10 digit mobile number" />
        <Input className="md:col-span-2" id="line1" label="Address line 1" placeholder="House, street, area" />
        <Input id="city" label="City" placeholder="City" />
        <Input id="pincode" label="Pincode" placeholder="Pincode" />
      </div>
    </section>
  )
}
