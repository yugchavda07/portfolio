export default function Pill({ children }) {
  return (
    <span className="rounded-full border border-slate-200 bg-slate-100/40 px-2.5 py-0.5 text-xs font-semibold text-slate-600 transition-colors duration-300 dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
      {children}
    </span>
  )
}
