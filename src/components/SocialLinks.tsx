import { BriefcaseBusiness, GitBranch } from './Icon'

interface SocialLinksProps {
  compact?: boolean
}

export function SocialLinks({ compact = false }: SocialLinksProps) {
  return (
    <div className={`social-links${compact ? ' social-links--compact' : ''}`} aria-label="Social profiles">
      <a
        href="https://www.linkedin.com/in/maryam-ayinla"
        target="_blank"
        rel="noreferrer"
        aria-label="Visit Maryam Ayinla on LinkedIn (opens in a new tab)"
      >
        <BriefcaseBusiness aria-hidden="true" size={compact ? 18 : 20} />
        {!compact && <span>LinkedIn</span>}
      </a>
      <a
        href="https://github.com/Maryamfola/CCG-Assit-AI"
        target="_blank"
        rel="noreferrer"
        aria-label="View Maryam Ayinla's CCG Assist AI repository on GitHub (opens in a new tab)"
      >
        <GitBranch aria-hidden="true" size={compact ? 18 : 20} />
        {!compact && <span>GitHub</span>}
      </a>
    </div>
  )
}
