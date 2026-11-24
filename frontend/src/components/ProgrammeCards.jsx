import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { useBook } from '../context/bookContext'

export default function ProgrammeCards({ programmes }) {
  const openBook = useBook()

  return (
    <div className="gut-programs-grid programme-cards">
      {programmes.map((programme) => (
        <article className="gut-program-card" key={programme.title}>
          <h3 className="program-title">{programme.title}</h3>
          <div className="program-price-box">
            <span className="price-number">{programme.price}</span>
            <span className="price-duration">{programme.duration}</span>
          </div>

          <div className="program-features-list">
            <strong className="features-head">What is included:</strong>
            <ul>
              {programme.features.map((feature) => (
                <li key={feature}>
                  <CheckCircle2 size={16} className="feature-check" aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="program-action">
            <button
              type="button"
              className="program-select-btn"
              onClick={openBook}
            >
              <span>Discuss this plan</span>
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </article>
      ))}
    </div>
  )
}
