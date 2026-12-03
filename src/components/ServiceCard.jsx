import { Link } from 'react-router-dom'

export default function ServiceCard({ service }) {
  return (
    <article className="service-card h-100">
      <div className="service-icon"><i className={`bi ${service.icon}`}></i></div>
      <h3>{service.title}</h3>
      <p>{service.short}</p>
      <Link to={`/services/${service.slug}`} className="text-link">Learn More <i className="bi bi-arrow-right"></i></Link>
    </article>
  )
}
