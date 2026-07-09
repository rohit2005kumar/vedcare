// import { Link, NavLink } from 'react-router-dom'
// import { NAV_ITEMS } from '../../lib/constants'
// import { useCart } from '../../hooks/useCart'

// export function Header() {
//   const { count } = useCart()

//   return (
//     <header className="sticky top-0 z-20 border-b border-teal-900/10 bg-white/85 shadow-sm shadow-slate-200/60 backdrop-blur-xl">
//       <div className="container-page flex min-h-16 items-center justify-between gap-4">
//         <Link className="focus-ring flex items-center gap-2 rounded-md text-left" to="/">
//           <span className="grid size-10 place-items-center rounded-lg bg-teal-700 text-base font-black text-white shadow-lg shadow-teal-700/20">
//             M
//           </span>
//           <span>
//             <span className="block text-lg font-black leading-tight text-slate-950">MedXplore</span>
//             <span className="block text-xs font-semibold text-teal-700">Care delivered</span>
//           </span>
//         </Link>
//         <nav className="hidden items-center gap-1 md:flex">
//           {NAV_ITEMS.map((item) => (
//             <NavLink
//               className={({ isActive }) =>
//                 `focus-ring rounded-md px-3 py-2 text-sm font-semibold transition ${
//                   isActive ? 'bg-teal-700 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
//                 }`
//               }
//               end={item.path === '/'}
//               key={item.path}
//               to={item.path}
//             >
//               {item.label}
//             </NavLink>
//           ))}
//         </nav>
//         <Link
//           className="focus-ring inline-flex min-h-10 items-center justify-center rounded-md bg-slate-950 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition hover:bg-teal-800"
//           to="/cart"
//         >
//           Cart ({count})
//         </Link>
//       </div>
//       <nav className="container-page flex gap-2 overflow-x-auto pb-3 md:hidden">
//         {NAV_ITEMS.map((item) => (
//           <NavLink
//             className={({ isActive }) =>
//               `focus-ring shrink-0 rounded-full px-3 py-1.5 text-xs font-bold transition ${
//                 isActive ? 'bg-teal-700 text-white' : 'bg-slate-100 text-slate-700'
//               }`
//             }
//             end={item.path === '/'}
//             key={item.path}
//             to={item.path}
//           >
//             {item.label}
//           </NavLink>
//         ))}
//       </nav>
//     </header>
//   )
// }
import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { NAV_ITEMS } from '../../lib/constants'
import { useCart } from '../../hooks/useCart'

export function Header() {
  const { count } = useCart()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-200/60 bg-linear-to-r from-emerald-50/95 via-white/95 to-lime-50/95 shadow-lg shadow-emerald-200/20 backdrop-blur-2xl">

      <div className="container-page flex min-h-20 items-center justify-between gap-4">

        {/* Logo */}
        <Link
          className="focus-ring group flex items-center gap-3 rounded-xl transition-all duration-300 hover:scale-105"
          to="/"
        >
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-linear-to-br from-emerald-600 via-green-600 to-lime-500 text-lg font-black text-white shadow-xl shadow-emerald-500/30 transition-all duration-300 group-hover:rotate-6 group-hover:scale-110">
            VC
          </span>

          <span>
            <span className="block text-2xl font-black tracking-tight text-stone-800">
              VedCare
            </span>

            <span className="block text-xs font-semibold uppercase tracking-[0.25em] text-emerald-700">
              Care delivered
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-2 rounded-full border border-emerald-100 bg-white/70 p-2 shadow-md backdrop-blur md:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              end={item.path === '/'}
              to={item.path}
              className={({ isActive }) =>
                `focus-ring rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? 'bg-linear-to-r from-emerald-600 to-green-600 text-white shadow-lg shadow-emerald-500/30'
                    : 'text-stone-700 hover:bg-emerald-50 hover:text-emerald-700'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Cart */}
        <Link
          className="focus-ring hidden min-h-11 items-center justify-center rounded-xl bg-linear-to-r from-emerald-600 via-green-600 to-lime-500 px-6 py-3 text-sm font-bold text-white shadow-xl shadow-emerald-500/30 transition-all duration-300 hover:-translate-y-1 hover:scale-105 md:inline-flex"
          to="/cart"
        >
          Cart ({count})
        </Link>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">

          <Link
            to="/cart"
            className="relative rounded-xl bg-emerald-600 p-3 text-white shadow-lg"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.4-7M7 13l-2 7h12M10 21a1 1 0 100-2 1 1 0 000 2zm8 0a1 1 0 100-2 1 1 0 000 2z"
              />
            </svg>

            {count > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                {count}
              </span>
            )}
          </Link>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-xl border border-emerald-200 bg-white p-3 shadow-md transition hover:bg-emerald-50"
          >
            {menuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-emerald-700"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-emerald-700"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>

        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`overflow-hidden transition-all duration-300 md:hidden ${
          menuOpen ? 'max-h-96 border-t border-emerald-100' : 'max-h-0'
        }`}
      >
        <nav className="container-page flex flex-col gap-2 bg-white py-4">

          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              end={item.path === '/'}
              to={item.path}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `rounded-xl px-5 py-3 text-base font-semibold transition-all duration-300 ${
                  isActive
                    ? 'bg-linear-to-r from-emerald-600 to-green-600 text-white shadow-lg'
                    : 'text-stone-700 hover:bg-emerald-50 hover:text-emerald-700'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          <Link
            to="/cart"
            onClick={() => setMenuOpen(false)}
            className="mt-2 rounded-xl bg-linear-to-r from-emerald-600 via-green-600 to-lime-500 px-5 py-3 text-center font-bold text-white shadow-lg"
          >
            Cart ({count})
          </Link>

        </nav>
      </div>

    </header>
  )
}