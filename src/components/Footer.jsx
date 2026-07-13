import { socialLinks } from '../data/portfolio.js'

export default function Footer() {
  return (
    <footer className="mt-8 flex flex-col gap-4 border-t border-slate-200/80 px-2 py-8 text-sm font-medium text-slate-500 dark:border-white/10 dark:text-slate-500 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-slate-600 dark:text-slate-400">
        Yug Chavda &nbsp;·&nbsp; Full-Stack Developer &nbsp;·&nbsp; Ahmedabad, India
      </p>
      <div className="flex flex-wrap items-center gap-4">
        {socialLinks.map(link => (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-200 hover:text-slate-900 dark:hover:text-white"
          >
            {link.name}
          </a>
        ))}
        <span className="text-slate-300 dark:text-white/20">·</span>
        <span>Built with React &amp; Tailwind</span>
      </div>
    </footer>
  )
}
