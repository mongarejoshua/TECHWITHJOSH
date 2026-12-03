import PageHero from '../components/PageHero'
import ServiceCard from '../components/ServiceCard'
import CTASection from '../components/CTASection'
import { services } from '../data/services'

export default function Services() {
  return (
    <>
      <PageHero title="Our Digital Services" description="Explore practical technology, guidance and digital solutions for your next step." eyebrow="SOLUTIONS" path="/services" />
      <main className="section">
        <div className="container">
          <div className="row g-4">
            {services.map((service) => <div className="col-md-6 col-xl-4" key={service.slug}><ServiceCard service={service} /></div>)}
          </div>
        </div>
      </main>
      <CTASection compact />
    </>
  )
}
