import { useEffect } from 'react'
import { CloseIcon, ExternalLinkIcon, GithubIcon } from './Icons'

export function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            <div className="modal-badges">
              <span className="badge badge-accent">{project.badge}</span>
              <span className="badge badge-neutral">{project.category}</span>
            </div>
            <h3 id="project-modal-title" className="modal-title">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            className="icon-button"
            onClick={onClose}
            aria-label="Close project details"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="modal-body">
          <p className="modal-summary">{project.shortDescription}</p>

          <div className="modal-section">
            <h4 className="modal-section-label">Key Work &amp; Learning Outcomes</h4>
            <ul className="modal-list">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="modal-section">
            <h4 className="modal-section-label">Technologies Used</h4>
            <div className="tag-list">
              {project.technologies.map((tech) => (
                <span key={tech} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          {project.repositoryUrl && (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              <GithubIcon />
              <span>GitHub Profile</span>
              <ExternalLinkIcon />
            </a>
          )}
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
