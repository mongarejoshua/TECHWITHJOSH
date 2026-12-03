import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import ServiceCard from '../components/ServiceCard'
import ArticleCard from '../components/ArticleCard'
import CTASection from '../components/CTASection'
import { services } from '../data/services'
import { articles } from '../data/articles'

export default function Home() {
  const reasons = [
    ['bi-lightning-charge', 'Practical Technology Solutions'],
    ['bi-headset', 'Friendly Customer Support'],
    ['bi-shield-check', 'Reliable Guidance'],
    ['bi-wallet2', 'Affordable Digital Services'],
    ['bi-journal-richtext', 'Educational Resources'],
    ['bi-person-heart', 'Customer-Focused Approach'],
  ]
  const steps = [
    ['01', 'Discover', 'Tell us what you need.'],
    ['02', 'Consult', 'We identify a suitable solution.'],
    ['03', 'Deliver', 'We provide the agreed service.'],
    ['04', 'Support', 'We help with follow-up and guidance.'],
  ]

  return (
    <>
      <Seo title="Home" description="Tech With Josh provides digital skills, technology solutions and guidance for online opportunities in Kenya and internationally." path="/" />
      <main>
        <section className="hero-section">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6">
                <span className="eyebrow">YOUR DIGITAL GROWTH PARTNER</span>
                <h1>Navigate the Digital World. <span>Build Your Future.</span> Unlock Opportunities.</h1>
                <p className="hero-lead">Tech With Josh helps individuals, entrepreneurs and businesses access digital services, develop technology solutions and navigate the growing world of online opportunities.</p>
                <div className="hero-actions">
                  <Link className="btn btn-brand" to="/services">Explore Our Services <i className="bi bi-arrow-right"></i></Link>
                  <Link className="btn btn-outline-brand" to="/contact">Talk to Us</Link>
                </div>
                <div className="trust-line"><i className="bi bi-shield-check"></i> Practical guidance <span></span> Clear communication <span></span> Customer-first support</div>
              </div>
              <div className="col-lg-6">
                <div className="hero-visual" aria-label="Digital technology illustration">
                  <div className="globe-ring"></div>
                  <div className="connection-dot dot-one"></div><div className="connection-dot dot-two"></div><div className="connection-dot dot-three"></div>
                  <div className="laptop">
                    <div className="laptop-screen">
                      <div className="browser-bar"><i></i><i></i><i></i></div>
                      <div className="screen-content">
                        <div className="screen-sidebar"></div>
                        <div className="screen-main"><b></b><span></span><span></span><span></span></div>
                      </div>
                    </div>
                    <div className="laptop-base"></div>
                  </div>
                  <div className="float-card card-skills"><i className="bi bi-stars"></i><div><b>Digital Skills</b><small>Learn & grow</small></div></div>
                  <div className="float-card card-growth"><i className="bi bi-graph-up-arrow"></i><div><b>Growth</b><small>Build with purpose</small></div></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-heading text-center mx-auto">
              <span className="eyebrow">WHAT WE OFFER</span>
              <h2>Everything You Need to Navigate the Digital World</h2>
              <p>Focused digital services, useful learning and informed guidance in one place.</p>
            </div>
            <div className="row g-4">
              {services.map((service) => <div className="col-md-6 col-xl-4" key={service.slug}><ServiceCard service={service} /></div>)}
            </div>
          </div>
        </section>

        <section className="section section-tinted">
          <div className="container">
            <div className="row align-items-center gy-5">
              <div className="col-lg-5">
                <span className="eyebrow">WHY TECH WITH JOSH</span>
                <h2>Professional guidance built around your goals.</h2>
                <p className="section-copy">We combine approachable support with practical technology knowledge to help you make informed decisions and take your next step confidently.</p>
                <Link className="text-link" to="/about">Meet Tech With Josh <i className="bi bi-arrow-right"></i></Link>
              </div>
              <div className="col-lg-7">
                <div className="row g-3">
                  {reasons.map(([icon, title]) => (
                    <div className="col-sm-6" key={title}>
                      <div className="reason-card"><i className={`bi ${icon}`}></i><span>{title}</span></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <div className="section-heading text-center mx-auto"><span className="eyebrow">HOW WE WORK</span><h2>A clear path from idea to action</h2></div>
            <div className="process-grid">
              {steps.map(([number, title, copy]) => (
                <div className="process-step" key={number}><span>{number}</span><h3>{title}</h3><p>{copy}</p></div>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-tinted">
          <div className="container">
            <div className="d-flex justify-content-between align-items-end mb-4">
              <div><span className="eyebrow">FEATURED RESOURCES</span><h2>Useful ideas for the digital journey</h2></div>
              <Link className="text-link d-none d-md-inline" to="/blog">View all articles <i className="bi bi-arrow-right"></i></Link>
            </div>
            <div className="row g-4">{articles.slice(0, 3).map((article) => <div className="col-lg-4" key={article.slug}><ArticleCard article={article} /></div>)}</div>
          </div>
        </section>
        <CTASection />
      </main>
    </>
  )
}
