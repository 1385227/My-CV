import { Fragment, useMemo, useState } from 'react'
import { projectFilters, projects } from '../data.js'
import Icon from './Icons.jsx'

export default function Projects({ onOpenProject }) {
  const [filter, setFilter] = useState('all')

  const visible = useMemo(
    () => (filter === 'all' ? projects : projects.filter((project) => project.category === filter)),
    [filter],
  )

  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <div className="projects__head">
          <div>
            <span className="tag">Featured Projects</span>
            <h2 id="projects-title" className="sr-only">
              Featured projects
            </h2>
          </div>
          <div className="projects__head-right">
            <button type="button" className="link-arrow" onClick={() => setFilter('all')}>
              View All Projects
              <Icon name="arrowRight" size={16} />
            </button>
          </div>
        </div>

        <div className="filters" role="group" aria-label="Filter projects by category">
          {projectFilters.map((item) => (
            <button
              key={item.id}
              type="button"
              className="filter"
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>

        {visible.length > 0 ? (
          <div className="projects__grid reveal">
            {visible.map((project) => (
              <button
                key={project.id}
                type="button"
                className="project"
                onClick={() => onOpenProject(project)}
                aria-haspopup="dialog"
              >
                <span className="project__media">
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    width="1200"
                    height="750"
                    loading="lazy"
                  />
                  <span className="project__open">
                    View case study
                    <Icon name="arrowUpRight" size={12} />
                  </span>
                </span>
                <span className="project__body">
                  <span className="project__title">{project.title}</span>
                  <span className="project__stack">
                    {project.tags.map((tag, index) => (
                      <Fragment key={tag}>
                        {index > 0 && <span className="sep">/</span>}
                        <span>{tag}</span>
                      </Fragment>
                    ))}
                  </span>
                </span>
              </button>
            ))}
          </div>
        ) : (
          <p className="projects__empty">No projects in this category yet.</p>
        )}
      </div>
    </section>
  )
}
