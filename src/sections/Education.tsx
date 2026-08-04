import { Award, GraduationCap } from '../components/Icon'
import { certifications, education } from '../data/portfolio'
import { SectionHeading } from '../components/SectionHeading'

export function Education() {
  return (
    <section className="section" id="education" aria-labelledby="education-title">
      <div className="container">
        <SectionHeading
          eyebrow="Education & development"
          title="A foundation in science, strengthened by applied AI"
          titleId="education-title"
          description="Continuous learning across microbiology, generative AI, prompt design, and workflow automation."
        />
        <div className="education-layout">
          <div>
            <h3 className="subsection-title"><GraduationCap aria-hidden="true" /> Education</h3>
            <div className="education-list">
              {education.map((item) => (
                <article className="education-card" key={item.qualification}>
                  <p className="education-card__period">{item.period}</p>
                  <h4>{item.qualification}</h4>
                  <p className="education-card__institution">{item.institution}</p>
                  {item.detail && <p>{item.detail}</p>}
                </article>
              ))}
            </div>
          </div>
          <div>
            <h3 className="subsection-title"><Award aria-hidden="true" /> Professional development</h3>
            {certifications.map((item) => (
              <article className="education-card education-card--accent" key={item.name}>
                {item.period && <p className="education-card__period">{item.period}</p>}
                <h4>{item.name}</h4>
                {item.provider && <p className="education-card__institution">{item.provider}</p>}
                <ul className="tag-list" aria-label="Learning areas">
                  {item.learningAreas.map((area) => <li key={area}>{area}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
