import { useCallback, useEffect, useState } from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Projects from './components/Projects.jsx'
import Cta from './components/Cta.jsx'
import Footer from './components/Footer.jsx'
import ContactModal from './components/ContactModal.jsx'
import BlogModal from './components/BlogModal.jsx'
import ProjectModal from './components/ProjectModal.jsx'

export default function App() {
  const [contactOpen, setContactOpen] = useState(false)
  const [blogOpen, setBlogOpen] = useState(false)
  const [activeProject, setActiveProject] = useState(null)

  const modalOpen = contactOpen || blogOpen || Boolean(activeProject)

  const openContact = useCallback(() => {
    setActiveProject(null)
    setBlogOpen(false)
    setContactOpen(true)
  }, [])

  const closeContact = useCallback(() => setContactOpen(false), [])
  const closeBlog = useCallback(() => setBlogOpen(false), [])
  const closeProject = useCallback(() => setActiveProject(null), [])

  useEffect(() => {
    document.body.classList.toggle('no-scroll', modalOpen)
    return () => document.body.classList.remove('no-scroll')
  }, [modalOpen])

  // Reveal sections as they enter the viewport, once each.
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll('.reveal'))
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('in'))
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Nav onOpenContact={openContact} onOpenBlog={() => setBlogOpen(true)} />

      <main>
        <Hero onOpenContact={openContact} />
        <About />
        <Services />
        <Projects onOpenProject={setActiveProject} />
        <Cta onOpenContact={openContact} />
      </main>

      <Footer />

      {activeProject && (
        <ProjectModal project={activeProject} onClose={closeProject} onStartProject={openContact} />
      )}
      {contactOpen && <ContactModal onClose={closeContact} />}
      {blogOpen && <BlogModal onClose={closeBlog} />}
    </>
  )
}
