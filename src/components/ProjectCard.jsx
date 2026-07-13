import Pill from './Pill.jsx'

export default function ProjectCard({ project, index }) {
  return (
    <article className="group relative rounded-[2rem] border border-white/10 bg-white/[0.045] p-6 shadow-[0_24px_70px_rgba(0,0,0,0.2)] transition-all duration-500 hover:-translate-y-2 hover:border-amber-400/25 hover:shadow-[0_32px_90px_rgba(255,159,67,0.08)]">
      <div className="flex items-center justify-between gap-4">
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-white/62">
          Project
        </span>
      </div>

      <h3 className="mt-5 text-2xl font-bold tracking-[-0.04em] text-white transition-colors duration-300 group-hover:text-amber-100">
        {project.title}
      </h3>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {project.tech.map(t => (
          <Pill key={t}>{t}</Pill>
        ))}
      </div>

      <p className="mt-4 text-sm leading-7 text-white/68 transition-colors duration-300 group-hover:text-white/85">
        {project.description}
      </p>
    </article>
  )
}
