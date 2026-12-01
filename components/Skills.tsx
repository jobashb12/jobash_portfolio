import { skills } from '@/data/portfolio'
import { SectionHeading } from './SectionHeading'

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="section-container defer-render">
      <SectionHeading id="skills-heading">{skills.heading}</SectionHeading>

      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2 md:gap-8">
        {skills.groups.map((group) => (
          <div key={group.name} className="card-base">
            <h3 className="mb-4 text-xl font-semibold">{group.name}</h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <li key={skill} className="tag">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
