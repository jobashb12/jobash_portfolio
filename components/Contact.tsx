import { ArrowRight, Mail, Phone } from 'lucide-react'
import { contact } from '@/data/portfolio'
import { WhatsAppIcon } from './BrandIcons'
import { ContactForm } from './ContactForm'
import { SocialLinks } from './SocialLinks'

const icons = { email: Mail, phone: Phone, whatsapp: WhatsAppIcon }

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-heading" className="section-container defer-render">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <h2 id="contact-heading" className="mb-4 text-3xl font-bold md:text-5xl">
            <span className="gradient-text">{contact.heading}</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">{contact.intro}</p>
          <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-accent" />
        </div>

        <ul className="mb-12 grid gap-6 md:grid-cols-3">
          {contact.methods.map((method) => {
            const Icon = icons[method.id]
            const external = method.href.startsWith('http')
            return (
              <li key={method.id} className="min-w-0">
                <a
                  href={method.href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  className="card-base group block h-full text-center hover:border-accent"
                >
                  <span className="mb-4 flex justify-center">
                    <span className="rounded-lg bg-accent/10 p-3">
                      <Icon aria-hidden="true" className="h-6 w-6 text-accent" />
                    </span>
                  </span>
                  <span className="mb-2 block font-semibold">{method.label}</span>
                  <span className="mb-4 block break-words text-sm text-muted-foreground">
                    {method.value}
                  </span>
                  <span className="flex items-center justify-center gap-2 text-sm font-medium text-accent">
                    {method.action}
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </span>
                </a>
              </li>
            )
          })}
        </ul>

        <div className="card-base relative mx-auto max-w-2xl overflow-hidden">
          <h3 className="mb-6 text-2xl font-semibold">{contact.form.heading}</h3>
          <ContactForm />
        </div>

        <SocialLinks className="mt-12" />
      </div>
    </section>
  )
}
