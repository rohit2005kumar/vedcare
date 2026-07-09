// import { Link } from 'react-router-dom'
// import { CATEGORIES, PRODUCTS } from '../lib/constants'
// import { ProductCard } from '../components/product/ProductCard'

// export function HomePage() {
//   const featured = PRODUCTS.filter((product) => product.is_featured)
//   const careStats = [
//     { label: 'Orders reviewed', value: '24k+' },
//     { label: 'Verified products', value: PRODUCTS.length * 120 },
//     { label: 'Rx checks', value: '15 min' },
//   ]

//   return (
//     <main>
//       <section className="hero-panel border-b border-slate-200">
//         <div className="container-page grid items-center gap-8 py-10 md:grid-cols-[1.05fr_0.95fr] md:py-14">
//           <div>
//             <p className="text-sm font-bold uppercase tracking-wide text-teal-700">Trusted pharmacy delivery</p>
//             <h1 className="mt-3 text-4xl font-bold leading-tight text-slate-950 md:text-6xl">
//               Medicines, care products, and Rx review in one calm flow.
//             </h1>
//             <p className="mt-5 max-w-2xl text-lg text-slate-600">
//               Browse essentials, upload prescriptions for restricted products, and track every order from payment to delivery.
//             </p>
//             <div className="mt-7 flex flex-wrap gap-3">
//               <Link
//                 className="focus-ring inline-flex min-h-10 items-center justify-center rounded-md bg-teal-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-800"
//                 to="/products"
//               >
//                 Shop medicines
//               </Link>
//               <Link
//                 className="focus-ring inline-flex min-h-10 items-center justify-center rounded-md bg-white px-4 py-2 text-sm font-semibold text-slate-900 ring-1 ring-slate-200 transition hover:bg-slate-50"
//                 to="/admin"
//               >
//                 Admin dashboard
//               </Link>
//             </div>
//             <div className="mt-8 grid max-w-xl gap-3 sm:grid-cols-3">
//               {careStats.map((stat) => (
//                 <div className="rounded-lg border border-white/80 bg-white/75 p-4 shadow-sm backdrop-blur" key={stat.label}>
//                   <span className="block text-2xl font-black text-slate-950">{stat.value}</span>
//                   <span className="mt-1 block text-xs font-bold uppercase tracking-wide text-slate-500">{stat.label}</span>
//                 </div>
//               ))}
//             </div>
//           </div>
//           <div className="surface-card overflow-hidden rounded-lg p-2">
//             <img
//               alt="Pharmacy products arranged for online delivery"
//               className="h-[360px] w-full rounded-md object-cover"
//               src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=1100&q=80"
//             />
//             <div className="grid gap-3 p-3 sm:grid-cols-3">
//               {['Same-day slots', 'Secure Rx upload', 'Live order tracking'].map((item) => (
//                 <span className="rounded-md bg-slate-50 px-3 py-2 text-center text-xs font-bold text-slate-700" key={item}>
//                   {item}
//                 </span>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>
//       <section className="container-page py-10">
//         <div className="flex items-end justify-between gap-4">
//           <div>
//             <p className="text-sm font-bold uppercase tracking-wide text-teal-700">Categories</p>
//             <h2 className="mt-1 text-2xl font-bold text-slate-950">Shop by need</h2>
//           </div>
//           <Link className="focus-ring rounded-md px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100" to="/products">
//             View all
//           </Link>
//         </div>
//         <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
//           {CATEGORIES.map((category) => (
//             <Link
//               className="surface-card interactive-card focus-ring group overflow-hidden rounded-lg text-left"
//               key={category.slug}
//               to={`/category/${category.slug}`}
//             >
//               <div className="relative">
//                 <img alt={category.name} className="h-36 w-full object-cover transition duration-300 group-hover:scale-105" src={category.image} />
//                 <span className="absolute inset-x-3 bottom-3 rounded-md bg-white/92 px-3 py-2 font-bold text-slate-950 shadow-sm">
//                   {category.name}
//                 </span>
//               </div>
//             </Link>
//           ))}
//         </div>
//       </section>
//       <section className="container-page pb-12">
//         <div className="flex items-end justify-between gap-4">
//           <div>
//             <p className="text-sm font-bold uppercase tracking-wide text-teal-700">Popular now</p>
//             <h2 className="mt-1 text-2xl font-bold text-slate-950">Featured products</h2>
//           </div>
//           <Link className="focus-ring rounded-md px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100" to="/products">
//             Explore catalog
//           </Link>
//         </div>
//         <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
//           {featured.map((product) => (
//             <ProductCard key={product.id} product={product} />
//           ))}
//         </div>
//       </section>
//     </main>
//   )
// }
import { Link } from 'react-router-dom'
import { CATEGORIES, PRODUCTS } from '../lib/constants'
import { ProductCard } from '../components/product/ProductCard'

