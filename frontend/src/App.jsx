import { useEffect, useMemo, useState } from 'react'
import headerBg from '../header.jpg'
import ibmCertificateImg from '../IBM Certificate.jpg'
import './App.css'
import { CertificateModal } from './components/CertificateModal'
import { ContactSection } from './components/ContactSection'
import { DeveloperIllustration } from './components/DeveloperIllustration'
import {AwardIcon,ChartIcon,CloseIcon,CodeIcon,DatabaseIcon,DownloadIcon,GithubIcon,LinkedinIcon,MailIcon,MenuIcon} from './components/Icons'
import { ProjectModal } from './components/ProjectModal'
import { RESUME_FALLBACK_DATA as PORTFOLIO_DATA } from './data/resumeData'

const FILTER_OPTIONS = ['All', 'React', 'MySQL', 'MS Access']

function getSkillIcon(categoryId) {
  if (categoryId === 'web-dev') return <CodeIcon />
  if (categoryId === 'programming-vcs') return <DatabaseIcon />
  return <ChartIcon />
}

function getProjectIcon(projectId) {
  if (projectId === 'student-record-database') return <DatabaseIcon />
  return <CodeIcon />
}

function matchesProjectFilter(project, activeFilter) {
  if (activeFilter === 'All') return true
  return project.technologies.some((tech) =>
    tech.toLowerCase().includes(activeFilter.toLowerCase())
  )
}

function SocialLinks({ className = '' }) {
  const items = [
    {
      label: 'LinkedIn',
      href: PORTFOLIO_DATA.profile.linkedInUrl,
      external: true,
      icon: <LinkedinIcon />,
    },
    {
      label: 'GitHub',
      href: PORTFOLIO_DATA.profile.githubUrl,
      external: true,
      icon: <GithubIcon />,
    },
    {
      label: 'Email',
      href: `mailto:${PORTFOLIO_DATA.profile.email}`,
      external: false,
      icon: <MailIcon />,
    },
  ]

  return (
    <div className={`social-links ${className}`.trim()}>
      {items.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target={item.external ? '_blank' : undefined}
          rel={item.external ? 'noreferrer' : undefined}
          aria-label={item.label}
          title={item.label}
        >
          {item.icon}
        </a>
      ))}
    </div>
  )
}

