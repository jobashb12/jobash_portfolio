import { ExternalLink, FileText, Gavel, Mic, RefreshCw, ScrollText } from 'lucide-react'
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

/** Main screenshot with thumbnails, or a generated card (icon, name, gradient) without one. */
function ProjectHeader({ project }: { project: Project }) {
  const Icon = icons[project.icon]
  const title = <h3 className="text-xl font-semibold">{project.title}</h3>
  const [main, ...others] = project.images ?? []

  if (!main) {
    return (
      <div className="flex aspect-[16/10] flex-col items-center justify-center gap-4 bg-gradient-to-br from-slate-900 via-blue-900 to-blue-700 p-4 text-center text-white sm:p-6">
        <span className="rounded-2xl border border-white/20 bg-white/10 p-4">
          <Icon aria-hidden="true" className="h-10 w-10" />
        </span>
        <div className="max-w-sm">{title}</div>
      </div>
    )
  }

  const wide = Boolean(project.caseStudy)

  return (
    <>
      <div
        className={cn(
          'relative aspect-[16/10] border-b border-border bg-muted',
          wide && 'md:aspect-[2/1]',
        )}
      >
        <Image
          src={main.src}
          alt={main.alt}
          fill
          sizes={
            wide
              ? '(min-width: 1088px) 1024px, 100vw'
              : '(min-width: 1088px) 496px, (min-width: 768px) 50vw, 100vw'
          }
          className="object-cover object-top"
        />
      </div>

      {others.length > 0 && (
        <ul className="grid grid-cols-3 gap-2 px-4 pt-3 sm:px-6">
          {others.map((image) => (
            <li key={image.src}>
              <a
                href={image.src}
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden rounded-md border border-border hover:border-accent"
              >
                <Image
                  src={image.src}
                  alt={`${image.alt} (opens full size)`}
                  width={image.width}
                  height={image.height}
                  sizes="160px"
                  className="h-auto w-full"
                />
              </a>
            </li>
          ))}
        </ul>
      )}

      <div className="px-4 pt-4 sm:px-6">{title}</div>
    </>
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
        <div className="flex flex-wrap items-center gap-2">
          {project.isLive && (
            <span className="inline-flex items-center gap-2 rounded-full border border-green-700 px-3 py-1 text-xs font-semibold text-green-800 dark:border-green-400 dark:text-green-300">
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-current" />
              {projects.liveLabel}
            </span>
          )}
          <p className="text-sm font-medium text-muted-foreground">
            {project.kind}
            {caseStudy && ' · Case study'}
          </p>
        </div>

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
            aria-label={`${project.link.label}: ${project.title} (opens in a new tab)`}
            className="button-base self-start border border-accent text-sm text-accent hover:bg-accent/10"
          >
            {project.link.label}
            <ExternalLink aria-hidden="true" className="h-4 w-4" />
          </a>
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
