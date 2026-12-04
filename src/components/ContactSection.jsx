import { useEffect, useState } from 'react'
import chennaiMapImg from '../../Chennai Map.png'
import { CloseIcon, MailIcon, MapPinIcon, PhoneIcon } from './Icons'

export function ContactSection({ profile }) {
  const [showMapModal, setShowMapModal] = useState(false)

  useEffect(() => {
    if (!showMapModal) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setShowMapModal(false)
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [showMapModal])

  const contactItems = [
    {
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`,
      icon: <MailIcon />,
    },
    {
      label: 'Phone Number',
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s+/g, '')}`,
      icon: <PhoneIcon />,
    },
    {
      label: 'Location',
      value: profile.location,
      onClick: () => setShowMapModal(true),
      icon: <MapPinIcon />,
    },
  ]

  return (
    <section id="contact" className="section section-light">
      <div className="container">
        <div className="section-header centered-header">
          <p className="section-eyebrow">How can you communicate?</p>
          <h2 className="section-title">Contact Me</h2>
        </div>

        <div className="contact-cards-grid">
          {contactItems.map((item) => {
            const content = (
              <>
                <div className="skill-icon-circle">{item.icon}</div>
                <span className="contact-card-label">{item.label}</span>
                <span className="contact-card-value">{item.value}</span>
              </>
            )

            return item.href ? (
              <a
                key={item.label}
                href={item.href}
                className="meyawo-card contact-card"
              >
                {content}
              </a>
            ) : (
              <button
                key={item.label}
                type="button"
                className="meyawo-card contact-card"
                onClick={item.onClick}
                aria-label={`View ${item.value} map`}
              >
                {content}
              </button>
            )
          })}
        </div>
      </div>

      {showMapModal && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="location-modal-title"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setShowMapModal(false)
            }
          }}
        >
          <div className="modal-panel map-modal-panel">
            <div className="modal-header">
              <div>
                <div className="modal-badges">
                  <span className="badge badge-accent">Location</span>
                </div>
                <h3 id="location-modal-title" className="modal-title">
                  {profile.location}
                </h3>
              </div>
              <button
                type="button"
                className="icon-button"
                onClick={() => setShowMapModal(false)}
                aria-label="Close location map"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="modal-body">
              <img
                src={chennaiMapImg}
                alt={`${profile.location} map`}
                className="map-modal-image"
              />
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setShowMapModal(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
