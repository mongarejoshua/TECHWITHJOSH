import { useMemo, useState } from 'react'
import PageHero from '../components/PageHero'
import ArticleCard from '../components/ArticleCard'
import { articles } from '../data/articles'

export default function Blog() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const categories = ['All', ...new Set(articles.map((article) => article.category))]
  const filtered = useMemo(() => articles.filter((article) =>
    (category === 'All' || article.category === category) &&
    `${article.title} ${article.excerpt}`.toLowerCase().includes(query.toLowerCase())
  ), [query, category])

  return (
    <>
      <PageHero title="Blog & Resources" description="Sample educational articles and guides for digital skills and technology decisions." eyebrow="LEARN WITH TECH WITH JOSH" path="/blog" />
      <main className="section">
        <div className="container">
          <div className="resource-toolbar">
            <label className="search-box"><i className="bi bi-search"></i><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search resources" aria-label="Search resources" /></label>
            <div className="category-pills">
              {categories.map((item) => <button type="button" className={category === item ? 'active' : ''} onClick={() => setCategory(item)} key={item}>{item}</button>)}
            </div>
          </div>
          {filtered.length ? (
            <div className="row g-4">{filtered.map((article) => <div className="col-md-6 col-lg-4" key={article.slug}><ArticleCard article={article} /></div>)}</div>
          ) : <div className="empty-state"><i className="bi bi-search"></i><h3>No resources found</h3><p>Try another search term or category.</p></div>}
        </div>
      </main>
    </>
  )
}
