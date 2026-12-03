import PageHero from '../components/PageHero'
import CTASection from '../components/CTASection'

export default function About() {
  return (
    <>
      <PageHero title="About Tech With Josh" description="We make digital technology and online opportunities easier to understand." eyebrow="WHO WE ARE" path="/about" />
      <main className="section">
        <div className="container">
          <div className="row align-items-center gy-5">
            <div className="col-lg-6">
              <div className="about-visual"><i className="bi bi-compass"></i><div className="orbit orbit-a"></div><div className="orbit orbit-b"></div></div>
            </div>
            <div className="col-lg-6">
              <span className="eyebrow">OUR PURPOSE</span>
              <h2>Your gateway to digital skills, technology and opportunity.</h2>
              <p className="section-copy">Tech With Josh is a digital services company focused on helping people and businesses navigate a fast-changing technology environment. We provide practical support across web development, digital writing, online work guidance and software selection.</p>
              <p>Our approach is friendly, informed and customer-focused. We explain options clearly, respect individual goals and help clients choose solutions that make sense for their needs.</p>
            </div>
          </div>
          <div className="row g-4 mt-5">
            {[
              ['bi-lightbulb', 'Our Vision', 'To make useful digital knowledge and technology guidance accessible to more people across Kenya, Africa and internationally.'],
              ['bi-bullseye', 'Our Mission', 'To provide practical, approachable and reliable support that helps clients build skills and move forward with confidence.'],
              ['bi-heart', 'Our Values', 'Clarity, trust, education, accessibility and responsible guidance shape every interaction.'],
            ].map(([icon, title, copy]) => (
              <div className="col-lg-4" key={title}><div className="value-card"><i className={`bi ${icon}`}></i><h3>{title}</h3><p>{copy}</p></div></div>
            ))}
          </div>
        </div>
      </main>
      <CTASection compact />
    </>
  )
}
