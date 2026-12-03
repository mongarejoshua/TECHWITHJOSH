import { Link } from 'react-router-dom'

export default function CTASection({ compact = false }) {
  return (
    <section className={`cta-section ${compact ? 'compact' : ''}`}>
      <div className="container">
        <div className="cta-panel">
          <div>
            <span className="eyebrow light">START YOUR NEXT STEP</span>
            <h2>Ready to Take Your Digital Journey Further?</h2>
            <p>Whether you need a website, technology guidance or help navigating online opportunities, Tech With Josh is ready to help.</p>
          </div>
          <div className="cta-actions">
            <Link className="btn btn-brand" to="/quote">Get Started</Link>
            <Link className="btn btn-outline-light" to="/contact">Contact Us</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
