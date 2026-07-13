import { useState } from 'react'
import Reveal from '../components/Reveal.jsx'
import { strengths, proofPoints } from '../data/portfolio.js'

const portraitSrc = '/profile-photo.jpeg'

export default function StorySection() {
  const [imageMissing, setImageMissing] = useState(false)

  return (
    <Reveal delay={100}>
      <section id="story" className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.4fr] scroll-mt-24">

        {/* Left — Portrait & Stats */}
        <div className="flex flex-col gap-4">
          {/* Portrait card */}
          <div className="group relative overflow-hidden rounded-3xl border border-slate-200/60 bg-white/70 p-3 shadow-sm backdrop-blur-xl transition-colors duration-500 dark:border-white/10 dark:bg-white/[0.02]">
            <div className="relative overflow-hidden rounded-2xl border border-slate-100 bg-slate-50 dark:border-white/8 dark:bg-gradient-to-br dark:from-[#1e1e2e] dark:via-[#12131b] dark:to-[#0f1016]">
              {!imageMissing ? (
                <>
                  <img
                    src={portraitSrc}
                    alt="Portrait of Yug Chavda"
                    className="aspect-[4/3] h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    onError={() => setImageMissing(true)}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 transition-opacity duration-400 group-hover:opacity-100" />
                </>
              ) : (
                <div className="flex aspect-[4/3] items-end bg-gradient-to-br from-indigo-50 to-cyan-50 p-6 dark:from-indigo-950/30 dark:to-cyan-950/20">
                  <div>
                    <p className="text-4xl font-black text-slate-800 dark:text-white">Yug Chavda</p>
                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                      Add your photo at <code className="font-mono">public/profile-photo.jpeg</code>
                    </p>
                  </div>
                </div>
              )}

              {/* Name overlay */}
              <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/60 bg-white/90 px-4 py-2.5 backdrop-blur-md dark:border-white/10 dark:bg-black/60">
                <p className="text-sm font-bold text-slate-900 dark:text-white">Yug Chavda</p>
                <p className="text-xs font-medium tracking-wider text-slate-500 dark:text-slate-400">
                  Ahmedabad, India
                </p>
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-3">
            {proofPoints.map((item, index) => (
              <div
                key={index}
                className="rounded-2xl border border-slate-200/60 bg-white/70 p-4 shadow-sm backdrop-blur-md transition-all duration-200 hover:border-indigo-200 hover:shadow-md dark:border-white/10 dark:bg-white/[0.02]"
              >
                <p className="text-2xl font-black text-indigo-600 dark:text-amber-400">
                  {item.value}
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 leading-tight">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Bio & Competencies */}
        <article className="flex flex-col rounded-3xl border border-slate-200/60 bg-white/70 p-5 shadow-sm backdrop-blur-xl transition-colors duration-500 dark:border-white/10 dark:bg-white/[0.02] sm:p-6">
          <div className="flex flex-col h-full rounded-2xl border border-slate-200/50 bg-slate-50/60 p-6 dark:border-white/8 dark:bg-[#12131a]/30">

            {/* IDE-style tab bar */}
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-white/10">
              <div className="flex items-center gap-3">
                <div className="flex gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-rose-400" />
                  <span className="h-3 w-3 rounded-full bg-amber-400" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400" />
                </div>
                <span className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
                  about.md
                </span>
              </div>
              <span className="flex items-center gap-1.5 text-xs font-medium text-slate-400 dark:text-slate-500">
                <span className="h-2 w-2 rounded-full bg-indigo-500" />
                Read Only
              </span>
            </div>

            {/* Bio */}
            <div className="mt-6 flex-1 space-y-5">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
                About Me
              </h2>
              <p className="text-base leading-8 text-slate-600 dark:text-slate-400">
                I'm Yug — a full-stack developer focused on building scalable, high-performance web
                applications. I work across the entire stack, bridging solid backend logic with clean,
                intuitive frontend experiences.
              </p>
              <p className="text-base leading-8 text-slate-600 dark:text-slate-400">
                My work at Indianic Infotech involved building real production features — Redis caching,
                real-time notifications, agile project tooling — and I bring that same product mindset
                to every project I take on.
              </p>
            </div>

            {/* Competencies */}
            <div className="mt-6 border-t border-slate-200 pt-5 dark:border-white/10">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500 mb-3">
                Core Skills
              </p>
              <div className="flex flex-wrap gap-2">
                {strengths.map(item => (
                  <span
                    key={item}
                    className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </article>

      </section>
    </Reveal>
  )
}
