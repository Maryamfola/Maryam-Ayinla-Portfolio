import { Bot, Braces, DatabaseZap, Workflow } from '../components/Icon'
import { skillGroups } from '../data/portfolio'
import { SectionHeading } from '../components/SectionHeading'

const icons = [DatabaseZap, Bot, Workflow, Braces]

export function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading
          eyebrow="Capabilities"
          title="Skills built around reliable outcomes"
          titleId="skills-title"
          description="A complementary toolkit spanning clinical data, responsible AI, automation, and product delivery."
          align="center"
        />
        <div className="skills-grid">
          {skillGroups.map((group, index) => {
            const Icon = icons[index]
            return (
              <article className="skill-card" key={group.title}>
                <span className="skill-card__icon" aria-hidden="true"><Icon size={23} /></span>
                <h3>{group.title}</h3>
                <ul>
                  {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
