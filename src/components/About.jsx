import { contactDetails, stats } from '../data.js'
import Icon from './Icons.jsx'

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__body reveal">
          <span className="tag">About Me</span>
          <h2 id="about-title">Building Solutions That Make an Impact</h2>

          <div className="about__copy">
            <p>
              For the past five years I&rsquo;ve helped startups and established teams ship products that
              hold up under real traffic &mdash; from headless storefronts to the internal dashboards that
              quietly run the business.
            </p>
            <p>
              I care about the whole stack: clean APIs, accessible interfaces, and the performance budgets
              that keep both honest. When I&rsquo;m not building, I&rsquo;m writing about the parts of the
              job nobody documents.
            </p>
          </div>

          <div className="stats">
            {stats.map((stat) => (
              <div className="stat" key={stat.label}>
                <span className="stat__icon">
                  <Icon name={stat.icon} size={17} />
                </span>
                {stat.label}
              </div>
            ))}
          </div>

          <div className="about__cta">
            <a className="btn btn--primary" href="/james-carter-cv.pdf" download="james-carter-cv.pdf">
              Download CV
              <Icon name="download" size={16} />
            </a>
          </div>
        </div>

        <div className="info-card reveal">
          {contactDetails.map((item) => (
            <div className="info-card__row" key={item.label}>
              <span className="info-card__icon">
                <Icon name={item.icon} size={18} />
              </span>
              <div>
                <p className="info-card__label">{item.label}</p>
                {item.href ? (
                  <a className="info-card__value" href={item.href}>
                    {item.value}
                  </a>
                ) : (
                  <p className="info-card__value">{item.value}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
