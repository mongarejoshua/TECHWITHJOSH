import { Link, useParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import CTASection from '../components/CTASection'
import { services } from '../data/services'
import { siteConfig } from '../config/siteConfig'
import NotFound from './NotFound'

const details = {
  'web-development': {
    eyebrow: 'WEB DEVELOPMENT', intro: 'Professional digital foundations that present your brand clearly and work smoothly across devices.',
    items: ['Business websites', 'Personal portfolios', 'E-commerce websites', 'Landing pages', 'WordPress development', 'React development', 'Website redesign', 'Website maintenance', 'Website deployment'],
    cta: 'Get a Website Quote', disclaimer: null,
  },
  'ai-training': {
    eyebrow: 'AI TRAINING & ONLINE WORK', intro: 'Practical preparation and education for AI training projects and remote online work.',
    items: ['Understanding AI training platforms', 'Data annotation', 'Transcription opportunities', 'Application guidance', 'Interview preparation', 'Assessment preparation', 'Remote work guidance', 'Understanding project instructions'],
    cta: 'Book a Consultation', disclaimer: 'Platform acceptance, project availability and employment are never guaranteed. Always review platform terms and eligibility requirements.',
  },
  'online-income': {
    eyebrow: 'ONLINE INCOME OPPORTUNITIES', intro: 'Explore digital income paths with careful research, realistic expectations and responsible guidance.',
    items: ['Freelancing', 'AI training', 'Remote work', 'Online surveys', 'Affiliate marketing', 'Digital products', 'Content creation', 'Virtual assistance'],
    cta: 'Discuss an Opportunity', disclaimer: 'Legitimate opportunities do not guarantee earnings. Income varies by role, skills, effort, location and market conditions.',
  },
  'proxy-solutions': {
    eyebrow: 'PROXY & CONNECTIVITY', intro: 'Educational guidance for understanding proxy types, responsible use and secure configuration.',
    items: ['Residential proxies', 'Datacenter proxies', 'ISP proxies', 'Mobile proxies', 'SOCKS5', 'HTTP and HTTPS proxies', 'Proxy configuration guidance', 'Privacy and security education'],
    cta: 'Ask for Guidance', disclaimer: 'Tech With Josh provides guidance and may help with configuration. We do not claim to operate a proxy network unless separately confirmed.',
  },
  'digital-writing': {
    eyebrow: 'DIGITAL WRITING', intro: 'Professional, readable writing that communicates your experience and strengthens your brand.',
    items: ['CV writing', 'Cover letters', 'LinkedIn optimization', 'Professional biographies', 'Business proposals', 'Website content', 'Articles and blogs', 'Editing and proofreading', 'Technical documentation'],
    cta: 'Request a Writing Quote', disclaimer: null,
  },
  'software-alternatives': {
    eyebrow: 'SOFTWARE ALTERNATIVES', intro: 'Find practical software options that fit your workflow, budget and technical needs.',
    items: ['Free software alternatives', 'Open-source software', 'Productivity applications', 'Design tools', 'AI tools', 'Development tools', 'Business applications', 'Educational software'],
    cta: 'Request a Recommendation', disclaimer: null,
  },
}

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = services.find((item) => item.slug === slug)
  const detail = details[slug]
  if (!service || !detail) return <NotFound />

  const whatsapp = siteConfig.whatsappNumber
    ? `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(`Hello Tech With Josh. I am interested in ${service.title}. Could you please provide more information?`)}`
    : null

  return (
    <>
      <PageHero title={service.title} description={detail.intro} eyebrow={detail.eyebrow} path={`/services/${slug}`} />
      <main className="section">
        <div className="container">
          <div className="row gy-5">
            <div className="col-lg-8">
              <span className="eyebrow">WHAT'S INCLUDED</span>
              <h2>Explore our support areas</h2>
              <div className="service-list-grid">
                {detail.items.map((item) => <div className="service-list-item" key={item}><i className="bi bi-check2-circle"></i><span>{item}</span></div>)}
              </div>
              {detail.disclaimer && <div className="disclaimer-box"><i className="bi bi-info-circle"></i><p>{detail.disclaimer}</p></div>}
              {slug === 'proxy-solutions' && (
                <div className="comparison-wrap">
                  <h3 className="mt-5 mb-3">Proxy comparison overview</h3>
                  <div className="table-responsive"><table className="table comparison-table"><thead><tr><th>Type</th><th>Typical use</th><th>General consideration</th></tr></thead><tbody>
                    <tr><td>Residential</td><td>Location-sensitive browsing</td><td>Often higher cost and availability limits</td></tr>
                    <tr><td>Datacenter</td><td>General high-volume tasks</td><td>May have different detection profiles</td></tr>
                    <tr><td>ISP</td><td>Stable identity use</td><td>Combines provider characteristics</td></tr>
                    <tr><td>Mobile</td><td>Mobile network environments</td><td>Typically limited bandwidth and higher cost</td></tr>
                  </tbody></table></div>
                </div>
              )}
            </div>
            <aside className="col-lg-4">
              <div className="enquiry-card">
                <div className="enquiry-icon"><i className={`bi ${service.icon}`}></i></div>
                <h3>Ready to discuss this service?</h3>
                <p>Share your requirements and we will help you identify the next step.</p>
                <Link className="btn btn-brand w-100" to="/quote">Request a Quote</Link>
                {whatsapp && <a className="btn btn-outline-brand w-100 mt-2" href={whatsapp} target="_blank" rel="noreferrer"><i className="bi bi-whatsapp me-2"></i>WhatsApp Us</a>}
              </div>
            </aside>
          </div>
        </div>
      </main>
      <CTASection compact />
    </>
  )
}
