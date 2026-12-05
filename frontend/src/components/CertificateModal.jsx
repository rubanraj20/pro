import { useEffect } from 'react'
import { CloseIcon, ExternalLinkIcon } from './Icons'

export function CertificateModal({ certificate, imageSrc, onClose }) {
  useEffect(() => {
    if (!certificate) return undefined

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
  }, [certificate, onClose])

  if (!certificate) return null

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose()
        }
      }}
    >
      <div className="modal-panel map-modal-panel">
        <div className="modal-header">
          <div>
            <div className="modal-badges">
              <span className="badge badge-accent">Certificate</span>
              {certificate.status && (
                <span className="badge badge-neutral">{certificate.status}</span>
              )}
            </div>
            <h3 id="certificate-modal-title" className="modal-title">
              {certificate.title}
            </h3>
          </div>
          <button
            type="button"
            className="icon-button"
            onClick={onClose}
            aria-label="Close certificate"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="modal-body">
          {imageSrc && (
            <img
              src={imageSrc}
              alt={`${certificate.title} certificate`}
              className="map-modal-image"
            />
          )}

          <p className="modal-summary">{certificate.details}</p>

          {certificate.workSummary && certificate.workSummary.length > 0 && (
            <div className="modal-section">
              <h4 className="modal-section-label">Course Work &amp; Skills Practiced</h4>
              <ul className="modal-list">
                {certificate.workSummary.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="modal-footer">
          {certificate.verifyUrl && (
            <a
              href={certificate.verifyUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              <span>Verify Certificate</span>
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
