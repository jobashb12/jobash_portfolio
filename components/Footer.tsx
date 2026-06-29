'use client'

import { motion } from 'framer-motion'
import { portfolioData } from '@/lib/data'
import { Heart, Mail } from 'lucide-react'
import { SocialIcon } from './SocialIcon'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-card border-t border-border">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="section-container"
      >
        <div className="max-w-6xl mx-auto">
          {/* Footer Content */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-8 pb-8 border-b border-border text-center sm:text-left">
            {/* Brand Section */}
            <div className="min-w-0">
              <h3 className="text-xl font-bold gradient-text mb-2">
                {portfolioData.personal.name.split(' ')[0]}
              </h3>
              <p className="text-muted-foreground text-balance">
                {portfolioData.personal.title}
              </p>
            </div>

            {/* Quick Links */}
            <div className="min-w-0">
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {portfolioData.navigation.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-muted-foreground hover:text-accent transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="min-w-0 sm:col-span-2 md:col-span-1">
              <h4 className="font-semibold mb-4">Get in Touch</h4>
              <div className="space-y-2">
                <a
                  href={`mailto:${portfolioData.personal.email}`}
                  className="text-muted-foreground hover:text-accent transition-colors flex items-center justify-center sm:justify-start gap-2"
                >
                  <Mail className="w-4 h-4 shrink-0" />
                  <span className="break-all">{portfolioData.personal.email}</span>
                </a>
                <a
                  href={`https://wa.me/${portfolioData.personal.whatsapp.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-accent transition-colors block break-all"
                >
                  {portfolioData.personal.whatsapp}
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <p className="text-muted-foreground text-xs sm:text-sm flex flex-wrap items-center justify-center md:justify-start gap-x-1 gap-y-1 text-center md:text-left">
              <span>&copy; {currentYear} {portfolioData.personal.name}.</span>
              <span className="inline-flex items-center gap-1 whitespace-nowrap">
                Made with <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-red-500 shrink-0" /> using Next.js & Tailwind CSS.
              </span>
            </p>

            {/* Social Links */}
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
              {portfolioData.social.map((social) => (
                <SocialIcon
                  key={social.name}
                  name={social.name}
                  icon={social.icon}
                  url={social.url}
                  label={social.label}
                  showTooltip={false}
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </footer>
  )
}
