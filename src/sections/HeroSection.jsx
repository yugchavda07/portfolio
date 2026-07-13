const spheres = [
  { size: 'w-24 h-24 sm:w-32 sm:h-32', pos: 'left-[3%] bottom-0', anim: 'animate-float-slow', color: 'from-indigo-400/30 to-cyan-400/20 dark:from-indigo-500/15 dark:to-cyan-500/8' },
  { size: 'w-16 h-16 sm:w-24 sm:h-24', pos: 'left-[18%] bottom-8', anim: 'animate-float-medium', color: 'from-blue-400/25 to-indigo-500/20 dark:from-blue-500/12 dark:to-indigo-500/8' },
  { size: 'w-28 h-28 sm:w-40 sm:h-40', pos: 'left-[32%] -bottom-8', anim: 'animate-float-fast', color: 'from-indigo-500/35 to-purple-400/25 dark:from-indigo-600/15 dark:to-purple-500/8' },
  { size: 'w-20 h-20 sm:w-28 sm:h-28', pos: 'left-[50%] bottom-4', anim: 'animate-float-slow', color: 'from-cyan-400/30 to-blue-500/25 dark:from-cyan-500/12 dark:to-blue-500/8' },
  { size: 'w-32 h-32 sm:w-44 sm:h-44', pos: 'right-[22%] -bottom-10', anim: 'animate-float-medium', color: 'from-purple-400/28 to-pink-500/20 dark:from-purple-500/12 dark:to-pink-500/8' },
  { size: 'w-16 h-16 sm:w-24 sm:h-24', pos: 'right-[10%] bottom-8', anim: 'animate-float-fast', color: 'from-blue-400/30 to-cyan-400/22 dark:from-blue-500/15 dark:to-cyan-400/8' },
  { size: 'w-24 h-24 sm:w-32 sm:h-32', pos: 'right-[2%] -bottom-6', anim: 'animate-float-slow', color: 'from-indigo-400/30 to-blue-500/22 dark:from-indigo-500/15 dark:to-blue-500/8' },
]

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative mt-4 flex min-h-[86vh] w-full flex-col items-center justify-center overflow-hidden rounded-3xl border border-slate-200/60 bg-white/65 shadow-sm backdrop-blur-xl transition-colors duration-500 dark:border-white/10 dark:bg-white/[0.02]"
    >
      {/* Background watermark */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 pointer-events-none select-none z-0 overflow-hidden text-center px-4">
        <p aria-hidden="true" className="text-[16vw] font-black uppercase leading-none text-outline">
          DEV
        </p>
      </div>

      {/* Floating spheres */}
      <div className="absolute inset-x-0 bottom-0 h-[45%] pointer-events-none z-[5] overflow-hidden">
        {spheres.map((s, idx) => (
          <div
            key={idx}
            className={`absolute rounded-full bg-gradient-to-br border border-white/20 shadow-md backdrop-blur-[4px] dark:border-white/5 ${s.size} ${s.pos} ${s.anim} ${s.color}`}
          />
        ))}
      </div>

      {/* Hero content */}
      <div className="relative z-20 flex flex-col items-center text-center px-6 pb-20 sm:pb-24">
        {/* Status badge */}
        <div className="flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/80 px-5 py-2 text-sm font-semibold text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-300">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60"></span>
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
          </span>
          Available for opportunities
        </div>

        {/* Name */}
        <h1 className="mt-8 text-6xl font-black tracking-tight text-slate-900 dark:text-white sm:text-7xl lg:text-8xl xl:text-[6rem] leading-[1.0]">
          Yug Chavda
        </h1>

        {/* Role subtitle */}
        <p className="mt-5 text-lg font-medium text-slate-500 dark:text-slate-400 sm:text-xl">
          Full-Stack Developer &nbsp;·&nbsp; MERN &nbsp;·&nbsp; AI &nbsp;·&nbsp; Real-Time Systems
        </p>

        {/* Short intro */}
        <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-400">
          I build production-ready web applications — from clean, responsive UIs to scalable APIs
          and intelligent backend systems.
        </p>

        {/* CTAs */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#contact"
            className="rounded-full bg-indigo-600 px-8 py-3.5 text-base font-semibold text-white shadow-md shadow-indigo-500/20 transition-all duration-200 hover:scale-[1.03] hover:bg-indigo-500 dark:bg-indigo-500 dark:hover:bg-indigo-400"
          >
            Get in Touch
          </a>
          <a
            href="#projects"
            className="rounded-full border border-slate-300 bg-white px-8 py-3.5 text-base font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:scale-[1.03] hover:bg-slate-50 dark:border-white/15 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
          >
            View Projects
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20">
        <svg className="h-5 w-5 animate-bounce text-slate-400 dark:text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </section>
  )
}
