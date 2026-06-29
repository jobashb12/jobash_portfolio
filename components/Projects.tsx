'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { portfolioData } from '@/lib/data'
import { ExternalLink } from 'lucide-react'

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

export function Projects() {
  const [selectedFilter, setSelectedFilter] = useState('all')

  const filteredProjects = selectedFilter === 'featured'
    ? portfolioData.projects.filter(p => p.featured)
    : portfolioData.projects

  return (
    <section id="projects" className="section-container scroll-mt-20">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {/* Section Header */}
        <motion.div variants={itemVariants} className="max-w-4xl mx-auto mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Featured Projects</span>
          </h2>
          <div className="h-1 w-20 bg-accent rounded-full" />
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex gap-4 mb-12 justify-center"
        >
          {['all', 'featured'].map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-4 py-2 rounded-lg capitalize font-medium transition-all ${
                selectedFilter === filter
                  ? 'bg-accent text-accent-foreground'
                  : 'border border-border hover:bg-muted'
              }`}
            >
              {filter}
            </button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto"
        >
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              whileHover={{ translateY: -8 }}
              className="card-base group overflow-hidden"
            >
              {/* Project Image Placeholder */}
              <div className="w-full h-48 bg-muted rounded-lg mb-4 flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <p className="text-sm">Project Preview</p>
                  <p className="text-xs">{project.title}</p>
                </div>
              </div>

              {/* Project Info */}
              <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
              <p className="text-muted-foreground mb-4 line-clamp-2">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.slice(0, 3).map((tech, idx) => (
                  <span
                    key={idx}
                    className="inline-block px-2 py-1 bg-accent/10 text-accent rounded text-xs font-medium"
                  >
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 3 && (
                  <span className="inline-block px-2 py-1 text-accent text-xs font-medium">
                    +{project.technologies.length - 3}
                  </span>
                )}
              </div>


            </motion.div>
          ))}
        </motion.div>

        {/* View All Link */}
        <motion.div
          variants={itemVariants}
          className="text-center mt-12"
        >
          <a
            href="#"
            className="inline-block px-6 py-3 rounded-lg border border-accent text-accent hover:bg-accent/10 font-medium transition-colors"
          >
            View All Projects →
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
