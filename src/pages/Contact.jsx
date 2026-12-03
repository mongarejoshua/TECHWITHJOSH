import { useState } from 'react'
import PageHero from '../components/PageHero'
import { siteConfig } from '../config/siteConfig'

export default function Contact() {
  const [values, setValues] = useState({ name: '', email: '', phone: '', country: '', service: '', budget: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const update = (event) => setValues({ ...values, [event.target.name]: event.target.value })
  const validate = () => {
    const next = {}
    if (!values.name.trim()) next.name = 'Please enter your full name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) next.email = 'Please enter a valid email address.'
    if (!values.service) next.service = 'Please select a service.'
    if (!values.message.trim()) next.message = 'Please describe how we can help.'
    setErrors(next)
    return Object.keys(next).length === 0
  }
  const submit = async (event) => {
    event.preventDefault()
    if (!validate()) return
    if (!siteConfig.formEndpoint) {
      setErrors({ form: 'The enquiry form is ready but a form service endpoint has not been configured.' })
      return
    }
    setSubmitting(true)
    try {
      const response = await fetch(siteConfig.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values) })
      if (!response.ok) throw new Error('Submission failed')
      setSubmitted(true)
    } catch {
      setErrors({ form: 'We could not submit your enquiry. Please try again or use a direct contact option.' })
    } finally {
      setSubmitting(false)
    }
  }

  const whatsapp = siteConfig.whatsappNumber ? `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent('Hello Tech With Josh. I am interested in your services. Could you please provide more information?')}` : null

  return (
    <>
      <PageHero title="Contact Us" description="Tell us what you need and let us help you identify a practical next step." eyebrow="GET IN TOUCH" path="/contact" />
      <main className="section">
        <div className="container">
          <div className="row gy-5">
            <div className="col-lg-7">
              {submitted ? (
                <div className="form-success"><i className="bi bi-check-circle"></i><h2>Enquiry submitted</h2><p>Thank you. Your information has been sent through the configured form service.</p></div>
              ) : (
                <form className="contact-form" onSubmit={submit} noValidate>
                  {errors.form && <div className="form-alert"><i className="bi bi-exclamation-circle"></i>{errors.form}</div>}
                  <div className="row g-3">
                    <div className="col-md-6"><label>Full name *</label><input name="name" value={values.name} onChange={update} className={errors.name ? 'is-invalid' : ''} /><small>{errors.name}</small></div>
                    <div className="col-md-6"><label>Email address *</label><input type="email" name="email" value={values.email} onChange={update} className={errors.email ? 'is-invalid' : ''} /><small>{errors.email}</small></div>
                    <div className="col-md-6"><label>Phone number</label><input name="phone" value={values.phone} onChange={update} /></div>
                    <div className="col-md-6"><label>Country</label><input name="country" value={values.country} onChange={update} /></div>
                    <div className="col-md-6"><label>Service required *</label><select name="service" value={values.service} onChange={update} className={errors.service ? 'is-invalid' : ''}><option value="">Select a service</option><option>Web Development</option><option>AI Training Guidance</option><option>Online Income Guidance</option><option>Proxy & Connectivity</option><option>Digital Writing</option><option>Software Alternatives</option></select><small>{errors.service}</small></div>
                    <div className="col-md-6"><label>Budget range</label><select name="budget" value={values.budget} onChange={update}><option value="">Select a range</option><option>Not sure yet</option><option>Small project</option><option>Medium project</option><option>Large project</option></select></div>
                    <div className="col-12"><label>Project description *</label><textarea name="message" rows="5" value={values.message} onChange={update} className={errors.message ? 'is-invalid' : ''}></textarea><small>{errors.message}</small></div>
                    <div className="col-12"><button className="btn btn-brand" disabled={submitting}>{submitting ? 'Submitting...' : 'Send Enquiry'} <i className="bi bi-arrow-right"></i></button></div>
                  </div>
                </form>
              )}
            </div>
            <aside className="col-lg-5">
              <div className="contact-panel">
                <h2>Direct contact</h2>
                {whatsapp ? <a href={whatsapp} target="_blank" rel="noreferrer"><i className="bi bi-whatsapp"></i><div><b>WhatsApp</b><span>Start a conversation</span></div></a> : <div className="contact-placeholder"><i className="bi bi-whatsapp"></i><div><b>WhatsApp</b><span>Configure VITE_WHATSAPP_NUMBER</span></div></div>}
                {siteConfig.email ? <a href={`mailto:${siteConfig.email}`}><i className="bi bi-envelope"></i><div><b>Email</b><span>{siteConfig.email}</span></div></a> : <div className="contact-placeholder"><i className="bi bi-envelope"></i><div><b>Email</b><span>Configure VITE_BUSINESS_EMAIL</span></div></div>}
                <div className="contact-placeholder"><i className="bi bi-clock"></i><div><b>Response time</b><span>Varies by enquiry and availability</span></div></div>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </>
  )
}
