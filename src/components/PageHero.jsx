import Seo from './Seo'

export default function PageHero({ title, description, eyebrow = 'TECH WITH JOSH', path = '' }) {
  return (
    <>
      <Seo title={title} description={description} path={path} />
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
      </section>
    </>
  )
}
