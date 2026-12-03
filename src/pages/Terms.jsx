import PageHero from '../components/PageHero'

export default function Terms() {
  return (
    <>
      <PageHero title="Terms and Conditions" description="The terms governing use of this website and general service enquiries." eyebrow="LEGAL" path="/terms" />
      <main className="section legal-page"><div className="container"><div className="legal-content"><p><strong>Terms content is a starter template and should be reviewed by a qualified professional before publication.</strong></p><h2>Website use</h2><p>Visitors may use this website for lawful information and enquiry purposes. Content is general and does not replace tailored professional advice.</p><h2>Service enquiries</h2><p>Submitting an enquiry does not create a contract or guarantee availability. Scope, pricing and delivery terms should be confirmed separately before work begins.</p><h2>Opportunity guidance</h2><p>Information about online work and digital opportunities is educational. Acceptance, employment, earnings and outcomes are not guaranteed.</p></div></div></main>
    </>
  )
}
