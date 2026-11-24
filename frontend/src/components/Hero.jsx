import { ArrowRight, MapPin, ShieldCheck, Sparkles, CheckCircle2, Trophy } from 'lucide-react'
import { useBook } from '../context/bookContext'
import meenuPortrait from '../assets/Faithfully Enhanced Portrait.png'

export default function Hero() {
  const openBook = useBook()

  return (
    <section className="hero-editorial-section" aria-label="Welcome to Pragmatic Nutrition by Meenu Balaji">
      <div className="hero-editorial-container">
        {/* Left Editorial Content Column */}
        <div className="hero-editorial-content">
          {/* Eyebrow badge */}
          <div className="hero-eyebrow-pill">
            <Sparkles size={14} className="eyebrow-icon" aria-hidden="true" />
            <span>GUT HEALTH · SPORTS NUTRITION · HOLISTIC NUTRITION</span>
          </div>

          <h1 className="hero-editorial-h1">
            Practical Nutrition for{' '}
            <span className="hero-accent-text">Gut Health</span> and{' '}
            <span className="hero-accent-text">Sports Performance</span>
          </h1>

          {/* Primary Supporting Statement */}
          <p className="hero-primary-lead">
            Evidence-led nutrition support for digestive wellness, athletic performance and sustainable everyday health.
          </p>

          {/* Secondary Statement */}
          <p className="hero-secondary-desc">
            No generic meal charts. No extreme diets. Personalised nutrition shaped around your individual needs, food preferences and goals.
          </p>

          {/* CTA Actions */}
          <div className="hero-cta-group">
            <a href="#core-areas" className="hero-primary-cta-btn">
              <span>Explore Services</span>
              <ArrowRight size={18} strokeWidth={2.25} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="hero-secondary-cta-btn"
              onClick={openBook}
            >
              Book a Consultation
            </button>
          </div>

          <p className="hero-location">
            <MapPin size={16} aria-hidden="true" />
            Vancouver, British Columbia
          </p>
        </div>

        {/* Right Editorial Portrait Presentation */}
        <div className="hero-editorial-visual">
          <div className="hero-portrait-card">
            {/* Subtle background ambient graphic frame */}
            <div className="portrait-backdrop-frame" aria-hidden="true" />
            
            {/* Meenu Balaji Portrait Frame */}
            <div className="portrait-image-wrapper">
              <img
                src={meenuPortrait}
                alt="Portrait of Meenu Balaji"
                className="portrait-main-img"
                loading="eager"
                fetchPriority="high"
              />
            </div>

            {/* Floating Editorial Practitioner Card */}
            <div className="portrait-floating-badge" aria-label="Founder credentials">
              <div className="floating-badge-icon" aria-hidden="true">
                <ShieldCheck size={18} />
              </div>
              <div className="floating-badge-text">
                <strong className="badge-name">Meenu Balaji, M.H.Sc.</strong>
                <span className="badge-role">Founder &amp; Chief Nutritionist, Pragmatic Nutrition</span>
              </div>
            </div>

            <div className="portrait-secondary-tag">
              <CheckCircle2 size={13} className="tag-check" aria-hidden="true" />
              <span>Evidence-Informed, Personalised Nutrition</span>
            </div>
          </div>
        </div>

        {/* Credentials strip: full-width row beneath both columns so nothing is cut at the fold */}
        <div className="hero-credentials-pills-grid" aria-label="Professional qualifications">
          <div className="hero-credential-pill">
            <CheckCircle2 size={16} strokeWidth={2.5} className="pill-check-icon" aria-hidden="true" />
            <span>14+ Years of Professional Nutrition Practice</span>
          </div>
          <div className="hero-credential-pill">
            <CheckCircle2 size={16} strokeWidth={2.5} className="pill-check-icon" aria-hidden="true" />
            <span>M.H.Sc Food Science &amp; Nutrition</span>
          </div>
          <div className="hero-credential-pill">
            <CheckCircle2 size={16} strokeWidth={2.5} className="pill-check-icon" aria-hidden="true" />
            <span>ICAR JRF &amp; UGC NET JRF Qualified</span>
          </div>
          <div className="hero-credential-pill">
            <CheckCircle2 size={16} strokeWidth={2.5} className="pill-check-icon" aria-hidden="true" />
            <span>Peer Reviewer, European Journal of Nutrition</span>
          </div>
        </div>

        <section className="hero-award-card" aria-labelledby="hero-award-title">
          <div className="hero-award-trophy" aria-hidden="true">
            <Trophy size={22} strokeWidth={2.2} />
          </div>
          <div className="hero-award-details">
            <h2 className="hero-award-title" id="hero-award-title">Professional Recognition</h2>
            <p className="hero-award-desc">
              Meenu Balaji received the Best Nutritionist &amp; Dietitian Award at the Realistic Awards 2026 in Chennai.
            </p>
            <a
              href="https://republicnewsindia.com/9th-edition-realistic-awards-2026-an-evening-celebrating-the-power-and-grace-of-womanhood/"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-award-link"
            >
              <span>Read Feature on Republic News India</span>
              <ArrowRight size={14} strokeWidth={2.4} aria-hidden="true" />
            </a>
          </div>
        </section>
      </div>
    </section>
  )
}
