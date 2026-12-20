import { services } from '../data.js'
import Icon from './Icons.jsx'

export default function Services() {
  return (
    <section className="section" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head reveal">
          <span className="tag tag--center">My Services</span>
          <h2 id="services-title">What I Can Do For You</h2>
        </div>

        <div className="services__grid reveal">
          {services.map((service) => (
            <article className="service" key={service.title}>
              <span className="service__icon">
                <Icon name={service.icon} size={21} />
              </span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
