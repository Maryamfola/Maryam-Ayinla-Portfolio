import { ArrowDown, Download, ShieldCheck } from '../components/Icon'
import { profile } from '../data/portfolio'
import { SocialLinks } from '../components/SocialLinks'

export function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="eyebrow">Clinical data · Responsible AI · Automation</p>
          <h1 id="hero-title">
            Maryam Ayinla
            <span>{profile.headline}</span>
          </h1>
          <p className="hero__introduction">{profile.introduction}</p>
          <p className="hero__focus">
            <ShieldCheck aria-hidden="true" size={19} />
            {profile.focus}
          </p>
          <div className="hero__actions">
            <a className="button" href="#projects">
              View My Projects <ArrowDown aria-hidden="true" size={18} />
            </a>
            <a className="button button--secondary" href={profile.resumePath} download="Maryam_Ayinla_Resume.pdf">
              <Download aria-hidden="true" size={18} /> Download Résumé
            </a>
          </div>
          <SocialLinks />
        </div>

        <div className="hero__portrait-wrap">
          <div className="hero__portrait-frame">
            <img
              className="hero__portrait"
              src="/assets/profile-photo.jpg"
              alt="Professional portrait of Maryam Ayinla wearing a purple hijab and blazer"
              width="1122"
              height="1402"
              fetchPriority="high"
            />
          </div>
          <div className="hero__note">
            <span aria-hidden="true" />
            Human-centred, quality-focused solutions
          </div>
        </div>
      </div>
    </section>
  )
}