export function HomePage() {
  const featured = PRODUCTS.filter((product) => product.is_featured)

  const careStats = [
    { label: 'Orders reviewed', value: '24k+' },
    { label: 'Verified products', value: PRODUCTS.length * 120 },
    { label: 'Rx checks', value: '15 min' },
  ]

  return (
    <main>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-emerald-100 bg-linear-to-br from-emerald-50 via-white to-lime-50">
        {/* Decorative Background */}
        <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-emerald-300/20 blur-3xl"></div>
        <div className="absolute right-0 bottom-0 h-112 w-md rounded-full bg-lime-300/20 blur-3xl"></div>

        <div className="container-page relative z-10 grid items-center gap-16 py-16 md:grid-cols-[1.05fr_0.95fr]">
          {/* Left Content */}
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-700">
              Trusted pharmacy delivery
            </p>

            <h1 className="mt-4 text-5xl font-black leading-tight tracking-tight text-stone-900 md:text-7xl">
              Medicines, care products, and Rx review in one calm flow.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-stone-600">
              Browse essentials, upload prescriptions for restricted products,
              and track every order from payment to delivery.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                className="focus-ring inline-flex min-h-12 items-center justify-center rounded-xl bg-linear-to-r from-emerald-600 via-green-600 to-lime-500 px-7 py-3 text-sm font-bold text-white shadow-xl shadow-emerald-400/30 transition-all duration-300 hover:-translate-y-1 hover:scale-105"
                to="/products"
              >
                Shop medicines
              </Link>

              {/* <Link
                className="focus-ring inline-flex min-h-12 items-center justify-center rounded-xl border border-emerald-100 bg-white/90 px-7 py-3 text-sm font-semibold text-stone-700 shadow-lg backdrop-blur transition-all duration-300 hover:border-emerald-300 hover:bg-emerald-50"
                to="/admin"
              >
                Admin dashboard
              </Link> */}
            </div>

            <div className="mt-10 grid max-w-xl gap-5 sm:grid-cols-3">
              {careStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-3xl border border-emerald-100 bg-white/80 p-6 shadow-xl shadow-emerald-100/40 backdrop-blur transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                >
                  <span className="block text-4xl font-black text-emerald-700">
                    {stat.value}
                  </span>

                  <span className="mt-2 block text-xs font-bold uppercase tracking-[0.2em] text-stone-500">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Hero Image */}
          <div className="overflow-hidden rounded-4xl border border-emerald-100 bg-white p-3 shadow-2xl shadow-emerald-100">
            <img
              alt="Pharmacy products arranged for online delivery"
              className="h-107 w-full rounded-3xl object-cover"
              src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=1100&q=80"
            />

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {[
                'Same-day slots',
                'Secure Rx upload',
                'Live order tracking',
              ].map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-linear-to-r from-emerald-100 to-lime-100 px-4 py-3 text-center text-xs font-bold text-emerald-700 shadow"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="container-page py-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-700">
              Categories
            </p>

            <h2 className="mt-2 text-4xl font-black text-stone-900">
              Shop by need
            </h2>
          </div>

          <Link
            className="focus-ring rounded-full border border-emerald-200 px-5 py-2 text-sm font-semibold text-stone-700 transition-all duration-300 hover:bg-emerald-50"
            to="/products"
          >
            View all
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => (
            <Link
              key={category.slug}
              to={`/category/${category.slug}`}
              className="focus-ring group overflow-hidden rounded-[2rem] border border-emerald-100 bg-white shadow-lg transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
            >
              <div className="relative overflow-hidden">
                <img
                  alt={category.name}
                  className="h-44 w-full object-cover transition duration-700 group-hover:scale-110"
                  src={category.image}
                />

                <span className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/95 px-5 py-3 text-center font-bold text-stone-900 shadow-lg backdrop-blur">
                  {category.name}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container-page pb-24">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-emerald-700">
              Popular now
            </p>

            <h2 className="mt-2 text-4xl font-black text-stone-900">
              Featured products
            </h2>
          </div>

          <Link
            className="focus-ring rounded-full border border-emerald-200 px-5 py-2 text-sm font-semibold text-stone-700 transition-all duration-300 hover:bg-emerald-50"
            to="/products"
          >
            Explore catalog
          </Link>
        </div>

        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  )
}
