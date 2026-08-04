import { Check } from '../components/Icon'
import { profile, strengths } from '../data/portfolio'
import { SectionHeading } from '../components/SectionHeading'

export function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="container about-grid">
        <div>
          <SectionHeading eyebrow="About me" title="Clinical insight meets practical innovation" titleId="about-title" />
          <div className="about-copy">
            {profile.biography.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </div>
        <aside className="strength-card" aria-labelledby="strengths-title">
          <p className="eyebrow">Professional strengths</p>
          <h3 id="strengths-title">What I bring</h3>
          <ul>
            {strengths.map((strength) => (
              <li key={strength}>
                <span className="check-icon" aria-hidden="true"><Check size={16} /></span>
                {strength}
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}
