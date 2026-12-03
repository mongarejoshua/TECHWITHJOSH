import PageHero from '../components/PageHero'

export default function PrivacyPolicy() {
  return (
    <>
      <PageHero title="Privacy Policy" description="How Tech With Josh handles information provided through this website." eyebrow="LEGAL" path="/privacy" />
      <main className="section legal-page"><div className="container"><div className="legal-content"><p><strong>Privacy policy content is a website template and should be reviewed by a qualified professional before publication.</strong></p><h2>Information you provide</h2><p>Information submitted through configured forms may include contact details and project information. This data should be handled according to the final privacy practices of the company and form service.</p><h2>Website configuration</h2><p>Do not collect or process personal information until the form endpoint, retention policy and applicable legal requirements have been properly configured.</p><h2>Cookies and analytics</h2><p>No analytics implementation is enabled by default. Any future analytics or tracking tools should use a consent and disclosure approach appropriate for the applicable jurisdiction.</p></div></div></main>
    </>
  )
}
