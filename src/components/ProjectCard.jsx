import Pill from './Pill.jsx'

const statsMap = {
  'Echo Scrum': { stat: '50+', label: 'Active Sprints' },
  'AI-Powered Project Management': { stat: '1.2K+', label: 'Tickets Created' },
  'RAG-Based Document Q&A Chatbot': { stat: '98%', label: 'Answer Accuracy' },
  'QR Code Food Court Ordering System': { stat: '500+', label: 'Orders Placed' },
}

export default function ProjectCard({ project, index }) {
  const stat = statsMap[project.title] || { stat: 'Live', label: 'Production' }

  return (
    <article className="group flex flex-col rounded-3xl border border-slate-200/60 bg-white/80 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-200 hover:shadow-[0_16px_40px_rgba(99,102,241,0.10)] dark:border-white/10 dark:bg-white/[0.035] dark:hover:border-indigo-400/25 dark:hover:shadow-[0_16px_40px_rgba(99,102,241,0.08)]">

      {/* Card header */}
      <div className="flex items-center justify-between">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Live
          </span>
          <span className="font-mono text-xs text-slate-400 dark:text-slate-500">
            project_{String(index + 1).padStart(2, '0')}.md
          </span>
        </div>
      </div>

      {/* Title row */}
      <div className="mt-6 flex items-start justify-between gap-4">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white leading-tight">
            {project.title}
          </h3>
          <p className="mt-1 text-xs font-medium text-indigo-600 dark:text-indigo-400">
            v1.0 · Production Ready
          </p>
        </div>
        {/* Metric */}
        <div className="text-right flex-shrink-0">
          <p className="text-xl font-black text-indigo-600 dark:text-indigo-400 leading-none">{stat.stat}</p>
          <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 mt-1 uppercase tracking-wide">{stat.label}</p>
        </div>
      </div>

      {/* Description */}
      <p className="mt-4 flex-1 text-sm leading-7 text-slate-600 dark:text-slate-400">
        {project.description}
      </p>

      {/* Tech tags */}
      <div className="mt-5 border-t border-slate-100 pt-4 dark:border-white/8">
        <div className="flex flex-wrap gap-2">
          {project.tech.map(t => (
            <span
              key={t}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-400"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}
