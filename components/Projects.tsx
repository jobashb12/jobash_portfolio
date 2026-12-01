import { ExternalLink, FileText, Gavel, Lock, Mic, RefreshCw, ScrollText } from 'lucide-react'
import Image from 'next/image'
import { projects, type Project, type ProjectIcon } from '@/data/portfolio'
import { cn } from '@/lib/utils'
import { SectionHeading } from './SectionHeading'

const icons: Record<ProjectIcon, typeof Mic> = {
  audit: ScrollText,
  voice: Mic,
  auction: Gavel,
  tax: FileText,
  sync: RefreshCw,
}

/** Generated header (icon, name, gradient), or a screenshot when one is provided. */
function ProjectHeader({ project }: { project: Project }) {
  const Icon = icons[project.icon]
  const title = <h3 className="text-xl font-semibold">{project.title}</h3>

  if (project.image) {
    return (
      <>
        <div className="relative aspect-video">
          <Image
            src={project.image}
            alt={`Screenshot of ${project.title}`}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="px-4 pt-4 sm:px-6">{title}</div>
      </>
    )
  }

  return (
    <div className="flex min-h-40 flex-col justify-between gap-4 bg-gradient-to-br from-slate-900 via-blue-900 to-blue-700 p-4 text-white sm:p-6">
      <Icon aria-hidden="true" className="h-9 w-9" />
      {title}
    </div>
  )
}

function ProjectCard({ project }: { project: Project }) {
  const { caseStudy } = project

  return (
    <article
      className={cn(
        'card-base flex flex-col overflow-hidden p-0',
        caseStudy && 'md:col-span-2',
      )}
    >
      <ProjectHeader project={project} />

      <div className="flex flex-1 flex-col gap-4 p-4 sm:p-6">
        <p className="text-sm font-medium text-muted-foreground">
          {project.kind}
          {caseStudy && ' · Case study'}
        </p>

        {project.description && <p className="text-muted-foreground">{project.description}</p>}

        {caseStudy && (
          <div className="grid gap-6 md:grid-cols-2">
            {caseStudy.map((part) => (
              <div key={part.heading}>
                <h4 className="mb-2 font-semibold text-accent">{part.heading}</h4>
                <div className="space-y-2 text-sm text-muted-foreground">
                  {part.points.map((point) => (
                    <p key={point}>{point}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        <ul aria-label="Tech stack" className="mt-auto flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li key={tag} className="tag text-xs">
              {tag}
            </li>
          ))}
        </ul>

        {project.link && (
          <a
            href={project.link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="button-base self-start border border-accent text-sm text-accent hover:bg-accent/10"
          >
            {project.link.label}
            <ExternalLink aria-hidden="true" className="h-4 w-4" />
          </a>
        )}
        {project.isPrivate && (
          <p className="inline-flex items-center gap-2 self-start rounded-md border border-border px-3 py-1 text-xs font-medium text-muted-foreground">
            <Lock aria-hidden="true" className="h-3 w-3" />
            {projects.privateLabel}
          </p>
        )}
      </div>
    </article>
  )
}

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="section-container defer-render">
      <SectionHeading id="projects-heading">{projects.heading}</SectionHeading>

      <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2 md:gap-8">
        {projects.items.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  )
}
