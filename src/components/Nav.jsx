import { useEffect, useState } from 'react'
import { navLinks } from '../data.js'
import Icon from './Icons.jsx'

const sectionIds = ['home', 'about', 'services', 'projects', 'contact']

export default function Nav({ onOpenContact, onOpenBlog }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const line = window.scrollY + 150
      let current = 'home'
      for (const id of sectionIds) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= line) current = id
      }
      // The last section can never reach the top line: mark it once the page bottoms out.
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (atBottom) current = sectionIds[sectionIds.length - 1]
      setActive(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  const linkClass = (href) => `nav__link${active === href.slice(1) ? ' is-active' : ''}`

  return (
    <header className="nav">
      <div className="container nav__inner">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="James Carter — back to top">
          <span className="brand__name">
            James <span>Carter</span>
          </span>
          <span className="brand__role">Full Stack Developer</span>
        </a>

        <nav className="nav__links" aria-label="Primary">
          {navLinks.map((link) =>
            link.label === 'Blog' ? (
              <button key={link.label} type="button" className="nav__link" onClick={onOpenBlog}>
                Blog
              </button>
            ) : (
              <a
                key={link.label}
                href={link.href}
                className={linkClass(link.href)}
                aria-current={active === link.href.slice(1) ? 'true' : undefined}
              >
                {link.label}
              </a>
            ),
          )}
        </nav>

        <div className="nav__actions">
          <button type="button" className="btn btn--primary btn--sm" onClick={onOpenContact}>
            Hire Me
          </button>
          <button
            type="button"
            className="nav__toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={18} />
          </button>
        </div>
      </div>

      <div id="mobile-nav" className={`nav__mobile${menuOpen ? ' is-open' : ''}`} hidden={!menuOpen}>
        <div className="container nav__mobile-inner">
          {navLinks.map((link) =>
            link.label === 'Blog' ? (
              <button
                key={link.label}
                type="button"
                className="nav__link"
                onClick={() => {
                  closeMenu()
                  onOpenBlog()
                }}
              >
                Blog
              </button>
            ) : (
              <a
                key={link.label}
                href={link.href}
                className={linkClass(link.href)}
                onClick={closeMenu}
                aria-current={active === link.href.slice(1) ? 'true' : undefined}
              >
                {link.label}
              </a>
            ),
          )}
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => {
              closeMenu()
              onOpenContact()
            }}
          >
            Hire Me
          </button>
        </div>
      </div>
    </header>
  )
}
