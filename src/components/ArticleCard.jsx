import { Link } from 'react-router-dom'

export default function ArticleCard({ article }) {
  return (
    <article className="article-card h-100">
      <div className="article-visual"><i className="bi bi-layout-text-window-reverse"></i></div>
      <div className="article-body">
        <div className="article-meta"><span>{article.category}</span><span>{article.readingTime}</span></div>
        <h3><Link to={`/blog/${article.slug}`}>{article.title}</Link></h3>
        <p>{article.excerpt}</p>
        <Link className="text-link" to={`/blog/${article.slug}`}>Read Article <i className="bi bi-arrow-right"></i></Link>
      </div>
    </article>
  )
}
