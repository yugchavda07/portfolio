import Reveal from '../components/Reveal.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { projects } from '../data/portfolio.js'

export default function ProjectsSection() {
  return (
    <Reveal delay={300}>
      <section id="projects" className="mt-6 scroll-mt-[40vh]">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-amber-200/80">
              Selected Work
            </p>
            <h2 className="mt-4 max-w-3xl text-3xl font-bold tracking-[-0.05em] text-white sm:text-4xl">
              Projects that show both your frontend polish and your backend depth.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-white/62">
            Each project represents real built products, not tutorial exercises. They
            demonstrate end-to-end thinking from database schema to user interface.
          </p>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </section>
    </Reveal>
  )
}
