import { useState, useEffect } from 'react'
import { typingStrings } from '../data/portfolio.js'

export default function TypingEffect() {
  const [index, setIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = typingStrings[index]
    let timeout

    if (!deleting && charIndex < current.length) {
      timeout = setTimeout(() => setCharIndex(i => i + 1), 80)
    } else if (!deleting && charIndex === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1500)
    } else if (deleting && charIndex > 0) {
      timeout = setTimeout(() => setCharIndex(i => i - 1), 40)
    } else if (deleting && charIndex === 0) {
      setDeleting(false)
      setIndex(i => (i + 1) % typingStrings.length)
    }

    return () => clearTimeout(timeout)
  }, [charIndex, deleting, index])

  return (
    <span className="font-mono text-amber-600 dark:text-amber-300">
      {typingStrings[index].substring(0, charIndex)}
      <span className="ml-0.5 inline-block h-[1.1em] w-[2px] align-middle bg-amber-500 dark:bg-amber-400 animate-pulse" />
    </span>
  )
}
