import { socialLinks } from '../data/portfolio.js'

export default function Footer() {
  return (
    <footer className="mt-6 flex flex-col gap-3 border-t border-white/10 px-1 pt-6 text-sm text-white/52 sm:flex-row sm:items-center sm:justify-between">
      <p>Yug Chavda · Full-Stack Developer · Ahmedabad, India</p>
      <div className="flex items-center gap-4">
        {socialLinks.map(link => (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-white"
          >
            {link.name}
          </a>
        ))}
        <span className="text-white/40">·</span>
        <span>Built with React &amp; Tailwind</span>
      </div>
    </footer>
  )
}
