export function Input({ label, id, className = '', ...props }) {
  return (
    <label className="grid gap-1.5 text-sm font-medium text-slate-700" htmlFor={id}>
      {label}
      <input
        id={id}
        className={`focus-ring rounded-md border border-slate-200 bg-white px-3 py-2 text-slate-900 shadow-sm ${className}`}
        {...props}
      />
    </label>
  )
}
