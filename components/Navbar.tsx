'use client'

import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navigation, profile } from '@/data/portfolio'
import { cn } from '@/lib/utils'
import { ThemeToggle } from './ThemeToggle'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  // Track which section is in view to highlight its link.
  useEffect(() => {
    const sections = navigation
      .map((item) => document.querySelector(item.href))
      .filter((el): el is Element => el !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [isOpen])

  const links = (className: string) =>
    navigation.map((item) => (
      <li key={item.href}>
        <a
          href={item.href}
          onClick={() => setIsOpen(false)}
          aria-current={activeSection === item.href ? 'location' : undefined}
          className={cn(
            'rounded-md px-3 py-2 font-medium transition-colors hover:bg-muted',
            className,
            activeSection === item.href && 'bg-muted text-foreground underline underline-offset-4',
          )}
        >
          {item.label}
        </a>
      </li>
    ))

  return (
    <header className="fixed top-0 z-50 w-full border-b border-border bg-background/95 md:backdrop-blur-lg">
      <nav aria-label="Main" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between md:h-20">
          <a href="#top" className="gradient-text text-xl font-bold md:text-2xl">
            {profile.firstName}
          </a>

          <ul className="hidden items-center gap-1 md:flex">{links('block text-sm')}</ul>

          <div className="flex items-center gap-1">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsOpen((open) => !open)}
              className="rounded-lg p-3 transition-colors hover:bg-muted md:hidden"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen ? (
                <X aria-hidden="true" className="h-5 w-5" />
              ) : (
                <Menu aria-hidden="true" className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        <ul id="mobile-menu" hidden={!isOpen} className="space-y-1 px-2 pb-3 pt-2 md:hidden">
          {links('block w-full')}
        </ul>
      </nav>
    </header>
  )
}
