import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { services } from '../data/services'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [expanded, setExpanded] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setExpanded(false)

  return (
    <nav className={`navbar navbar-expand-lg fixed-top site-navbar ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container">
        <Link className="navbar-brand" to="/" onClick={closeMenu}>
          <span className="brand-mark"><i className="bi bi-compass"></i></span>
          <span><strong>TECH WITH</strong> JOSH</span>
        </Link>
        <button className="navbar-toggler" type="button" aria-expanded={expanded} aria-label="Toggle navigation"
          onClick={() => setExpanded(!expanded)}>
          <i className={`bi ${expanded ? 'bi-x-lg' : 'bi-list'}`}></i>
        </button>
        <div className={`collapse navbar-collapse ${expanded ? 'show' : ''}`}>
          <ul className="navbar-nav ms-auto align-items-lg-center">
            <li className="nav-item"><NavLink className="nav-link" to="/" onClick={closeMenu}>Home</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/about" onClick={closeMenu}>About</NavLink></li>
            <li className="nav-item dropdown">
              <NavLink className="nav-link dropdown-toggle" to="/services" role="button" data-bs-toggle="dropdown">Services</NavLink>
              <ul className="dropdown-menu">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link className="dropdown-item" to={`/services/${service.slug}`} onClick={closeMenu}>
                      <i className={`bi ${service.icon} me-2`}></i>{service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            <li className="nav-item"><NavLink className="nav-link" to="/resources" onClick={closeMenu}>Resources</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/blog" onClick={closeMenu}>Blog</NavLink></li>
            <li className="nav-item"><NavLink className="nav-link" to="/contact" onClick={closeMenu}>Contact</NavLink></li>
            <li className="nav-item ms-lg-2">
              <Link className="btn btn-brand btn-sm px-3" to="/quote" onClick={closeMenu}>Get a Quote</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}
