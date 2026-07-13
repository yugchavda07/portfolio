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
    <span className="text-amber-200 font-mono">
      {typingStrings[index].substring(0, charIndex)}
      <span className="inline-block w-[2px] h-[1em] bg-amber-400 ml-0.5 animate-pulse align-middle" />
    </span>
  )
}
