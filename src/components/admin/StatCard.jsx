export function StatCard({ stat }) {
  return (
    <article className={`rounded-lg p-5 ${stat.tone}`}>
      <p className="text-sm font-semibold">{stat.label}</p>
      <p className="mt-3 text-3xl font-bold">{stat.value}</p>
    </article>
  )
}
