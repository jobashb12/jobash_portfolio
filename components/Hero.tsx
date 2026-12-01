import { Download, Mail } from 'lucide-react'
import { hero, profile } from '@/data/portfolio'
import { WhatsAppIcon } from './BrandIcons'
import { SocialLinks } from './SocialLinks'

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="hero-glow flex min-h-svh w-full items-center justify-center pb-12 pt-24"
    >
      <div className="hero-enter mx-auto max-w-4xl px-4 text-center">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium">
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 rounded-full bg-green-500"
          />
          {profile.availability}
        </p>

        <h1 id="hero-heading" className="mb-6 text-5xl font-bold leading-tight md:text-6xl lg:text-7xl">
          {hero.greeting}{' '}
          <span className="gradient-text block">{profile.name}</span>
        </h1>

        <p className="mb-2 text-2xl font-semibold md:text-3xl">{profile.title}</p>
        <p className="mb-6 text-base font-medium text-accent md:text-lg">{profile.positioning}</p>

        <p className="mx-auto mb-4 max-w-2xl text-base text-muted-foreground md:text-lg">
          {profile.tagline}
        </p>
        <p className="mb-10 text-sm text-muted-foreground">{profile.location}</p>

        <div className="mb-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#contact"
            className="button-base bg-accent font-semibold text-accent-foreground hover:bg-accent/90"
          >
            <Mail aria-hidden="true" className="h-5 w-5" />
            {hero.primaryCta}
          </a>
          <a
            href={profile.resumeUrl}
            download
            target="_blank"
            rel="noopener noreferrer"
            className="button-base border-2 border-accent font-semibold text-accent hover:bg-accent/10"
          >
            <Download aria-hidden="true" className="h-5 w-5" />
            {hero.resumeCta}
          </a>
          <a
            href={profile.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="button-base border border-border font-semibold hover:bg-muted"
          >
            <WhatsAppIcon className="h-5 w-5" />
            {hero.whatsappCta}
          </a>
        </div>

        <SocialLinks />
      </div>
    </section>
  )
}
