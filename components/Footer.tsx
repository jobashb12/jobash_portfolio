import { Mail, Phone } from 'lucide-react'
import { footer, navigation, profile } from '@/data/portfolio'
import { SocialLinks } from './SocialLinks'

export function Footer() {
  const currentYear = new Date().getFullYear()
  const linkClass = 'text-muted-foreground transition-colors hover:text-accent'

  return (
    <footer className="border-t border-border bg-card">
      <div className="section-container">
        <div className="mb-8 grid grid-cols-1 gap-8 border-b border-border pb-8 text-center sm:grid-cols-2 sm:text-left md:grid-cols-3">
          <div className="min-w-0">
            <p className="gradient-text mb-2 text-2xl font-bold">{profile.firstName}</p>
            <p className="text-muted-foreground">{profile.title}</p>
          </div>

          <nav aria-label="Footer" className="min-w-0">
            <h2 className="mb-4 text-base font-semibold">{footer.linksHeading}</h2>
            <ul className="space-y-2">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0 sm:col-span-2 md:col-span-1">
            <h2 className="mb-4 text-base font-semibold">{footer.contactHeading}</h2>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className={`${linkClass} flex items-center justify-center gap-2 sm:justify-start`}
                >
                  <Mail aria-hidden="true" className="h-4 w-4 shrink-0" />
                  <span className="break-all">{profile.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={profile.phoneHref}
                  className={`${linkClass} flex items-center justify-center gap-2 sm:justify-start`}
                >
                  <Phone aria-hidden="true" className="h-4 w-4 shrink-0" />
                  <span>{profile.phone}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom padding keeps the scroll-to-top button clear of the links. */}
        <div className="flex flex-col items-center justify-between gap-4 pb-12 md:flex-row md:pb-0 md:pr-16">
          <p className="text-center text-sm text-muted-foreground md:text-left">
            &copy; {currentYear} {profile.name}. {footer.builtWith}
          </p>
          <SocialLinks />
        </div>
      </div>
    </footer>
  )
}
