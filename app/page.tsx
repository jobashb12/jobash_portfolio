import { About } from '@/components/About'
import { Contact } from '@/components/Contact'
import { Experience } from '@/components/Experience'
import { Footer } from '@/components/Footer'
import { Hero } from '@/components/Hero'
import { Navbar } from '@/components/Navbar'
import { Projects } from '@/components/Projects'
import { ScrollToTop } from '@/components/ScrollToTop'
import { Skills } from '@/components/Skills'
import { Writing } from '@/components/Writing'
import { profile, siteUrl, socialLinks } from '@/data/portfolio'

const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.title,
  url: siteUrl,
  sameAs: socialLinks.map((link) => link.url),
}

export default function Page() {
  return (
    <div id="top" className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema).replace(/</g, '\\u003c'),
        }}
      />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Writing />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}
