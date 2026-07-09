export function Badge({ children, tone = 'teal' }) {
  const tones = {
    teal: 'bg-teal-50 text-teal-800 ring-teal-100',
    amber: 'bg-amber-50 text-amber-800 ring-amber-100',
    slate: 'bg-slate-100 text-slate-700 ring-slate-200',
    rose: 'bg-rose-50 text-rose-800 ring-rose-100',
  }

  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${tones[tone]}`}>
      {children}
    </span>
  )
}
