import { useEffect, useRef } from 'react'
import { posts } from '../data.js'
import Icon from './Icons.jsx'

export default function BlogModal({ onClose }) {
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

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="blog-modal-title">
      <button type="button" className="modal__backdrop" aria-label="Close blog" tabIndex={-1} onClick={onClose} />

      <div className="modal__panel modal__panel--narrow">
        <button
          ref={closeRef}
          type="button"
          className="modal__close"
          aria-label="Close blog"
          onClick={onClose}
        >
          <Icon name="close" size={16} />
        </button>

        <div className="modal__body">
          <p className="modal__eyebrow">Writing</p>
          <h3 id="blog-modal-title">Notes from the build</h3>
          <p className="modal__text">Short write-ups on the parts of shipping software that rarely make it into a case study.</p>

          <div style={{ marginTop: '18px' }}>
            {posts.map((post) => (
              <article className="post" key={post.title}>
                <div className="post__meta">
                  <span>{post.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTime}</span>
                </div>
                <h4 className="post__title">{post.title}</h4>
                <p className="post__excerpt">{post.excerpt}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
