'use client'

import { Moon, Sun } from 'lucide-react'

export function ThemeToggle() {
  const toggleTheme = () => {
    const isDark = document.documentElement.classList.toggle('dark')
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light')
    } catch {
      // Storage can be blocked; the theme still applies to this visit.
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="rounded-lg p-3 transition-colors hover:bg-muted"
      aria-label="Toggle light and dark theme"
    >
      <Sun aria-hidden="true" className="hidden h-5 w-5 dark:block" />
      <Moon aria-hidden="true" className="block h-5 w-5 dark:hidden" />
    </button>
  )
}
