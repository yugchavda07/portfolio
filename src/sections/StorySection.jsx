import Reveal from '../components/Reveal.jsx'
import { strengths } from '../data/portfolio.js'

export default function StorySection() {
  return (
    <Reveal delay={100}>
      <section id="story" className="mt-6 grid gap-6 lg:grid-cols-[0.85fr_1.15fr] scroll-mt-[40vh]">
        {/* Summary */}
        <article className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-amber-200/80">
            Professional Summary
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-[-0.05em] text-white sm:text-4xl">
            A builder who likes useful systems more than decorative portfolios.
          </h2>
          <p className="mt-5 text-base leading-7 text-white/68">
            This version is designed to feel more editorial and less template-driven. It turns
            your resume into a focused story: strong backend systems, AI integrations, real-time
            product work, and the ability to ship clean interfaces end-to-end.
          </p>
        </article>

        {/* Strengths */}
        <article className="rounded-[2rem] border border-white/10 bg-gradient-to-tl from-white/[0.04] to-white/[0.01] p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-amber-200/80">
            What I Bring
          </p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {strengths.map(item => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm leading-6 text-white/82"
              >
                {item}
              </div>
            ))}
          </div>
        </article>
      </section>
    </Reveal>
  )
}
