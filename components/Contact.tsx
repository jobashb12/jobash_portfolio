'use client'

import { motion } from 'framer-motion'
import { portfolioData } from '@/lib/data'
import { Mail, MessageCircle, ArrowRight, Phone } from 'lucide-react'
import { SocialIcon } from './SocialIcon'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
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

export function Contact() {
  return (
    <section id="contact" className="section-container scroll-mt-20">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
        className="max-w-4xl mx-auto"
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">{portfolioData.contact.title}</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {portfolioData.contact.description}
          </p>
          <div className="h-1 w-20 bg-accent rounded-full mx-auto mt-4" />
        </motion.div>

        {/* Contact Methods Grid */}
        <motion.div
          variants={containerVariants}
          className="grid md:grid-cols-3 gap-6 mb-12"
        >
          {portfolioData.contact.methods.map((method, idx) => {
            let Icon = null
            if (method.icon === 'Mail') Icon = Mail
            else if (method.icon === 'Phone') Icon = Phone
            else if (method.icon === 'Whatsapp') Icon = MessageCircle
            
            return (
              <motion.a
                key={idx}
                variants={itemVariants}
                href={method.href}
                onClick={(e) => {
                  if (!method.href.startsWith('http')) {
                    e.preventDefault()
                    if (method.href.startsWith('tel:')) {
                      window.location.href = method.href
                    } else if (method.href.startsWith('mailto:')) {
                      window.location.href = method.href
                    }
                  }
                }}
                target={method.href.startsWith('http') ? '_blank' : undefined}
                rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                whileHover={{ translateY: -4 }}
                className="card-base group text-center cursor-pointer transition-transform"
              >
                <div className="flex justify-center mb-4">
                  {Icon && (
                    <div className="p-3 rounded-lg bg-accent/10 group-hover:bg-accent/20 transition-colors">
                      <Icon className="w-6 h-6 text-accent" />
                    </div>
                  )}
                </div>
                <h3 className="font-semibold mb-2">{method.label}</h3>
                <p className="text-sm text-muted-foreground mb-4">{method.value}</p>
                <div className="flex items-center justify-center gap-2 text-accent text-sm font-medium group-hover:gap-3 transition-all">
                  Open <ArrowRight className="w-4 h-4" />
                </div>
              </motion.a>
            )
          })}
        </motion.div>

        {/* Email Form */}
        <motion.div
          variants={itemVariants}
          className="card-base max-w-2xl mx-auto"
        >
          <h3 className="text-2xl font-semibold mb-6">Send me a Message</h3>
          <form className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Subject</label>
              <input
                type="text"
                placeholder="Project discussion"
                className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Message</label>
              <textarea
                placeholder="Your message here..."
                rows={5}
                className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full button-base bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
            >
              Send Message
            </button>
          </form>
        </motion.div>

        {/* Social Links */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center gap-4 mt-12 flex-wrap"
        >
          <p className="w-full text-center text-sm text-muted-foreground mb-4">Connect with me on social platforms</p>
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
    </section>
  )
}
