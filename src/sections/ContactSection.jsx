import SocialIcons from '../components/SocialIcons.jsx'

export default function ContactSection() {
  return (
    <section id="contact" className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] scroll-mt-24">

      {/* Left — Contact form */}
      <article className="rounded-3xl border border-slate-200/60 bg-white/70 p-6 shadow-sm backdrop-blur-xl transition-colors duration-500 dark:border-white/10 dark:bg-white/[0.035] sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
          Get in Touch
        </p>
        <h2 className="mt-2 text-2xl font-bold text-slate-800 dark:text-white">
          Send a Message
        </h2>

        <form className="mt-8 space-y-6" onSubmit={e => e.preventDefault()}>
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-400">
              Name
            </label>
            <input
              type="text"
              placeholder="Your name"
              className="w-full border-b-2 border-slate-200 bg-transparent py-3 text-base text-slate-800 placeholder-slate-300 outline-none transition-colors duration-200 focus:border-indigo-500 dark:border-white/15 dark:text-white dark:placeholder-slate-600 dark:focus:border-indigo-400"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-400">
              Email
            </label>
            <input
              type="email"
              placeholder="your@email.com"
              className="w-full border-b-2 border-slate-200 bg-transparent py-3 text-base text-slate-800 placeholder-slate-300 outline-none transition-colors duration-200 focus:border-indigo-500 dark:border-white/15 dark:text-white dark:placeholder-slate-600 dark:focus:border-indigo-400"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-400">
              Message
            </label>
            <textarea
              rows={4}
              placeholder="What would you like to discuss?"
              className="w-full resize-none border-b-2 border-slate-200 bg-transparent py-3 text-base text-slate-800 placeholder-slate-300 outline-none transition-colors duration-200 focus:border-indigo-500 dark:border-white/15 dark:text-white dark:placeholder-slate-600 dark:focus:border-indigo-400"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-full bg-indigo-600 px-6 py-3.5 text-base font-semibold text-white shadow-sm transition-all duration-200 hover:bg-indigo-500 hover:scale-[1.02] dark:bg-indigo-500 dark:hover:bg-indigo-400"
          >
            Send Message
          </button>
        </form>
      </article>

      {/* Right — Contact info */}
      <div className="flex flex-col gap-4">
        {/* Contact information */}
        <article className="rounded-3xl border border-slate-200/60 bg-white/70 p-6 shadow-sm backdrop-blur-xl transition-colors duration-500 dark:border-white/10 dark:bg-white/[0.035]">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white">
            Contact Information
          </h3>

          <div className="mt-5 space-y-5">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-950/30 dark:text-indigo-400">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">Email</p>
                <p className="text-sm font-semibold text-slate-800 dark:text-white">chavdayug5@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-950/30 dark:text-indigo-400">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">Phone</p>
                <p className="text-sm font-semibold text-slate-800 dark:text-white">+91 97148 70145</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 dark:bg-indigo-950/30 dark:text-indigo-400">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">Location</p>
                <p className="text-sm font-semibold text-slate-800 dark:text-white">Ahmedabad, India</p>
              </div>
            </div>
          </div>
        </article>

        {/* Social links */}
        <article className="rounded-3xl border border-slate-200/60 bg-white/70 p-6 shadow-sm backdrop-blur-xl transition-colors duration-500 dark:border-white/10 dark:bg-white/[0.035]">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white">
            Connect
          </h3>
          <div className="mt-4">
            <SocialIcons />
          </div>
        </article>
      </div>

    </section>
  )
}
