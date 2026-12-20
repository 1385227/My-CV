import { profile } from '../data.js'
import Brands from './Brands.jsx'
import Icon from './Icons.jsx'

export default function Hero({ onOpenContact }) {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__stage">
        <img className="hero__bg" src="/images/hero-mountains.jpg" alt="" aria-hidden="true" />
        <div className="hero__veil" aria-hidden="true" />
        <img
          className="hero__portrait"
          src="/images/portrait.webp"
          alt="Portrait of James Carter"
          width="750"
          height="1000"
        />

        <div className="container hero__inner">
          <div className="hero__content">
            <p className="hero__status">
              <span className="status-dot" aria-hidden="true" />
              Systems active // Available for freelance
            </p>

            <p className="hero__hello">Hello, I&rsquo;m</p>
            <h1 id="hero-title">{profile.firstName} {profile.lastName}</h1>
            <p className="hero__role">{profile.role}</p>
            <p className="hero__bio">{profile.bio}</p>

            <div className="hero__actions">
              <a className="btn btn--primary" href="#projects">
                View My Work
                <Icon name="arrowRight" size={16} />
              </a>
              <button type="button" className="btn btn--ghost" onClick={onOpenContact}>
                Contact Me
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="hero__trust">
        <div className="container hero__trust-inner">
          <span className="hero__trust-label">Trusted by companies in Canada</span>
          <Brands />
        </div>
      </div>
    </section>
  )
}
