import { Link } from 'react-router-dom'
import Seo from '../components/Seo'

export default function NotFound() {
  return (
    <main className="not-found">
      <Seo title="Page Not Found" description="The requested page could not be found." path="/404" />
      <span>404</span>
      <h1>We couldn't find that page.</h1>
      <p>It may have moved, or the address may be incorrect.</p>
      <Link className="btn btn-brand" to="/">Return Home</Link>
    </main>
  )
}
