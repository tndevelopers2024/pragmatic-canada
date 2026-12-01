import { Link } from 'react-router-dom'
import { ChevronRight, HeartHandshake } from 'lucide-react'
import bgImage from '../assets/thoughtful-nutrition-bg.jpg'

const THOUGHTFUL_PARAGRAPHS = [
  'I believe good nutrition starts with understanding the person, not simply looking at a list of foods or handing out a meal plan.',
  'People have different food preferences, health histories, routines, stress levels, sleep patterns and nutritional needs. Even when two people have similar concerns, the factors influencing their food choices and responses may be quite different.',
  'My work involves understanding these differences and translating nutrition science into practical recommendations that make sense for the individual.',
  'I also believe that nutrition advice should be proportionate. Not every concern requires an elaborate protocol, a long list of supplements or multiple interventions. Recommendations should have a clear purpose, be supported by appropriate evidence and fit the person\'s circumstances.',
  'The aim is to make informed changes that people can understand, follow and adapt over time.'
]

export default function ThoughtfulNutrition() {
  return (
    <section
      className="thoughtful-nutrition-section"
      id="thoughtful-nutrition"
      aria-label="A Thoughtful, Individualised Approach to Nutrition"
    >
      <div className="thoughtful-nutrition-bg-wrap" aria-hidden="true">
        <img
          src={bgImage}
          alt=""
          className="thoughtful-nutrition-bg-img"
          loading="lazy"
        />
        <div className="thoughtful-nutrition-overlay" />
      </div>

      <div className="thoughtful-nutrition-container">
        <div className="thoughtful-nutrition-card">
          
          {/* Eyebrow & Main Heading */}
          <div className="thoughtful-nutrition-header">
            <span className="thoughtful-eyebrow">
              <HeartHandshake size={15} className="thoughtful-eyebrow-icon" />
              <span>EMPATHETIC, EVIDENCE-FIRST CARE</span>
            </span>
            <h2 className="thoughtful-title">
              A Thoughtful, Individualised Approach to Nutrition
            </h2>
          </div>

          {/* Golden Pill CTA Button */}
          <div className="thoughtful-cta-row">
            <Link
              to="/programs-pricing"
              className="thoughtful-programs-btn"
              aria-label="Explore our Programs"
            >
              <span>Explore our Programs</span>
              <ChevronRight size={18} strokeWidth={2.5} className="btn-arrow-icon" />
            </Link>
          </div>

          {/* Dotted Divider */}
          <div className="thoughtful-nutrition-divider" aria-hidden="true" />

          {/* Body Paragraphs */}
          <div className="thoughtful-body">
            {THOUGHTFUL_PARAGRAPHS.map((p, idx) => (
              <p
                key={idx}
                className={idx === 0 ? 'thoughtful-body-lead' : 'thoughtful-body-text'}
              >
                {p}
              </p>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
