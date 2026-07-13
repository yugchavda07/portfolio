import Reveal from '../components/Reveal.jsx'
import { stack } from '../data/portfolio.js'

export default function SkillsSection() {
  return (
    <Reveal delay={250}>
      <section id="skills" className="mt-6 scroll-mt-24">
        <div className="rounded-3xl border border-slate-200/60 bg-white/70 p-6 shadow-sm backdrop-blur-xl transition-colors duration-500 dark:border-white/10 dark:bg-white/[0.035] sm:p-8">

          {/* Header */}
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between mb-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
                Technical Skills
              </p>
              <h2 className="mt-2 text-2xl font-bold text-slate-800 dark:text-white">
                My Tech Stack
              </h2>
            </div>
            <p className="text-sm text-slate-400 dark:text-slate-500 max-w-xs sm:text-right">
              Technologies I work with daily in production projects
            </p>
          </div>

          {/* Skills grid */}
          <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {stack.map((item, idx) => (
              <div
                key={idx}
                className="group flex flex-col gap-3 rounded-2xl border border-slate-200/70 bg-slate-50/60 p-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-md dark:border-white/8 dark:bg-[#12131a] dark:hover:border-indigo-400/25"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-medium text-slate-400 dark:text-slate-500">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                </div>
                <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-200 leading-tight">
                  {typeof item === 'string' ? item : item.value}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Reveal>
  )
}
