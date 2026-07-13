import { useState } from 'react'
import Reveal from '../components/Reveal.jsx'
import { workBullets, timeline } from '../data/portfolio.js'

const cardTypeLabel = ['Current Role', 'Education', 'Availability']

export default function ExperienceSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  const handleNext = () => {
    setActiveIndex(prev => (prev + 1) % timeline.length)
  }

  return (
    <Reveal delay={200}>
      <section id="experience" className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr] scroll-mt-24">

        {/* Left — Work contributions */}
        <article className="rounded-3xl border border-slate-200/60 bg-white/70 p-6 shadow-sm backdrop-blur-xl transition-colors duration-500 dark:border-white/10 dark:bg-white/[0.035] sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Internship at Indianic Infotech
          </p>
          <h2 className="mt-2 text-2xl font-bold text-slate-800 dark:text-white">
            What I Built & Contributed
          </h2>

          <div className="mt-6 space-y-3">
            {workBullets.map((bullet, idx) => (
              <div
                key={idx}
                className="flex gap-3 rounded-2xl border border-slate-100 bg-slate-50/60 p-5 transition-all duration-200 hover:border-indigo-100 hover:bg-indigo-50/30 dark:border-white/8 dark:bg-white/[0.02] dark:hover:border-indigo-500/15"
              >
                <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-indigo-500 dark:text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
                <p className="text-base leading-7 text-slate-700 dark:text-slate-300">{bullet}</p>
              </div>
            ))}
          </div>
        </article>

        {/* Right — Interactive timeline card stack */}
        <article className="flex flex-col rounded-3xl border border-slate-200/60 bg-white/70 p-6 shadow-sm backdrop-blur-xl transition-colors duration-500 dark:border-white/10 dark:bg-white/[0.035] sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Experience Timeline
          </p>
          <h2 className="mt-2 text-2xl font-bold text-slate-800 dark:text-white">
            Career & Education
          </h2>

          {/* Stacked card deck */}
          <div
            className="relative mt-7 h-56 w-full cursor-pointer select-none"
            onClick={handleNext}
            role="button"
            aria-label="Click to cycle through timeline cards"
          >
            {timeline.map((item, idx) => {
              const pos = (idx - activeIndex + timeline.length) % timeline.length

              const posStyles = [
                'z-30 translate-y-0 rotate-0 scale-100 opacity-100 shadow-lg border-indigo-200/60 dark:border-indigo-400/20',
                'z-20 translate-y-3 -rotate-1 scale-[0.97] opacity-75 shadow border-slate-200 dark:border-white/8',
                'z-10 translate-y-6 rotate-1 scale-[0.94] opacity-45 shadow-none border-slate-100 dark:border-white/5',
              ][pos]

              return (
                <div
                  key={idx}
                  className={`absolute inset-x-0 top-0 rounded-2xl border bg-white p-5 transition-all duration-500 ease-out dark:bg-[#12131a] ${posStyles}`}
                >
                  <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-white/8">
                    <div className="flex gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    </div>
                    <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-950/30 dark:text-indigo-300">
                      {cardTypeLabel[idx]}
                    </span>
                  </div>

                  <div className="mt-4 space-y-2">
                    <h3 className="text-base font-bold leading-snug text-slate-800 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{item.meta}</p>
                  </div>
                </div>
              )
            })}
          </div>

          <p className="mt-6 text-center text-sm text-slate-400 dark:text-slate-500">
            Click the card to see the next entry
          </p>
        </article>

      </section>
    </Reveal>
  )
}
