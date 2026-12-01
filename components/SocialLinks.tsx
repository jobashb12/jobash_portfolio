import { socialLinks, type SocialId } from '@/data/portfolio'
import { cn } from '@/lib/utils'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'

const icons: Record<SocialId, typeof GitHubIcon> = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
}

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn('flex flex-wrap justify-center gap-3', className)}>
      {socialLinks.map(({ id, label, url }) => {
        const Icon = icons[id]
        return (
          <li key={id}>
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} profile (opens in a new tab)`}
              className="button-base border border-border text-sm hover:bg-muted hover:text-accent"
            >
              <Icon className="h-5 w-5" />
              {label}
            </a>
          </li>
        )
      })}
    </ul>
  )
}
