import { profile, socials } from '../data.js'
import Icon from './Icons.jsx'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="brand">
          <span className="brand__name">
            {profile.firstName} <span>{profile.lastName}</span>
          </span>
          <span className="brand__role">{profile.role}</span>
        </div>

        <p className="footer__copy">© 2024 James Carter. All rights reserved.</p>

        <div className="footer__socials">
          {socials.map((social) => (
            <a
              key={social.label}
              className="social"
              href={social.href}
              aria-label={social.label}
              target="_blank"
              rel="noreferrer noopener"
            >
              <Icon name={social.icon} size={17} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
