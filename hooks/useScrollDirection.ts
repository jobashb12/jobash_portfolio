'use client'

import { useEffect, useState } from 'react'
import { throttle } from '@/lib/utils'

export function useScrollDirection() {
  const [scrollDirection, setScrollDirection] = useState('up')
  const [scrollPosition, setScrollPosition] = useState(0)

  const handleScroll = throttle(() => {
    const currentScrollPosition = window.scrollY
    const direction = currentScrollPosition > scrollPosition ? 'down' : 'up'
    setScrollDirection(direction)
    setScrollPosition(currentScrollPosition)
  }, 100)

  useEffect(() => {
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [scrollPosition, handleScroll])

  return { scrollDirection, scrollPosition }
}
