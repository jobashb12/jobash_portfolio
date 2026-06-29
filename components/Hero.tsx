'use client'

import { motion } from 'framer-motion'
import { portfolioData } from '@/lib/data'
import { Mail, MessageCircle, Download, Phone } from 'lucide-react'
import { SocialIcon } from './SocialIcon'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 },
  },
}

export function Hero() {
  const handleDownloadResume = () => {
    const link = document.createElement('a')
    link.href = portfolioData.personal.resumeUrl
    link.download = `${portfolioData.personal.name.replace(/\s+/g, '_')}_Resume.pdf`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-gradient-to-b from-background via-background to-card/20 pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-72 h-72 bg-accent/10 rounded-full blur-3xl opacity-20" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl opacity-20" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-4xl mx-auto px-4 text-center"
      >
        {/* Greeting */}
        <motion.p
          variants={itemVariants}
          className="text-accent font-semibold text-lg md:text-xl mb-4"
        >
          Welcome to my portfolio
        </motion.p>

        {/* Main Title */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
        >
          <span className="block mb-2">Hi, I'm</span>
          <span className="gradient-text">{portfolioData.personal.name}</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed"
        >
          {portfolioData.personal.title}
        </motion.p>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="text-base md:text-lg text-muted-foreground mb-12 max-w-2xl mx-auto"
        >
          {portfolioData.personal.subtitle}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
        >
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="button-base bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
          >
            <Mail className="w-5 h-5 mr-2" />
            Get in Touch
          </a>

          <button
            onClick={handleDownloadResume}
            className="button-base border-2 border-accent text-accent hover:bg-accent/10 font-semibold"
          >
            <Download className="w-5 h-5 mr-2" />
            Download Resume
          </button>

          <a
            href={`https://wa.me/${portfolioData.personal.whatsapp.replace(/[^0-9]/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="button-base border border-border hover:bg-muted font-semibold"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            WhatsApp
          </a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center gap-4 flex-wrap"
        >
          {portfolioData.social.map((social) => (
            <SocialIcon
              key={social.name}
              name={social.name}
              icon={social.icon}
              url={social.url}
              label={social.label}
              showTooltip={true}
            />
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <svg
          className="w-6 h-6 text-muted-foreground"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </motion.div>
    </section>
  )
}