function App() {
  const [scrolled, setScrolled] = useState(false)
  const [navOpen, setNavOpen] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)
  const [selectedCertificate, setSelectedCertificate] = useState(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const filteredProjects = useMemo(
    () =>
      PORTFOLIO_DATA.projects.filter((project) =>
        matchesProjectFilter(project, activeFilter)
      ),
    [activeFilter]
  )

  const closeMobileMenu = () => setMobileMenuOpen(false)
  const resumeHref = `${import.meta.env.BASE_URL}${PORTFOLIO_DATA.profile.resumeFilename}`

  return (
    <div className="app-shell">
      {/* Top Navbar */}
      <header className={`site-header ${scrolled ? 'site-header-affix' : ''}`}>
        <div className="container header-inner">
          <a href="#home" className="brand" onClick={closeMobileMenu}>
            Portfolio
          </a>

          <div className="header-right">
            <nav
              className={`desktop-nav ${navOpen ? 'desktop-nav-open' : 'desktop-nav-closed'}`}
              aria-label="Primary navigation"
            >
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#skills">Skills</a>
              <a href="#portfolio">Projects</a>
              <a href="#education">Certifications &amp; Education</a>
              <a href="#contact">Contact</a>
              <a
                href={resumeHref}
                download={PORTFOLIO_DATA.profile.resumeFilename}
                className="nav-cta-btn"
              >
                Resume PDF
              </a>
            </nav>

            <button
              type="button"
              className="nav-icon-btn desktop-nav-toggle"
              onClick={() => setNavOpen((open) => !open)}
              aria-expanded={navOpen}
              aria-label={navOpen ? 'Collapse navigation links' : 'Expand navigation links'}
              title={navOpen ? 'Collapse navigation' : 'Expand navigation'}
            >
              {navOpen ? <CloseIcon /> : <MenuIcon />}
            </button>

            <button
              type="button"
              className="nav-icon-btn mobile-menu-toggle"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle mobile navigation menu"
            >
              {mobileMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav className="mobile-nav container" aria-label="Mobile navigation">
            <a href="#home" onClick={closeMobileMenu}>
              Home
            </a>
            <a href="#about" onClick={closeMobileMenu}>
              About
            </a>
            <a href="#skills" onClick={closeMobileMenu}>
              Skills
            </a>
            <a href="#portfolio" onClick={closeMobileMenu}>
              Projects
            </a>
            <a href="#education" onClick={closeMobileMenu}>
              Certifications &amp; Education
            </a>
            <a href="#contact" onClick={closeMobileMenu}>
              Contact
            </a>
            <a
              href={resumeHref}
              download={PORTFOLIO_DATA.profile.resumeFilename}
              className="mobile-resume-link"
              onClick={closeMobileMenu}
            >
              Download Resume
            </a>
          </nav>
        )}
      </header>

      <main className="main-content">
        {/* 1st Page: Hero Section */}
        <section
          id="home"
          className="hero-section"
          style={{ backgroundImage: `url(${headerBg})` }}
        >
          <div className="hero-overlay" aria-hidden="true" />

          <div className="container hero-container">
            <div className="hero-content">
              <p className="hero-hi">HII!</p>
              <h1 className="hero-name">
                I'M Ruban Raj
              </h1>
              <p className="hero-subtitle">
                CERTIFIED FULL STACK DEVELOPER 
                <br />(MERN STACK)
              </p>
              <div className="hero-actions">
                <a href="#portfolio" className="btn btn-primary btn-pill">
                  Visit My Works
                </a>
                <SocialLinks className="hero-socials" />
              </div>
            </div>
          </div>
        </section>

        {/* 2nd Page: About Me Section */}
        <section id="about" className="section section-light">
          <div className="container about-layout">
            <div className="about-visual">
              <DeveloperIllustration />
            </div>

            <div className="about-copy">
              <p className="section-eyebrow">Who Am I ?</p>
              <h2 className="section-title">About Me</h2>
              <p className="about-text">{PORTFOLIO_DATA.profile.summary}</p>
              <p className="about-text about-text-secondary">
                Holding a BBA in Logistics & Shipping and completing an MBA in Logistics & Supply Chain Management, I pair analytical reporting experience (Power BI, Tableau, Excel Macros, MS Access VBA) with structured MERN stack and SQL.
              </p>

              <div className="about-actions">
                <a
                  href={resumeHref}
                  download={PORTFOLIO_DATA.profile.resumeFilename}
                  className="btn btn-outline-primary btn-pill">
                  <DownloadIcon />
                  <p>Download CV</p>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 3rd Section: Technical Skills (Soft Lavender Background) */}
        <section id="skills" className="section section-tinted">
          <div className="container">
            <div className="section-header centered-header">
              <p className="section-eyebrow">What I Practice ?</p>
              <h2 className="section-title">Technical Skills</h2>
            </div>

            <div className="skills-grid">
              {PORTFOLIO_DATA.skillCategories.map((category) => (
                <article key={category.id} className="meyawo-card skill-card">
                  <div className="skill-icon-circle">{getSkillIcon(category.id)}</div>
                  <h3 className="card-heading">{category.title}</h3>
                  <p className="card-subtext">{category.subtitle}</p>
                  <div className="tag-list centered-tags">
                    {category.items.map((skill) => (
                      <span key={skill} className="tech-tag">
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4th Section: Portfolio / Training Projects */}
        <section id="portfolio" className="section section-light">
          <div className="container">
            <div className="section-header centered-header">
              <p className="section-eyebrow">What I Did ?</p>
              <h2 className="section-title">Projects</h2>
            </div>

            <div className="filter-bar centered-filters" role="group" aria-label="Filter projects by technology">
              {FILTER_OPTIONS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  className={`filter-pill ${
                    activeFilter === filter ? 'filter-pill-active' : ''
                  }`}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>

            <div className="portfolio-grid">
              {filteredProjects.map((project, index) => (
                <article
                  key={project.id}
                  className="portfolio-card"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className={`portfolio-thumb thumb-variant-${(index % 3) + 1}`}>
                    <div className="thumb-badge-row">
                      <span className="thumb-badge">{project.badge}</span>
                      <span className="thumb-icon">{getProjectIcon(project.id)}</span>
                    </div>
                    <div className="thumb-preview-lines" aria-hidden="true">
                      <span className="line-wide" />
                      <span className="line-mid" />
                      <span className="line-short" />
                    </div>
                    <div className="portfolio-overlay">
                      <h4>{project.title}</h4>
                      <p>Category: {project.category}</p>
                      <button
                        type="button"
                        className="btn btn-light-solid btn-sm"
                        onClick={(event) => {
                          event.stopPropagation()
                          setSelectedProject(project)
                        }}
                      >
                        View Details
                      </button>
                    </div>
                  </div>

                  <div className="portfolio-card-body">
                    <span className="portfolio-cat">{project.category}</span>
                    <h3 className="portfolio-title">{project.title}</h3>
                    <p className="portfolio-desc">{project.shortDescription}</p>
                    <div className="tag-list">
                      {project.technologies.map((tech) => (
                        <span key={tech} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5th Section: Certifications & Education Timeline (Soft Lavender Background) */}
        <section id="education" className="section section-tinted">
          <div className="container">
            <div className="section-header centered-header">
              <p className="section-eyebrow">My Qualifications</p>
              <h2 className="section-title">Certifications &amp; Education</h2>
            </div>

            <div className="edu-certs-grid">
              <div className="certs-column">
                <h3 className="column-heading">Certifications &amp; Courses</h3>
                <div className="certs-stack">
                  {PORTFOLIO_DATA.certifications.map((cert) => {
                    const isClickable = Boolean(cert.certificateKey)

                    return (
                      <article
                        key={cert.id}
                        className={`meyawo-card cert-card ${
                          isClickable ? 'cert-card-clickable' : ''
                        }`.trim()}
                        onClick={
                          isClickable
                            ? () => setSelectedCertificate(cert)
                            : undefined
                        }
                        onKeyDown={
                          isClickable
                            ? (event) => {
                                if (event.key === 'Enter' || event.key === ' ') {
                                  event.preventDefault()
                                  setSelectedCertificate(cert)
                                }
                              }
                            : undefined
                        }
                        role={isClickable ? 'button' : undefined}
                        tabIndex={isClickable ? 0 : undefined}
                        aria-label={
                          isClickable
                            ? `View ${cert.title} certificate`
                            : undefined
                        }
                      >
                        <div className="cert-icon-box" aria-hidden="true">
                          <AwardIcon />
                        </div>
                        <div className="cert-info">
                          <div className="cert-title-row">
                            <h4>{cert.title}</h4>
                            {cert.status && (
                              <span
                                className={`status-badge ${
                                  cert.status === 'Completed'
                                    ? 'status-done'
                                    : 'status-progress'
                                }`}
                              >
                                {cert.status}
                              </span>
                            )}
                          </div>
                          <p>{cert.details}</p>

                          {cert.workSummary && cert.workSummary.length > 0 && (
                            <ul className="cert-work-list">
                              {cert.workSummary.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          )}

                          {isClickable && (
                            <span className="cert-view-hint">
                              Click to view certificate
                            </span>
                          )}
                        </div>
                      </article>
                    )
                  })}
                </div>
              </div>

              <div className="timeline-column">
                <h3 className="column-heading">Education Timeline</h3>
                <div className="timeline-list">
                  {PORTFOLIO_DATA.education.map((edu) => (
                    <div key={edu.id} className="timeline-item">
                      <span className="timeline-dot" aria-hidden="true" />
                      <div className="meyawo-card timeline-card">
                        <div className="timeline-meta-row">
                          <span className="timeline-year">{edu.period}</span>
                          <span className="timeline-score">Score: {edu.score}</span>
                        </div>
                        <h4 className="timeline-degree">{edu.degree}</h4>
                        <p className="timeline-school">{edu.institution}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Purple CTA Banner */}
        <section className="cta-banner">
          <div className="container cta-banner-inner">
            <div className="cta-banner-copy">
              <h2>Want to work with me?</h2>
              <p>Always feel free to reach out for entry-level Full Stack Developer roles or training collaborations.</p>
            </div>
            <a href="#contact" className="btn btn-light-solid">
              Hire Me
            </a>
          </div>
        </section>

        {/* 6th Section: Contact Me */}
        <ContactSection profile={PORTFOLIO_DATA.profile} />
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <p className="footer-copy">
            © {PORTFOLIO_DATA.profile.name}
          </p>
          <SocialLinks />
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CertificateModal
        certificate={selectedCertificate}
        imageSrc={
          selectedCertificate?.certificateKey === 'ibm-html-css-js'
            ? ibmCertificateImg
            : null
        }
        onClose={() => setSelectedCertificate(null)}
      />
    </div>
  )
}

export default App
