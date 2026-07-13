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
          className="rounded-full border border-white/10 bg-white/5 p-2.5 text-white/65 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/10 hover:text-white"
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
