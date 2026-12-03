import { siteConfig } from '../config/siteConfig'

export default function WhatsAppButton() {
  if (!siteConfig.whatsappNumber) return null
  const message = encodeURIComponent('Hello Tech With Josh. I am interested in your services. Could you please provide more information?')
  return (
    <a className="whatsapp-float" href={`https://wa.me/${siteConfig.whatsappNumber}?text=${message}`}
      target="_blank" rel="noreferrer" aria-label="Contact Tech With Josh on WhatsApp">
      <i className="bi bi-whatsapp"></i>
    </a>
  )
}
