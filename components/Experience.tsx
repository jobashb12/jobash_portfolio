import { ExternalLink, GraduationCap } from 'lucide-react'
import { education, experience } from '@/data/portfolio'
import { SectionHeading } from './SectionHeading'

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="section-container defer-render"
    >
      <SectionHeading id="experience-heading">{experience.heading}</SectionHeading>

      <div className="mx-auto max-w-4xl">
        <ol className="relative ml-2 space-y-8 border-l-2 border-border">
          {experience.roles.map((item) => (
            <li key={`${item.company}-${item.period}`} className="relative pl-5 md:pl-8">
              <span
                aria-hidden="true"
                className="absolute -left-[9px] top-7 h-4 w-4 rounded-full bg-accent ring-4 ring-background"
              />
              <article className="card-base p-4 sm:p-6">
                <div className="mb-3 flex flex-col gap-2 md:flex-row md:items-start md:justify-between md:gap-4">
                  <div>
                    <h3 className="text-xl font-semibold">{item.role}</h3>
                    <p className="font-medium text-accent">
                      {item.company}{' '}
                      <span className="font-normal text-muted-foreground">· {item.workMode}</span>
                    </p>
                  </div>
                  <p className="shrink-0 text-sm text-muted-foreground">{item.period}</p>
                </div>

                {item.context && <p className="mb-4 font-medium">{item.context}</p>}

                <ul className="mb-4 list-disc space-y-2 pl-5 text-sm text-muted-foreground marker:text-accent">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>

                {item.stack && (
                  <ul aria-label="Tech stack" className="flex flex-wrap gap-2">
                    {item.stack.map((tech) => (
                      <li key={tech} className="tag text-xs">
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}

                {item.link && (
                  <a
                    href={item.link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent underline underline-offset-4"
                  >
                    {item.link.label}
                    <ExternalLink aria-hidden="true" className="h-4 w-4" />
                  </a>
                )}
              </article>
            </li>
          ))}
        </ol>

        <div className="card-base mt-10 flex items-start gap-4 p-4 sm:p-6">
          <GraduationCap aria-hidden="true" className="mt-1 h-6 w-6 shrink-0 text-accent" />
          <div>
            <h3 className="text-xl font-semibold">{education.heading}</h3>
            <p className="font-medium">{education.degree}</p>
            <p className="text-sm text-muted-foreground">
              {education.school} · {education.year}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
