import { socialLinks } from '../data/portfolio.js'

export default function SocialIcons({ className = '' }) {
  return (
    <div className={`flex gap-2 ${className}`}>
      {socialLinks.map(link => (
        <a
          key={link.name}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-slate-200 bg-white p-2.5 text-slate-500 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-350 hover:bg-slate-50 hover:text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-slate-400 dark:shadow-none dark:hover:border-white/20 dark:hover:bg-white/10 dark:hover:text-white"
          aria-label={link.name}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
            <path d={link.path} />
          </svg>
        </a>
      ))}
    </div>
  )
}
