import Reveal from '../components/Reveal.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { projects } from '../data/portfolio.js'

export default function ProjectsSection() {
  return (
    <Reveal delay={300}>
      <section id="projects" className="mt-6 scroll-mt-24">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-7">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              Selected Work
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-800 dark:text-white">
              Featured Projects
            </h2>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-sm sm:text-right">
            Real products — built end-to-end with a full stack
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </section>
    </Reveal>
  )
}
