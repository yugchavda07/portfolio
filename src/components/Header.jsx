import BrandMark from './BrandMark.jsx'
import { navigation } from '../data/portfolio.js'

export default function Header() {
  return (
    <header className="sticky top-4 z-20 rounded-[1.75rem] border border-white/10 bg-black/25 px-5 py-4 backdrop-blur-2xl sm:px-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-4">
          <BrandMark />
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-amber-200/80">
              Yug Chavda
            </p>
            <p className="mt-1 text-sm text-white/58">
              Full-stack developer focused on MERN, AI, and real-time systems
            </p>
          </div>
        </div>

        <nav aria-label="Primary" className="flex flex-wrap gap-2">
          {navigation.map(item => (
            <a
              key={item.label}
              href={item.href}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white/82 transition hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
