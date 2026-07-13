import SocialIcons from '../components/SocialIcons.jsx'

export default function ContactSection() {
  return (
    <section id="contact" className="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr] scroll-mt-[40vh]">
      {/* Education */}
      <article className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.34em] text-amber-200/80">
          Education & Languages
        </p>
        <div className="mt-5 space-y-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-sm font-semibold text-white">Silver Oak University</p>
            <p className="mt-1 text-sm leading-6 text-white/62">
              B.Tech in Computer Science & Engineering · 2023 – 2027
            </p>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-sm font-semibold text-white">Languages</p>
            <p className="mt-1 text-sm leading-6 text-white/62">
              English · Hindi · Gujarati
            </p>
          </div>
        </div>
      </article>

      {/* Contact */}
      <article className="rounded-[2rem] border border-white/10 bg-gradient-to-tl from-white/[0.04] to-white/[0.01] p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.34em] text-amber-200/80">
          Availability / Contact
        </p>
        <div className="mt-5 flex flex-col gap-4">
          <p className="max-w-2xl text-base leading-7 text-white/68">
            Open to immediate opportunities in full-stack development, product engineering,
            AI-powered tools, and backend-heavy web applications.
          </p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="mailto:chavdayug5@gmail.com"
              className="rounded-full bg-amber-400 px-5 py-3 text-center font-semibold text-slate-950 transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber-300 hover:shadow-lg hover:shadow-amber-400/20"
            >
              chavdayug5@gmail.com
            </a>
            <a
              href="tel:+919714870145"
              className="rounded-full border border-white/10 bg-white/5 px-5 py-3 text-center font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/10"
            >
              +91 97148 70145
            </a>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <span className="text-xs uppercase tracking-[0.28em] text-white/45">Social</span>
            <div className="h-px flex-1 bg-white/10" />
            <SocialIcons />
          </div>
        </div>
      </article>
    </section>
  )
}
