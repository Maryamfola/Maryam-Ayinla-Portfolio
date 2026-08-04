import { SocialLinks } from '../components/SocialLinks'
import { profile } from '../data/portfolio'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div>
          <p className="site-footer__name">{profile.name}</p>
          <p>{profile.headline}</p>
        </div>
        <SocialLinks compact />
        <p className="site-footer__meta">
          © {new Date().getFullYear()} Maryam Ayinla<br />Built with React and TypeScript
        </p>
      </div>
    </footer>
  )
}
