'use client'

import { motion } from 'framer-motion'
import { portfolioData } from '@/lib/data'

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
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5 },
  },
}

export function Experience() {
  return (
    <section id="experience" className="section-container scroll-mt-20">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="max-w-4xl mx-auto mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Experience</span>
          </h2>
          <div className="h-1 w-20 bg-accent rounded-full" />
        </motion.div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          {portfolioData.experience.map((exp, idx) => (
            <motion.div
              key={exp.id}
              variants={itemVariants}
              whileHover={{ translateX: 8 }}
              className="relative mb-8 last:mb-0"
            >
              {/* Timeline dot */}
              <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 -translate-y-1/2 top-8">
                <div className="w-4 h-4 bg-accent rounded-full ring-4 ring-background" />
              </div>

              {/* Content */}
              <div className={`md:w-1/2 ${idx % 2 === 0 ? 'md:ml-auto md:pl-8' : 'ml-8 md:ml-0 md:pr-8'}`}>
                <div className="card-base">
                  {/* Header */}
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-xl font-semibold">{exp.position}</h3>
                      <p className="text-accent font-medium">{exp.company}</p>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {exp.startDate} - {exp.endDate}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground mb-4">{exp.description}</p>

                  {/* Achievements */}
                  <ul className="space-y-2 mb-4">
                    {exp.achievements.map((achievement, aIdx) => (
                      <li key={aIdx} className="flex items-start gap-3">
                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent mt-2 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{achievement}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="inline-block px-2 py-1 bg-accent/10 text-accent rounded text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
