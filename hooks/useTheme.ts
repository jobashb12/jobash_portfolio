'use client'

import { useEffect, useState } from 'react'

export function useTheme() {
  const [isDark, setIsDark] = useState(true)
  const [isMounted, setIsMounted] = useState(false)

  // Initialize from the theme already applied to <html> by the pre-paint
  // script in layout.tsx, so the toggle is always in sync after refresh.
  useEffect(() => {
    setIsMounted(true)
    setIsDark(document.documentElement.classList.contains('dark'))
  }, [])

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev
      const html = document.documentElement
      html.classList.toggle('dark', next)
      localStorage.setItem('theme', next ? 'dark' : 'light')
      return next
    })
  }

  return { isDark, toggleTheme, isMounted }
}
