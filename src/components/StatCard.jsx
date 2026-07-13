export default function StatCard({ value, label }) {
  return (
    <article className="rounded-2xl border border-slate-200/50 bg-white/45 p-4 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-300 dark:border-white/10 dark:bg-white/[0.02] dark:shadow-md dark:hover:border-white/20">
      <p className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
        {value}
      </p>
      <p className="mt-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
        {label}
      </p>
    </article>
  )
}
