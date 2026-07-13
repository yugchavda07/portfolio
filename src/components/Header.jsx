import BrandMark from './BrandMark.jsx'
import { navigation } from '../data/portfolio.js'
import { useEffect, useState } from 'react'

const cleanNavLabels = {
  'HOME': 'Home',
  'aBout': 'About',
  'eXPerience': 'Experience',
  'SKILLS': 'Skills',
  'PROJECTS': 'Projects',
  'cONTACT': 'Contact',
}

export default function Header({ theme, toggleTheme }) {
  const [activeHash, setActiveHash] = useState('#home')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleHashChange = () => {
      setActiveHash(window.location.hash || '#home')
    }
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('hashchange', handleHashChange)
    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('hashchange', handleHashChange)
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <header className={`sticky top-3 z-40 w-full rounded-2xl border px-6 py-3.5 transition-all duration-300 ${
      scrolled
        ? 'border-slate-200/70 bg-white/85 shadow-md backdrop-blur-xl dark:border-white/10 dark:bg-[#0b0b0f]/90'
        : 'border-slate-200/40 bg-white/60 shadow-sm backdrop-blur-md dark:border-white/8 dark:bg-[#0b0b0f]/60'
    }`}>
      <div className="flex items-center justify-between gap-4">
        {/* Brand */}
        <a href="#home" className="flex items-center gap-3 group flex-shrink-0" onClick={() => setActiveHash('#home')}>
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400 text-sm font-black text-white shadow-sm group-hover:scale-105 transition-transform duration-300">
            YC
          </div>
          <span className="text-sm font-black uppercase tracking-widest text-slate-800 dark:text-white hidden sm:block">
            Yug Chavda
          </span>
        </a>

        {/* Navigation */}
        <nav aria-label="Primary" className="flex items-center gap-1">
          {navigation.map(item => {
            const isActive = activeHash === item.href
            const label = cleanNavLabels[item.label] || item.label
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setActiveHash(item.href)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-indigo-600 text-white dark:bg-indigo-500'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/8 dark:hover:text-white'
                }`}
              >
                {label}
              </a>
            )
          })}
        </nav>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition-all duration-200 hover:scale-105 hover:border-slate-300 hover:text-slate-900 dark:border-white/10 dark:bg-white/5 dark:text-slate-400 dark:hover:text-white"
          aria-label="Toggle theme"
        >
          {theme === 'light' ? (
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464-5.536a1 1 0 011.414 0L16 5.586a1 1 0 11-1.414 1.414l-1.118-1.117a1 1 0 010-1.414zm-8.816 8.816A1 1 0 016.18 12l1.118 1.118a1 1 0 11-1.414 1.414l-1.117-1.118a1 1 0 010-1.414zm11.732 0a1 1 0 010 1.414l-1.117 1.117a1 1 0 11-1.414-1.414l1.117-1.117a1 1 0 011.414 0zm-8.816-8.816a1 1 0 010-1.414l1.118-1.117a1 1 0 111.414 1.414l-1.118 1.118a1 1 0 01-1.414 0zM17 10a1 1 0 100-2h-1a1 1 0 100 2h1zM3 10a1 1 0 100-2H2a1 1 0 100 2h1z" clipRule="evenodd" />
            </svg>
          ) : (
            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
            </svg>
          )}
        </button>
      </div>
    </header>
  )
}
