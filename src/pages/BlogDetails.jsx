import { Link, useParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import ArticleCard from '../components/ArticleCard'
import NotFound from './NotFound'
import { articles } from '../data/articles'

export default function BlogDetails() {
  const { slug } = useParams()
  const article = articles.find((item) => item.slug === slug)
  if (!article) return <NotFound />
  const related = articles.filter((item) => item.slug !== slug).slice(0, 3)

  return (
    <>
      <PageHero title={article.title} description={article.excerpt} eyebrow={`${article.category} • SAMPLE CONTENT`} path={`/blog/${slug}`} />
      <main className="section article-page">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="article-content">
                <div className="article-details-meta"><span><i className="bi bi-calendar3"></i>{article.date}</span><span><i className="bi bi-clock"></i>{article.readingTime}</span></div>
                <div className="sample-note"><strong>Sample article:</strong> This resource is a clearly identified starter article for the Tech With Josh blog. Final editorial facts and publication details should be reviewed before launch.</div>
                <h2>An informed starting point</h2>
                <p>Making sound technology decisions starts with understanding the options, the intended use and the potential limitations. Treat this article as an overview rather than a guarantee or definitive recommendation.</p>
                <h2>What to consider</h2>
                <p>Assess your goals, technical confidence, budget and the level of support you need. Where tools or platforms are involved, review their current terms, privacy practices and eligibility requirements directly before use.</p>
                <h2>Take a practical next step</h2>
                <p>Document your requirements, compare credible options and speak with a suitable professional before making a high-impact decision.</p>
                <div className="share-row"><span>Share this resource</span><a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`} target="_blank" rel="noreferrer" aria-label="Share on LinkedIn"><i className="bi bi-linkedin"></i></a><a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`} target="_blank" rel="noreferrer" aria-label="Share on Facebook"><i className="bi bi-facebook"></i></a></div>
              </div>
            </div>
          </div>
          <div className="mt-5 pt-3"><div className="d-flex justify-content-between align-items-end mb-4"><h2>Related articles</h2><Link className="text-link" to="/blog">View all <i className="bi bi-arrow-right"></i></Link></div><div className="row g-4">{related.map((item) => <div className="col-lg-4" key={item.slug}><ArticleCard article={item} /></div>)}</div></div>
        </div>
      </main>
    </>
  )
}
