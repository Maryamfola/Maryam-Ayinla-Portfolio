import { BriefcaseBusiness, MapPin } from '../components/Icon'
import { experiences } from '../data/portfolio'
import { SectionHeading } from '../components/SectionHeading'

export function Experience() {
  return (
    <section className="section section--tinted" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeading
          eyebrow="Experience"
          title="Quality-led clinical data management"
          titleId="experience-title"
          description="Hands-on work supporting clean, consistent, review-ready clinical study data and effective cross-functional delivery."
        />
        <div className="timeline">
          {experiences.map((experience) => (
            <article className="timeline-card" key={`${experience.title}-${experience.organisation}`}>
              <div className="timeline-card__marker" aria-hidden="true"><BriefcaseBusiness size={20} /></div>
              <div className="timeline-card__heading">
                <div>
                  <p className="timeline-card__period">{experience.period}</p>
                  <h3>{experience.title}</h3>
                  <p className="timeline-card__organisation">{experience.organisation}</p>
                </div>
                {experience.location && (
                  <p className="timeline-card__location"><MapPin aria-hidden="true" size={16} />{experience.location}</p>
                )}
              </div>
              {experience.context && <p className="timeline-card__context">{experience.context}</p>}
              <ul className="detail-list">
                {experience.responsibilities.map((responsibility) => (
                  <li key={responsibility}>{responsibility}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
