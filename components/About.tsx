import { Bot } from 'lucide-react'
import { about } from '@/data/portfolio'
import { SectionHeading } from './SectionHeading'

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section-container defer-render">
      <div className="mx-auto max-w-4xl">
        <SectionHeading id="about-heading">{about.heading}</SectionHeading>

        <div className="grid items-start gap-10 md:grid-cols-2 md:gap-12">
          <div className="space-y-6">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-base text-muted-foreground md:text-lg">
                {paragraph}
              </p>
            ))}
          </div>

          <dl className="grid grid-cols-2 gap-4">
            {about.stats.map((stat) => (
              <div key={stat.label} className="card-base flex flex-col-reverse justify-end">
                <dt className="text-sm text-muted-foreground">{stat.label}</dt>
                <dd className="gradient-text mb-2 text-3xl font-bold">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="card-base mt-10 border-l-4 border-l-accent">
          <h3 className="mb-3 flex items-center gap-3 text-xl font-semibold">
            <Bot aria-hidden="true" className="h-6 w-6 shrink-0 text-accent" />
            {about.ai.heading}
          </h3>
          <p className="text-muted-foreground">{about.ai.body}</p>
        </div>
      </div>
    </section>
  )
}
