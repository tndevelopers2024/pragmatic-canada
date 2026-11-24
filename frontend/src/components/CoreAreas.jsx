import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { CORE_AREAS } from '../data/site'
import Section from './Section'
import gutImg from '../assets/Gut-health.avif'
import sportsImg from '../assets/sports-nutrotionist.avif'

const AREA_BG_IMAGES = {
  'gut-health': gutImg,
  'sports-nutrition': sportsImg
}

export default function CoreAreas() {
  return (
    <Section
      id="core-areas"
      width="wide"
      bg="lime"
      eyebrow="CLINICAL PILLARS"
      title="Two Core Areas of Gut & Sports Nutrition"
      className="core-disciplines-section"
    >
      <div className="section-divider-row" aria-hidden="true">
        <span className="divider-label">GUT DIGESTION.</span>
        <span className="divider-line" />
        <span className="divider-label">ATHLETIC FUELLING.</span>
      </div>

      <div className="core-case-studies-grid">
        {CORE_AREAS.map((area) => (
          <article key={area.id} className="core-case-study-card">
            <div className="case-study-visual-frame">
              <img
                src={AREA_BG_IMAGES[area.id]}
                alt=""
                className="case-study-img"
                loading="lazy"
              />
            </div>

            <div className="case-study-content-wrapper">
              <h3 className="case-study-title">{area.title}</h3>
              <p className="case-study-desc">{area.desc}</p>

              <div className="case-study-topics">
                <p>Explore</p>
                <ul>
                  {area.topics.map((topic) => <li key={topic}>{topic}</li>)}
                </ul>
              </div>

              <div className="case-study-action-row">
                <Link to={area.to} className="case-study-cta-btn">
                  <span>{area.linkText}</span>
                  <span className="cta-icon-circle" aria-hidden="true">
                    <ArrowRight size={15} strokeWidth={2.4} />
                  </span>
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  )
}
