import { useState } from 'react'
import StatCard from '../components/StatCard.jsx'
import TypingEffect from '../components/TypingEffect.jsx'
import SocialIcons from '../components/SocialIcons.jsx'
import Pill from '../components/Pill.jsx'
import { proofPoints, stack } from '../data/portfolio.js'

const portraitSrc = '/profile-photo.jpeg'

export default function HeroSection() {
  const [imageMissing, setImageMissing] = useState(false)

  return (
    <section className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch">
      {/* Left: Intro */}
      <article className="relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-white/[0.045] p-6 shadow-[0_30px_100px_rgba(0,0,0,0.32)] sm:p-8 lg:p-10">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.03),transparent_40%),radial-gradient(circle_at_top_right,rgba(255,159,67,0.18),transparent_22%),radial-gradient(circle_at_bottom_left,rgba(102,227,255,0.12),transparent_18%)]" />
        <div className="relative">
          <p className="text-xs font-semibold uppercase tracking-[0.34em] text-amber-200/80">
            Full-Stack Portfolio
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.28em] text-white/48">
            <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-emerald-200">
              Immediate availability
            </span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">Ahmedabad, India</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">React · Node · Express · MongoDB</span>
          </div>

          <h1 className="mt-6 max-w-4xl text-5xl font-black leading-[0.9] tracking-[-0.07em] text-white sm:text-6xl lg:text-[5.9rem] font-heading">
            I build useful products with sharp visuals and reliable systems.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
            Full-stack developer with hands-on MERN experience at Indianic Infotech Ltd.
            I enjoy shipping production-ready web apps where the UI is crisp, the backend is
            structured, and the experience feels confident from first click to final action.
          </p>

          <div className="mt-3 text-lg font-medium text-white/60">
            <TypingEffect />
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded-full bg-amber-400 px-5 py-3 font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:bg-amber-300"
            >
              View Projects
            </a>
            <a
              href="mailto:chavdayug5@gmail.com"
              className="rounded-full border border-white/10 bg-white/5 px-5 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/10"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-3">
            {proofPoints.map(item => (
              <StatCard key={item.label} {...item} />
            ))}
          </div>
        </div>
      </article>

      {/* Right: Profile Card */}
      <aside className="relative overflow-hidden rounded-[2.25rem] border border-white/10 bg-white/[0.04] p-6 shadow-[0_30px_100px_rgba(0,0,0,0.28)] sm:p-8">
        <div className="absolute right-0 top-0 h-36 w-36 rounded-full bg-amber-400/15 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-36 w-36 rounded-full bg-cyan-300/12 blur-3xl" />

        <div className="relative flex h-full flex-col gap-5">
          {/* Photo + Contact Info */}
          <div className="rounded-[1.75rem] border border-white/10 bg-[#15151d] p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-semibold uppercase tracking-[0.34em] text-amber-200/80">
                Profile
              </p>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-white/58">
                Ready to hire
              </span>
            </div>

            <div className="mt-4 grid gap-4 lg:grid-cols-[1fr_auto]">
              <div className="group relative overflow-hidden rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-[#222138] via-[#12131b] to-[#0f1016]">
                {!imageMissing ? (
                  <>
                    <img
                      src={portraitSrc}
                      alt="Portrait of Yug Chavda"
                      className="aspect-[4/5] h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      onError={() => setImageMissing(true)}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  </>
                ) : (
                  <div className="flex aspect-[4/5] h-full w-full items-end bg-[radial-gradient(circle_at_top,_rgba(255,159,67,0.18),_transparent_34%),linear-gradient(180deg,_rgba(255,255,255,0.06),_rgba(255,255,255,0.01))] p-6">
                    <div>
                      <p className="text-4xl font-black tracking-[-0.06em] text-white">Yug</p>
                      <p className="mt-2 max-w-xs text-sm leading-6 text-white/66">
                        Put your portrait at <span className="font-semibold text-white">public/profile-photo.jpeg</span> to show it here.
                      </p>
                    </div>
                  </div>
                )}

                <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/10 bg-black/60 px-4 py-3 backdrop-blur-xl transition-all duration-300 group-hover:bg-black/80 group-hover:border-amber-400/30">
                  <p className="text-sm font-semibold text-white">Yug Chavda</p>
                  <p className="mt-0.5 text-xs uppercase tracking-[0.26em] text-white/55">
                    Full-Stack Developer
                  </p>
                </div>
              </div>

              <div className="grid gap-3 lg:w-32">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-white/45">Email</p>
                  <p className="mt-2 break-all text-sm text-white/85">chavdayug5@gmail.com</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-white/45">Phone</p>
                  <p className="mt-2 text-sm text-white/85">+91 97148 70145</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <p className="text-[11px] uppercase tracking-[0.28em] text-white/45">Type</p>
                  <p className="mt-2 text-sm text-white/85">MERN / AI / Real-time</p>
                </div>
                <SocialIcons className="justify-center" />
              </div>
            </div>
          </div>

          {/* Core Stack */}
          <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
            <p className="text-xs font-semibold uppercase tracking-[0.34em] text-amber-200/80">
              Core Stack
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {stack.map(item => (
                <Pill key={item}>{item}</Pill>
              ))}
            </div>
          </div>
        </div>
      </aside>
    </section>
  )
}
