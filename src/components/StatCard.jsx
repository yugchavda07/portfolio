export default function StatCard({ value, label }) {
  return (
    <article className="rounded-3xl border border-white/10 bg-black/15 p-4 shadow-[0_18px_50px_rgba(0,0,0,0.2)] backdrop-blur-xl">
      <p className="text-3xl font-extrabold tracking-[-0.06em] text-white">{value}</p>
      <p className="mt-1 text-sm leading-6 text-white/64">{label}</p>
    </article>
  )
}
