'use client'

import { Mail, Phone } from 'lucide-react'
import { useState } from 'react'
import { motion } from 'framer-motion'

interface SocialIconProps {
  name: string
  icon: string
  url: string
  label: string
  showTooltip?: boolean
}

export function SocialIcon({ name, icon, url, label, showTooltip = true }: SocialIconProps) {
  const [showTip, setShowTip] = useState(false)

  const handleClick = (e: React.MouseEvent) => {
    if (url.startsWith('tel:')) {
      // Handle tel: links normally
      return
    }
    if (url.startsWith('mailto:')) {
      // Handle mailto: links normally
      return
    }
    // For other links, open in new tab
    e.preventDefault()
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const IconComponent = icon === 'Mail' ? Mail : icon === 'Phone' ? Phone : null

  return (
    <motion.div
      className="relative group"
      onMouseEnter={() => setShowTip(true)}
      onMouseLeave={() => setShowTip(false)}
    >
      <a
        href={url}
        onClick={handleClick}
        target={url.startsWith('http') ? '_blank' : undefined}
        rel={url.startsWith('http') ? 'noopener noreferrer' : undefined}
        className="p-3 rounded-lg hover:bg-muted transition-all duration-200 flex items-center justify-center group/icon hover:scale-110"
        aria-label={label}
      >
        {IconComponent ? (
          <IconComponent className="w-6 h-6 text-foreground group-hover/icon:text-accent transition-colors" />
        ) : (
          // Render SVG icons for GitHub, LinkedIn, WhatsApp
          <>
            {icon === 'Github' && (
              <svg className="w-6 h-6 text-foreground group-hover/icon:text-accent transition-colors" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 1.23c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            )}
            {icon === 'Linkedin' && (
              <svg className="w-6 h-6 text-foreground group-hover/icon:text-accent transition-colors" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z" />
              </svg>
            )}
            {icon === 'Whatsapp' && (
              <svg className="w-6 h-6 text-foreground group-hover/icon:text-accent transition-colors" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.6 6.32c-1.63-1.6-3.8-2.48-6.11-2.48-4.76 0-8.64 3.87-8.64 8.63 0 1.52.39 3.01 1.13 4.33L2.05 22l4.63-1.22c1.26.69 2.68 1.05 4.14 1.05h.01c4.76 0 8.64-3.87 8.64-8.64 0-2.31-.94-4.48-2.63-6.11zM10.81 19.92h-.01c-1.29 0-2.56-.35-3.66-1.01l-.26-.16-2.69.71.72-2.66-.17-.27c-.73-1.13-1.12-2.43-1.12-3.77 0-3.96 3.23-7.19 7.19-7.19 1.92 0 3.72.75 5.08 2.11 1.36 1.36 2.11 3.16 2.11 5.08 0 3.96-3.23 7.19-7.19 7.19zm3.85-5.38c-.21-.1-1.23-.61-1.42-.68-.19-.07-.33-.1-.47.1-.14.21-.54.68-.66.82-.12.14-.24.15-.45.05-.21-.1-.89-.33-1.69-.04-1.62 1.07-2.48 2.14-2.68 2.35-.2.21-.02.32.15.42.16.1.35.26.52.39.17.13.23.22.35.36.12.14.06.26-.03.36-.09.1-.47.61-.64.83-.17.22-.35.24-.47.24-.12 0-.26 0-.4 0-.14 0-.37-.05-.56-.27-.19-.22-.73-.71-.73-1.73 0-1.02.75-2.04.85-2.18.1-.14.69-1.07 1.68-1.5.99-.43 1.79-.39 1.99-.24.2.15.33.35.45.56z" />
              </svg>
            )}
          </>
        )}
      </a>

      {/* Tooltip */}
      {showTooltip && showTip && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 5 }}
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1 bg-foreground text-background text-sm font-medium rounded whitespace-nowrap z-50"
        >
          {label}
        </motion.div>
      )}
    </motion.div>
  )
}
