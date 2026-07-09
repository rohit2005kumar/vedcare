// export function Footer() {
//   return (
//     <footer className="border-t border-slate-200 bg-slate-950">
//       <div className="container-page grid gap-6 py-8 text-sm text-slate-600 md:grid-cols-3">
//         <div>
//           <p className="font-bold text-white">MedXplore</p>
//           <p className="mt-2 max-w-sm text-slate-300">Online pharmacy storefront for medicines and healthcare essentials.</p>
//         </div>
//         <div>
//           <p className="font-semibold text-white">Care</p>
//           <p className="mt-2 text-slate-300">Prescription review, order tracking, and pharmacist-controlled fulfilment.</p>
//         </div>
//         <div>
//           <p className="font-semibold text-white">Compliance</p>
//           <p className="mt-2 text-slate-300">Prescription medicines require verified uploads before dispatch.</p>
//         </div>
//       </div>
//     </footer>
//   )
// }
export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-emerald-800 bg-linear-to-br from-emerald-950 via-green-900 to-stone-950 text-white">

      {/* Background Glow */}
      <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-lime-400/10 blur-3xl"></div>

      <div className="container-page relative z-10 py-16">

        <div className="grid gap-10 md:grid-cols-3">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-linear-to-br from-emerald-500 via-green-500 to-lime-400 text-lg font-black shadow-lg shadow-emerald-600/30">
                M
              </div>

              <div>
                <h2 className="text-2xl font-black tracking-tight">
                  VedCare
                </h2>

                <p className="text-xs uppercase tracking-[0.25em] text-emerald-300">
                  Care Delivered
                </p>
              </div>

            </div>

            <p className="mt-6 max-w-sm leading-7 text-stone-300">
              Online pharmacy storefront for medicines and healthcare essentials.
            </p>
          </div>

          {/* Care */}
          <div>
            <h3 className="text-lg font-bold text-white">
              Care
            </h3>

            <div className="mt-6 h-1 w-16 rounded-full bg-linear-to-r from-emerald-400 to-lime-400"></div>

            <p className="mt-5 leading-7 text-stone-300">
              Prescription review, order tracking, and pharmacist-controlled fulfilment.
            </p>
          </div>

          {/* Compliance */}
          <div>
            <h3 className="text-lg font-bold text-white">
              Compliance
            </h3>

            <div className="mt-6 h-1 w-16 rounded-full bg-linear-to-r from-emerald-400 to-lime-400"></div>

            <p className="mt-5 leading-7 text-stone-300">
              Prescription medicines require verified uploads before dispatch.
            </p>
          </div>

        </div>

        {/* Divider */}

        <div className="my-10 border-t border-emerald-800"></div>

        {/* Bottom */}

        <div className="flex flex-col items-center justify-between gap-4 text-center text-sm text-stone-400 md:flex-row">

          <p>
            © {new Date().getFullYear()} MedXplore. All rights reserved.
          </p>

          <p>
            🌿 Trusted Ayurvedic Wellness • Secure Shopping • Fast Delivery
          </p>

        </div>

      </div>

    </footer>
  )
}