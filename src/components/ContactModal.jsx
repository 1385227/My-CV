import { useEffect, useRef, useState } from 'react'
import Icon from './Icons.jsx'

const emptyValues = { name: '', email: '', message: '' }

export default function ContactModal({ onClose }) {
  const [values, setValues] = useState(emptyValues)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const firstField = useRef(null)

  useEffect(() => {
    const previous = document.activeElement
    firstField.current?.focus()
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      if (previous && typeof previous.focus === 'function') previous.focus()
    }
  }, [onClose])

  const update = (field) => (event) => {
    const { value } = event.target
    setValues((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const submit = (event) => {
    event.preventDefault()
    const next = {}
    if (!values.name.trim()) next.name = 'Please add your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
      next.email = 'Please add a valid email address.'
    }
    if (values.message.trim().length < 10) next.message = 'A little more detail helps — at least 10 characters.'

    setErrors(next)
    if (Object.keys(next).length === 0) setSent(true)
  }

  const mailto = `mailto:hello@jamescarter.dev?subject=${encodeURIComponent(
    `Project enquiry from ${values.name.trim() || 'your portfolio site'}`,
  )}&body=${encodeURIComponent(`${values.message.trim()}\n\n— ${values.name.trim()}\n${values.email.trim()}`)}`

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="contact-title">
      <button
        type="button"
        className="modal__backdrop"
        aria-label="Close contact form"
        tabIndex={-1}
        onClick={onClose}
      />

      <div className="terminal modal__panel modal__panel--narrow">
        <button type="button" className="modal__close" aria-label="Close contact form" onClick={onClose}>
          <Icon name="close" size={16} />
        </button>

        <div className="terminal__bar">
          <span className="terminal__dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="terminal__title" id="contact-title">
            contact.sh — new message
          </span>
        </div>

        <div className="terminal__body">
          {sent ? (
            <div className="terminal__success">
              <span className="terminal__success-icon">
                <Icon name="check" size={22} />
              </span>
              <h3>Message ready to send</h3>
              <p>
                Thanks{values.name.trim() ? `, ${values.name.trim().split(' ')[0]}` : ''} — open your mail app to
                send this straight to hello@jamescarter.dev. I reply within one business day.
              </p>
              <div className="modal__actions">
                <a className="btn btn--primary" href={mailto}>
                  Open mail app
                  <Icon name="external" size={15} />
                </a>
                <button type="button" className="btn btn--ghost" onClick={onClose}>
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <label className="field">
                <span className="field__label">
                  <em>//</em> Your Name
                </span>
                <input
                  ref={firstField}
                  name="name"
                  type="text"
                  value={values.name}
                  onChange={update('name')}
                  placeholder="Jane Doe"
                  autoComplete="name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'error-name' : undefined}
                />
                {errors.name && (
                  <span className="field__error" id="error-name">
                    {errors.name}
                  </span>
                )}
              </label>

              <label className="field">
                <span className="field__label">
                  <em>//</em> Your Email
                </span>
                <input
                  name="email"
                  type="email"
                  value={values.email}
                  onChange={update('email')}
                  placeholder="jane@company.com"
                  autoComplete="email"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'error-email' : undefined}
                />
                {errors.email && (
                  <span className="field__error" id="error-email">
                    {errors.email}
                  </span>
                )}
              </label>

              <label className="field">
                <span className="field__label">
                  <em>//</em> Project Details
                </span>
                <textarea
                  name="message"
                  value={values.message}
                  onChange={update('message')}
                  placeholder="What are you building, and when do you need it live?"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                />
                {errors.message && (
                  <span className="field__error" id="error-message">
                    {errors.message}
                  </span>
                )}
              </label>

              <div className="terminal__foot">
                <button type="submit" className="btn btn--primary">
                  Send Message
                  <Icon name="arrowRight" size={15} />
                </button>
                <span className="terminal__hint">Replies within 1 business day</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
