import Icon from './Icons.jsx'

export default function Cta({ onOpenContact }) {
  return (
    <section className="cta" id="contact" aria-labelledby="cta-title">
      <img className="cta__bg" src="/images/cta-skyline.jpg" alt="" aria-hidden="true" loading="lazy" />
      <div className="cta__veil" aria-hidden="true" />

      <div className="container cta__inner reveal">
        <span className="tag tag--center">Let&rsquo;s Talk</span>
        <h2 id="cta-title">Let&rsquo;s Work Together</h2>
        <p className="cta__copy">
          Have a project in mind? I&rsquo;d love to hear about it. Let&rsquo;s create something amazing together.
        </p>

        <div className="cta__actions">
          <button type="button" className="btn btn--primary btn--glow" onClick={onOpenContact}>
            Get In Touch
            <Icon name="arrowRight" size={16} />
          </button>
        </div>

        <p className="cta__meta">Toronto, Canada · Working with teams worldwide</p>
      </div>
    </section>
  )
}
