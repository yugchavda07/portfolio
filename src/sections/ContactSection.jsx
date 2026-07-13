import { useState } from 'react'
import SocialIcons from '../components/SocialIcons.jsx'

const WHATSAPP_NUMBER = '919714870145' // +91 97148 70145

export default function ContactSection() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    const text = [
      `Hi Yug! 👋 I came across your portfolio and would love to connect.`,
      ``,
      `*Name:* ${name || 'Not provided'}`,
      `*Email:* ${email || 'Not provided'}`,
      ``,
      `*Message:*`,
      message || "I'd like to discuss a potential opportunity.",
    ].join('\n')

    const encoded = encodeURIComponent(text)
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, '_blank', 'noopener,noreferrer')
  }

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
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Fill in your details and you'll be redirected to WhatsApp to send the message directly.
        </p>

        <form className="mt-7 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-slate-600 dark:text-slate-400">
              Name
            </label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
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
              value={email}
              onChange={e => setEmail(e.target.value)}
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
              value={message}
              onChange={e => setMessage(e.target.value)}
              placeholder="What would you like to discuss?"
              className="w-full resize-none border-b-2 border-slate-200 bg-transparent py-3 text-base text-slate-800 placeholder-slate-300 outline-none transition-colors duration-200 focus:border-indigo-500 dark:border-white/15 dark:text-white dark:placeholder-slate-600 dark:focus:border-indigo-400"
            />
          </div>

          <button
            type="submit"
            className="group flex w-full items-center justify-center gap-3 rounded-full bg-[#25D366] px-6 py-3.5 text-base font-semibold text-white shadow-md shadow-green-500/20 transition-all duration-200 hover:scale-[1.02] hover:bg-[#20bc59]"
          >
            {/* WhatsApp icon */}
            <svg className="h-5 w-5 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Send via WhatsApp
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
            <a
              href="mailto:chavdayug5@gmail.com"
              className="flex items-center gap-4 group"
            >
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 transition-colors group-hover:bg-indigo-100 dark:bg-indigo-950/30 dark:text-indigo-400 dark:group-hover:bg-indigo-950/50">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">Email</p>
                <p className="text-sm font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors dark:text-white dark:group-hover:text-indigo-400">
                  chavdayug5@gmail.com
                </p>
              </div>
            </a>

            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 group"
            >
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-green-50 text-green-600 transition-colors group-hover:bg-green-100 dark:bg-green-950/30 dark:text-green-400 dark:group-hover:bg-green-950/50">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">WhatsApp</p>
                <p className="text-sm font-semibold text-slate-800 group-hover:text-green-600 transition-colors dark:text-white dark:group-hover:text-green-400">
                  +91 97148 70145
                </p>
              </div>
            </a>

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

        {/* Quick WhatsApp CTA */}
        <article className="rounded-3xl border border-slate-200/60 bg-white/70 p-6 shadow-sm backdrop-blur-xl transition-colors duration-500 dark:border-white/10 dark:bg-white/[0.035]">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white">
            Prefer a Quick Chat?
          </h3>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Skip the form — reach out directly on WhatsApp.
          </p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Yug! 👋 I came across your portfolio and would love to connect.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex items-center justify-center gap-2.5 rounded-full border border-green-200 bg-green-50 px-5 py-3 text-sm font-semibold text-green-700 transition-all duration-200 hover:scale-[1.02] hover:bg-green-100 dark:border-green-500/20 dark:bg-green-500/10 dark:text-green-400 dark:hover:bg-green-500/15"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Message on WhatsApp
          </a>
        </article>

        {/* Social links */}
        <article className="rounded-3xl border border-slate-200/60 bg-white/70 p-6 shadow-sm backdrop-blur-xl transition-colors duration-500 dark:border-white/10 dark:bg-white/[0.035]">
          <h3 className="text-lg font-bold text-slate-800 dark:text-white">
            Connect Online
          </h3>
          <div className="mt-4">
            <SocialIcons />
          </div>
        </article>
      </div>

    </section>
  )
}
