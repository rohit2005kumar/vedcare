// import { CATEGORIES } from '../../lib/constants'
// import { Input } from '../ui/Input'

// export function ProductFilters({ filters, onChange }) {
//   return (
//     <section className="surface-card grid gap-3 rounded-lg p-4 md:grid-cols-4">
//       <Input
//         id="search"
//         label="Search"
//         onChange={(event) => onChange({ query: event.target.value })}
//         placeholder="Name or composition"
//         value={filters.query}
//       />
//       <label className="grid gap-1.5 text-sm font-medium text-slate-700">
//         Category
//         <select
//           className="focus-ring rounded-md border border-slate-200 bg-white px-3 py-2"
//           onChange={(event) => onChange({ category: event.target.value })}
//           value={filters.category}
//         >
//           <option value="all">All categories</option>
//           {CATEGORIES.map((category) => (
//             <option key={category.slug} value={category.slug}>
//               {category.name}
//             </option>
//           ))}
//         </select>
//       </label>
//       <label className="grid gap-1.5 text-sm font-medium text-slate-700">
//         Prescription
//         <select
//           className="focus-ring rounded-md border border-slate-200 bg-white px-3 py-2"
//           onChange={(event) => onChange({ rx: event.target.value })}
//           value={filters.rx}
//         >
//           <option value="all">All</option>
//           <option value="otc">OTC only</option>
//           <option value="rx">Rx required</option>
//         </select>
//       </label>
//       <label className="grid gap-1.5 text-sm font-medium text-slate-700">
//         Sort
//         <select
//           className="focus-ring rounded-md border border-slate-200 bg-white px-3 py-2"
//           onChange={(event) => onChange({ sort: event.target.value })}
//           value={filters.sort}
//         >
//           <option value="featured">Featured</option>
//           <option value="price-low">Price low to high</option>
//           <option value="price-high">Price high to low</option>
//         </select>
//       </label>
//     </section>
//   )
// }
import { CATEGORIES } from '../../lib/constants'
import { Input } from '../ui/Input'

export function ProductFilters({ filters, onChange }) {
  return (
    <section className="grid gap-5 rounded-3xl border border-emerald-100 bg-white/90 p-6 shadow-xl shadow-emerald-100/40 backdrop-blur md:grid-cols-2 lg:grid-cols-4">
      <Input
        id="search"
        label="Search"
        onChange={(event) => onChange({ query: event.target.value })}
        placeholder="Name or composition"
        value={filters.query}
      />

      <label className="grid gap-2 text-sm font-semibold text-stone-700">
        <span className="uppercase tracking-wide text-emerald-700">
          Category
        </span>

        <select
          className="focus-ring h-12 rounded-xl border border-emerald-200 bg-gradient-to-r from-white to-emerald-50 px-4 text-stone-700 shadow-sm transition-all duration-300 hover:border-emerald-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
          onChange={(event) => onChange({ category: event.target.value })}
          value={filters.category}
        >
          <option value="all">All categories</option>

          {CATEGORIES.map((category) => (
            <option key={category.slug} value={category.slug}>
              {category.name}
            </option>
          ))}
        </select>
      </label>

      <label className="grid gap-2 text-sm font-semibold text-stone-700">
        <span className="uppercase tracking-wide text-emerald-700">
          Prescription
        </span>

        <select
          className="focus-ring h-12 rounded-xl border border-emerald-200 bg-gradient-to-r from-white to-emerald-50 px-4 text-stone-700 shadow-sm transition-all duration-300 hover:border-emerald-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
          onChange={(event) => onChange({ rx: event.target.value })}
          value={filters.rx}
        >
          <option value="all">All</option>
          <option value="otc">OTC only</option>
          <option value="rx">Rx required</option>
        </select>
      </label>

      <label className="grid gap-2 text-sm font-semibold text-stone-700">
        <span className="uppercase tracking-wide text-emerald-700">
          Sort
        </span>

        <select
          className="focus-ring h-12 rounded-xl border border-emerald-200 bg-gradient-to-r from-white to-emerald-50 px-4 text-stone-700 shadow-sm transition-all duration-300 hover:border-emerald-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
          onChange={(event) => onChange({ sort: event.target.value })}
          value={filters.sort}
        >
          <option value="featured">Featured</option>
          <option value="price-low">Price low to high</option>
          <option value="price-high">Price high to low</option>
        </select>
      </label>
    </section>
  )
}
