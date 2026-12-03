import { useState } from 'react'
import { Link } from 'react-router-dom'
import { services } from '../data/services'
import { siteConfig } from '../config/siteConfig'

const copyrightYear = 2026

export default function Footer() {
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubscribed(true)
  }

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="row gy-4">
          <div className="col-lg-4">
            <Link className="navbar-brand footer-brand" to="/">
              <span className="brand-mark"><i className="bi bi-compass"></i></span>
              <span><strong>TECH WITH</strong> JOSH</span>
            </Link>
            <p className="footer-copy">Your Gateway to Digital Skills, Technology and Online Opportunities.</p>
            <p className="footer-tagline">{siteConfig.slogan}</p>
          </div>
          <div className="col-6 col-lg-2">
            <h3>Explore</h3>
            <Link to="/about">About Us</Link>
            <Link to="/services">Services</Link>
            <Link to="/blog">Blog & Resources</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="col-6 col-lg-3">
            <h3>Services</h3>
            {services.map((service) => (
              <Link key={service.slug} to={`/services/${service.slug}`}>{service.title}</Link>
            ))}
          </div>
          <div className="col-lg-3">
            <h3>Stay informed</h3>
            {subscribed ? (
              <p className="newsletter-confirmation"><i className="bi bi-check-circle me-2"></i>Thank you for your interest.</p>
            ) : (
              <form onSubmit={handleSubmit}>
                <label className="visually-hidden" htmlFor="newsletter-email">Email address</label>
                <div className="newsletter-input">
                  <input id="newsletter-email" type="email" required placeholder="Email address" />
                  <button type="submit" aria-label="Subscribe"><i className="bi bi-arrow-right"></i></button>
                </div>
              </form>
            )}
            <div className="footer-social">
              {siteConfig.socialLinks.linkedin && <a href={siteConfig.socialLinks.linkedin} aria-label="LinkedIn"><i className="bi bi-linkedin"></i></a>}
              {siteConfig.socialLinks.facebook && <a href={siteConfig.socialLinks.facebook} aria-label="Facebook"><i className="bi bi-facebook"></i></a>}
              {siteConfig.socialLinks.instagram && <a href={siteConfig.socialLinks.instagram} aria-label="Instagram"><i className="bi bi-instagram"></i></a>}
            </div>
            {!siteConfig.email && <small className="d-block mt-3 opacity-75">Business email can be configured in environment settings.</small>}
          </div>
        </div>
        <div className="footer-bottom">
          <span>&copy; {copyrightYear} Tech With Josh. All rights reserved.</span>
          <div><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms & Conditions</Link></div>
        </div>
      </div>
    </footer>
  )
}
