import { BriefcaseBusiness, Download, GitBranch, Mail, MapPin } from '../components/Icon'
import { contactLinks } from '../data/portfolio'
import { SectionHeading } from '../components/SectionHeading'

const iconMap = {
  email: Mail,
  linkedin: BriefcaseBusiness,
  github: GitBranch,
  location: MapPin,
  resume: Download,
}

export function Contact() {
  return (
    <section className="section section--tinted" id="contact" aria-labelledby="contact-title">
      <div className="container contact-layout">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Let’s connect around thoughtful, practical work"
            titleId="contact-title"
            description="For professional enquiries, collaborations, or a closer look at my work, use any of the direct links here."
          />
          <p className="contact-note">No form, tracking, or visitor information is collected by this website.</p>
        </div>
        <address className="contact-card">
          {contactLinks.map((link) => {
            const Icon = iconMap[link.kind]
            const isExternal = link.href.startsWith('http')
            return (
              <a
                key={link.kind}
                href={link.href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noreferrer' : undefined}
                download={link.kind === 'resume' ? 'Maryam_Ayinla_Resume.pdf' : undefined}
              >
                <span className="contact-card__icon" aria-hidden="true"><Icon size={20} /></span>
                <span>
                  <strong>{link.label}</strong>
                  <span>{link.value}</span>
                </span>
              </a>
            )
          })}
        </address>
      </div>
    </section>
  )
}
