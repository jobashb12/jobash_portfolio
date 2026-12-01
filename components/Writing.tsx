import { ArrowUpRight, BookOpen } from 'lucide-react'
import { writing } from '@/data/portfolio'
import { SectionHeading } from './SectionHeading'

export function Writing() {
  return (
    <section id="writing" aria-labelledby="writing-heading" className="section-container defer-render">
      <SectionHeading id="writing-heading">{writing.heading}</SectionHeading>

      <div className="mx-auto max-w-4xl">
        <p className="mb-8 text-muted-foreground">{writing.intro}</p>
        <ul className="grid gap-6 md:grid-cols-2">
          {writing.posts.map((post) => (
            <li key={post.title}>
              <article className="card-base relative flex h-full flex-col gap-3 focus-within:border-accent hover:border-accent">
                <BookOpen aria-hidden="true" className="h-6 w-6 text-accent" />
                <h3 className="text-lg font-semibold">{post.title}</h3>
                <p className="text-sm text-muted-foreground">{post.summary}</p>
                {post.tag && <p className="tag self-start text-xs">{post.tag}</p>}
                {/* The ::after overlay makes the whole card clickable. */}
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-accent after:absolute after:inset-0"
                >
                  {writing.linkLabel}
                  <span className="sr-only">: {post.title}</span>
                  <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                </a>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
