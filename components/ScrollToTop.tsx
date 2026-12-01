'use client'

import { ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => setIsVisible(window.scrollY > 300)

    window.addEventListener('scroll', toggleVisibility, { passive: true })
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  if (!isVisible) return null

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0 })}
      className="soft-shadow fixed bottom-4 right-4 z-40 rounded-lg bg-accent p-3 text-accent-foreground transition-colors hover:bg-accent/90 md:bottom-8 md:right-8"
      aria-label="Scroll to top"
    >
      <ArrowUp aria-hidden="true" className="h-5 w-5" />
    </button>
  )
}
