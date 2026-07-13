import Reveal from '../components/Reveal.jsx'
import { workBullets, timeline } from '../data/portfolio.js'

export default function ExperienceSection() {
  return (
    <Reveal delay={200}>
      <section id="experience" className="mt-6 grid gap-6 lg:grid-cols-[1fr_1fr] scroll-mt-[40vh]">
        {/* Work Experience */}
        <article className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-amber-200/80">
            Experience
          </p>
          <div className="mt-5 space-y-4">
            {workBullets.map(bullet => (
              <div
                key={bullet}
                className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-7 text-white/74"
              >
                {bullet}
              </div>
            ))}
          </div>
        </article>

        {/* Timeline */}
        <article className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-amber-200/80">
            Timeline
          </p>
          <div className="mt-5 space-y-4">
            {timeline.map(item => (
              <div key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-1 text-sm leading-6 text-white/62">{item.meta}</p>
              </div>
            ))}
          </div>
        </article>
      </section>
    </Reveal>
  )
}
