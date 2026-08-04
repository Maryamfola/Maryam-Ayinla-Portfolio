import { Download, ExternalLink, FileText } from '../components/Icon'
import { profile } from '../data/portfolio'

export function Resume() {
  return (
    <section className="resume-section" aria-labelledby="resume-title">
      <div className="container resume-card">
        <div className="resume-card__icon" aria-hidden="true"><FileText size={30} /></div>
        <div>
          <p className="eyebrow">Professional résumé</p>
          <h2 id="resume-title">Explore my experience in more detail</h2>
          <p>Review my clinical data management background, technical capabilities, education, and selected project work.</p>
        </div>
        <div className="resume-card__actions">
          <a className="button button--light" href={profile.resumePath} target="_blank" rel="noreferrer">
            View Résumé <ExternalLink aria-hidden="true" size={17} />
          </a>
          <a className="button button--outline-light" href={profile.resumePath} download="Maryam_Ayinla_Resume.pdf">
            <Download aria-hidden="true" size={17} /> Download Résumé
          </a>
        </div>
      </div>
    </section>
  )
}
