import { useEffect, useRef } from 'react'
import { projectFilters } from '../data.js'
import Icon from './Icons.jsx'

export default function ProjectModal({ project, onClose, onStartProject }) {
  const closeRef = useRef(null)

  useEffect(() => {
    const previous = document.activeElement
    closeRef.current?.focus()
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      if (previous && typeof previous.focus === 'function') previous.focus()
    }
  }, [onClose])

  const category = projectFilters.find((item) => item.id === project.category)?.label ?? 'Project'

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
      <button
        type="button"
        className="modal__backdrop"
        aria-label="Close project details"
        tabIndex={-1}
        onClick={onClose}
      />

      <div className="modal__panel">
        <button
          ref={closeRef}
          type="button"
          className="modal__close"
          aria-label="Close project details"
          onClick={onClose}
        >
          <Icon name="close" size={16} />
        </button>

        <div className="modal__media">
          <img src={project.image} alt={`${project.title} preview`} width="1200" height="675" />
        </div>

        <div className="modal__body">
          <p className="modal__eyebrow">{category} · {project.year}</p>
          <h3 id="project-modal-title">{project.title}</h3>

          <div className="modal__stack">
            {project.tags.map((tag) => (
              <span className="chip" key={tag}>
                {tag}
              </span>
            ))}
          </div>

          <p className="modal__text">{project.summary}</p>

          <div className="modal__meta">
            <div>
              <span>Role</span>
              <strong>{project.role}</strong>
            </div>
            <div>
              <span>Timeline</span>
              <strong>{project.year}</strong>
            </div>
          </div>

          <ul className="modal__list">
            {project.highlights.map((highlight) => (
              <li key={highlight}>
                <Icon name="check" size={15} />
                {highlight}
              </li>
            ))}
          </ul>

          <div className="modal__actions">
            <button type="button" className="btn btn--primary" onClick={onStartProject}>
              Start a similar project
              <Icon name="arrowRight" size={15} />
            </button>
            <button type="button" className="btn btn--ghost" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
