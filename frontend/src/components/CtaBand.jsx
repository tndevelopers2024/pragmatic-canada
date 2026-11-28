import { Mail, ArrowRight, ShieldCheck } from 'lucide-react'
import { useBook } from '../context/bookContext'
import { emailLink } from '../data/site'
import Section from './Section'

export default function CtaBand({
  eyebrow = 'START YOUR JOURNEY',
  headline = 'Start With A Plan',
  headlineHighlight = 'Built Around You.',
  title, // fallback backward-compatibility
  text = 'Personalised care, evidence-led protocols, and expert guidance designed around your goals.',
  primaryCtaText = 'Book Your Free Discovery Call',
  secondaryCtaText = 'Email Meenu',
  trustStatement = 'Personalised care • Evidence-led • Available globally'
}) {
  const openBook = useBook()

  // Allow split headline or single title string
  const line1 = title || headline
  const line2 = title ? null : headlineHighlight

  return (
    <Section width="wide" bg="none" className="clinical-cta-section-wrapper">
      <div className="clinical-cta-panel">
        {/* Ambient atmospheric gradients */}
        <div className="clinical-cta-glow-top" aria-hidden="true" />
        <div className="clinical-cta-glow-bottom" aria-hidden="true" />

        <div className="clinical-cta-grid">
          {/* LEFT COLUMN: Editorial Narrative & Action Triggers */}
          <div className="clinical-cta-left">
            {eyebrow && (
              <div className="clinical-cta-eyebrow-wrap">
                <span className="clinical-cta-eyebrow-dot" aria-hidden="true" />
                <span className="clinical-cta-eyebrow">{eyebrow}</span>
              </div>
            )}

            <h2 className="clinical-cta-headline">
              <span className="headline-line-1">{line1}</span>
              {line2 && <span className="headline-line-2">{line2}</span>}
            </h2>

            <p className="clinical-cta-desc">{text}</p>

            <div className="clinical-cta-actions">
              <button
                type="button"
                className="clinical-btn-primary"
                onClick={openBook}
                aria-label={primaryCtaText}
              >
                <span>{primaryCtaText}</span>
                <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" className="cta-arrow-icon" />
              </button>

              {secondaryCtaText && (
                <a
                  className="clinical-btn-secondary"
                  href={emailLink('Hi Meenu, I would like to explore your nutrition consultation programs.')}
                  aria-label={secondaryCtaText}
                >
                  <Mail size={17} aria-hidden="true" />
                  <span>{secondaryCtaText}</span>
                </a>
              )}
            </div>

            {trustStatement && (
              <div className="clinical-cta-trust-strip">
                <ShieldCheck size={14} strokeWidth={2.2} className="trust-shield-icon" aria-hidden="true" />
                <span>{trustStatement}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Section>
  )
}
