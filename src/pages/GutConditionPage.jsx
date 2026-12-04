import { useState } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import {
  Mail,
  CheckCircle2,
  ArrowRight,
  Activity,
  ChevronRight,
  ChevronDown,
  ChevronUp
} from 'lucide-react'
import { useSeo } from '../components/Seo'
import Section from '../components/Section'
import CtaBand from '../components/CtaBand'
import { useBook } from '../context/bookContext'
import { emailLink } from '../data/site'
import {
  SUB_PAGES_DATA,
  THREE_PHASE_ROADMAP
} from '../data/gutHealthData'

export default function GutConditionPage({ conditionSlug }) {
  const params = useParams()
  const slug = conditionSlug || params.slug
  const condition = SUB_PAGES_DATA[slug]

  useSeo(condition?.metaTitle || 'Gut Health', condition?.metaDesc || 'Gut health protocol')

  const openBook = useBook()
  const [activeFaq, setActiveFaq] = useState(0)

  if (!condition) {
    return <Navigate to="/gut-health" replace />
  }

  // Get sibling conditions for cross-navigation
  const siblingSlugs = Object.keys(SUB_PAGES_DATA).filter((s) => s !== slug)
  const isIbs = slug === 'ibs-bloating'
  const { nutritionJourney } = condition

  return (
    <div className="gut-condition-page-container">
      {/* 1. HERO SECTION */}
      <header className="gut-condition-hero">
        <div className="sec-wide condition-hero-inner">
          <nav className="breadcrumbs-nav" aria-label="Breadcrumbs">
            <Link to="/" className="breadcrumb-link">Home</Link>
            <ChevronRight size={13} strokeWidth={2} className="breadcrumb-separator" aria-hidden="true" />
            <Link to="/gut-health" className="breadcrumb-link">Gut Health</Link>
            <ChevronRight size={13} strokeWidth={2} className="breadcrumb-separator" aria-hidden="true" />
            <span className="breadcrumb-current" aria-current="page">{condition.heroBadge}</span>
          </nav>

          <div className="condition-hero-grid">
            <div className="condition-hero-content">
              <div className="condition-badge-wrap">
                <span className="condition-badge-dot" aria-hidden="true" />
                <span className="condition-badge-text">{condition.heroBadge}</span>
              </div>

              <h1 className="condition-hero-title">{condition.heroTitle || condition.title}</h1>
              {condition.heroParagraphs ? (
                <>
                  {(condition.heroSubtitle || condition.headline) && (
                    <p className="condition-hero-subtitle">{condition.heroSubtitle || condition.headline}</p>
                  )}
                  <div className="condition-hero-intro-group">
                    {condition.heroParagraphs.map((paragraph, idx) => (
                      <p key={idx} className="gut-hero-intro condition-hero-intro">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </>
              ) : (
                <p className="condition-hero-subtitle">{condition.heroSubtitle || condition.subtitle}</p>
              )}

              <div className="condition-hero-actions">
                <button
                  type="button"
                  className="clinical-btn-primary"
                  onClick={openBook}
                >
                  <span>{condition.heroPrimaryCtaText || 'Book Free Discovery Call'}</span>
                  <ArrowRight size={18} strokeWidth={2.5} className="btn-arrow-icon" />
                </button>

                {condition.showHeroSecondaryActions !== false && (
                  <>
                    <Link to="/gut-health-checker" className="gut-hero-secondary-btn">
                      <span>Check Your Gut Score</span>
                      <Activity size={16} strokeWidth={2} />
                    </Link>

                    <a
                      href={emailLink(
                        condition.emailBody ||
                        (isIbs
                          ? `Hi Meenu, I would like to discuss nutrition guidance for ${condition.title}.`
                          : `Hi Meenu, I want to discuss a clinical plan for ${condition.title}.`)
                      )}
                      className="gut-hero-wa-btn"
                    >
                      <Mail size={18} aria-hidden="true" />
                      <span>Email Meenu</span>
                    </a>
                  </>
                )}
              </div>

              <div className="condition-trust-strip">
                {(condition.trustItems || [
                  '14+ Years Clinical Experience',
                  'Food-First Indian Nutrition',
                  'No Extreme Elimination'
                ]).map((item) => (
                  <div className="trust-item" key={item}>
                    <CheckCircle2 size={16} className="text-leaf" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="condition-hero-visual">
              <div className="condition-hero-media-card">
                <img
                  src={condition.heroImage || '/images/heroes/stock/ibs-bloating.jpg'}
                  alt={condition.heroImageAlt || condition.title}
                  className="condition-hero-img"
                  loading="eager"
                />
                <div className="condition-hero-media-caption">
                  <CheckCircle2 size={15} className="text-leaf" aria-hidden="true" />
                  <span>{condition.heroImageCaption || 'Food-First Indian Gut Protocol'}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 2. FACTORS INFLUENCING DIGESTIVE COMFORT */}
      <Section width="wide" bg="base" className="condition-root-causes-section">
        <div className="gut-section-header">
          <span className="gut-sec-eyebrow">{condition.causesEyebrow || 'DIGESTIVE WELLNESS'}</span>
          <h2 className="gut-sec-title">{condition.causesTitle || 'Factors That Can Affect Digestive Comfort'}</h2>
          <p className="gut-sec-subtitle">
            {condition.causesSubtitle || 'Several factors may affect digestive comfort. Discuss persistent symptoms with a qualified healthcare professional.'}
          </p>
        </div>

        {condition.causesImage && (
          <div className="condition-causes-media-card">
            <img
              src={condition.causesImage}
              alt={condition.causesImageAlt || condition.causesTitle || 'Understanding Food Choices and Digestive Comfort'}
              className="condition-causes-img"
              loading="lazy"
            />
          </div>
        )}

        <div className="condition-causes-grid">
          {condition.rootCauses.map((cause, idx) => (
            <div key={idx} className="cause-card">
              <div className="cause-card-num">0{idx + 1}</div>
              <h3 className="cause-title">{cause.title}</h3>
              <div>
                {Array.isArray(cause.desc) ? (
                  cause.desc.map((p, pIdx) => (
                    <p key={pIdx} className="cause-desc" style={pIdx > 0 ? { marginTop: 10 } : undefined}>
                      {p}
                    </p>
                  ))
                ) : (
                  <p className="cause-desc">{cause.desc}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 3. THE FOOD-FIRST INDIAN PROTOCOL */}
      <Section width="wide" bg="alt" className="condition-protocol-section">
        <div className="gut-section-header">
          <span className="gut-sec-eyebrow">{condition.protocolEyebrow || 'EVIDENCE-INFORMED NUTRITION'}</span>
          <h2 className="gut-sec-title">{condition.protocolTitle || 'Food-First Nutrition Guidance'}</h2>
          <p className="gut-sec-subtitle">
            {condition.protocolSubtitle || 'We modify your home cooking methods, spice ratios, and meal timing to soothe your gut while keeping meals satisfying and culturally familiar.'}
          </p>
        </div>

        {condition.protocolImage && (
          <div className="condition-causes-media-card condition-protocol-media-card">
            <img
              src={condition.protocolImage}
              alt={condition.protocolImageAlt || condition.protocolTitle || 'Food-First Nutrition Guidance'}
              className="condition-causes-img"
              loading="lazy"
            />
          </div>
        )}

        <div className={`protocol-steps-grid${condition.protocolPoints.length === 4 ? ' protocol-steps-grid-4' : ''}`}>
          {condition.protocolPoints.map((pt, i) => (
            <article key={i} className={`protocol-step-card${pt.image ? ' has-protocol-image' : ''}`}>
              {pt.image && (
                <div className="protocol-step-visual-frame">
                  <img
                    src={pt.image}
                    alt={pt.imageAlt || pt.title}
                    className="protocol-step-img"
                    style={pt.imagePosition ? { objectPosition: pt.imagePosition } : undefined}
                    loading="lazy"
                  />
                </div>
              )}
              <div className="protocol-step-content">
                <div className="step-badge">{pt.badge || `Step ${pt.step}`}</div>
                <h3 className="step-title">{pt.title}</h3>
                <p className="step-desc">{pt.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>

      {/* 4. 3-PHASE RECOVERY ROADMAP */}
      {!nutritionJourney ? (
        <Section width="wide" bg="base" className="condition-roadmap-section">
          <div className="gut-section-header">
            <span className="gut-sec-eyebrow">{condition.roadmapEyebrow || 'YOUR NUTRITION JOURNEY'}</span>
            <h2 className="gut-sec-title">{condition.roadmapTitle || 'A Progressive Approach to Digestive Wellness'}</h2>
            <p className="gut-sec-subtitle">
              {condition.roadmapSubtitle || 'Nutrition needs and symptom patterns vary. These stages describe possible areas of nutritional support, not a guaranteed treatment or recovery timeline.'}
            </p>
          </div>

          <div className="condition-phases-grid">
            {(condition.roadmapPhases || THREE_PHASE_ROADMAP).map((ph) => (
              <div key={ph.step} className="condition-phase-card">
                <div className="cond-phase-header">
                  <span className="cond-step-num">{ph.step}</span>
                  <span className="cond-phase-timeline">{ph.timeline}</span>
                </div>
                <h3 className="cond-phase-title">{ph.phase}</h3>
                <div>
                  {ph.title && <h4 className="cond-phase-subtitle">{ph.title}</h4>}
                  <p className="cond-phase-desc">{ph.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {condition.roadmapFootnote && (
            <p className="condition-roadmap-footnote">{condition.roadmapFootnote}</p>
          )}
        </Section>
      ) : (
        <Section id="nutrition-journey" width="wide" bg="base" className="condition-roadmap-section">
          <div className="gut-section-header">
            <span className="gut-sec-eyebrow">{nutritionJourney.eyebrow}</span>
            <h2 className="gut-sec-title">{nutritionJourney.title}</h2>
            <p className="gut-sec-subtitle">{nutritionJourney.intro}</p>
          </div>

          <div className="condition-phases-grid">
            {nutritionJourney.stages.map(({ step, title, description }) => (
              <article key={step} className="condition-phase-card">
                <div className="cond-phase-header">
                  <span className="cond-step-num">{step}</span>
                </div>
                <h3 className="cond-phase-title">{title}</h3>
                <p className="cond-phase-desc">{description}</p>
              </article>
            ))}
          </div>
        </Section>
      )}

      <Section
        id="digestive-programmes"
        width="wide"
        bg="alt"
        title={condition.programmesSubtitle ? undefined : (condition.programmesTitle || 'Explore Digestive Wellness Programmes')}
        lead={!condition.programmesSubtitle && isIbs ? 'Discover our broader gut health nutrition services and practical approaches to food and lifestyle guidance.' : undefined}
      >
        {condition.programmesSubtitle && (
          <div className="gut-section-header">
            {condition.programmesEyebrow && <span className="gut-sec-eyebrow">{condition.programmesEyebrow}</span>}
            <h2 className="gut-sec-title">{condition.programmesTitle || 'Explore Digestive Wellness Programmes'}</h2>
            <p className="gut-sec-subtitle">{condition.programmesSubtitle}</p>
          </div>
        )}
        <div className="condition-programme-actions">
          <Link to="/gut-health#pricing" className="clinical-btn-primary">
            <span>{condition.programmesCtaText || 'View Programmes & Pricing'}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          {condition.showProgrammeSecondaryCta !== false && (
            <button type="button" className="gut-hero-secondary-btn" onClick={openBook}>
              {condition.programmesSecondaryCtaText || 'Book Free Discovery Call'}
            </button>
          )}
        </div>
      </Section>

      {/* 6. CONDITION FREQUENTLY ASKED QUESTIONS */}
      <Section width="wide" bg="base" className="condition-faq-section">
        <div className="gut-section-header">
          <span className="gut-sec-eyebrow">{condition.faqEyebrow || 'COMMON QUERIES'}</span>
          <h2 className="gut-sec-title">{condition.faqTitle || `Questions About ${condition.heroBadge}`}</h2>
        </div>

        <div className="gut-faq-accordion-list">
          {condition.faq.map((item, idx) => {
            const isOpen = activeFaq === idx
            return (
              <div key={idx} className={`gut-faq-item ${isOpen ? 'faq-item-open' : ''}`}>
                <button
                  type="button"
                  className="gut-faq-question-btn"
                  onClick={() => setActiveFaq(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                >
                  <span className="faq-num">0{idx + 1}</span>
                  <span className="faq-q-text">{item.q}</span>
                  <span className="faq-toggle-icon">
                    {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </span>
                </button>

                {isOpen && (
                  <div className="gut-faq-answer-panel">
                    <p className="faq-a-text">{item.a}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </Section>

      {/* 7. CROSS-LINKS TO RELATED SUB-PAGES */}
      <Section width="wide" bg="alt" className="condition-crosslinks-section">
        <div className="gut-section-header">
          {condition.crosslinksEyebrow !== '' && !isIbs && (
            <span className="gut-sec-eyebrow">{condition.crosslinksEyebrow || 'RELATED CONDITIONS'}</span>
          )}
          <h2 className="gut-sec-title">
            {condition.crosslinksTitle || (isIbs ? 'Explore Other Areas of Gut Health' : 'Explore Other Specialized Gut Protocols')}
          </h2>
          {(condition.crosslinksSubtitle || isIbs) && (
            <p className="gut-sec-subtitle">
              {condition.crosslinksSubtitle || 'Discover our nutrition education resources covering digestive health, food choices and everyday eating habits.'}
            </p>
          )}
        </div>

        {condition.crosslinksImage && (
          <div className="condition-causes-media-card condition-crosslinks-media-card">
            <img
              src={condition.crosslinksImage}
              alt={condition.crosslinksImageAlt || condition.crosslinksTitle || 'Explore Other Areas of Gut Health'}
              className="condition-causes-img"
              loading="lazy"
            />
          </div>
        )}

        <div className="crosslinks-grid">
          {condition.crosslinksItems ? (
            condition.crosslinksItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`crosslink-card${item.isHub ? ' main-hub-card' : ''}`}
              >
                <span className="crosslink-tag">{item.tag}</span>
                <h3 className="crosslink-title">{item.title}</h3>
                <p className="crosslink-desc">{item.desc}</p>
                <div className="crosslink-arrow">
                  <span>{item.ctaLabel}</span>
                  <ArrowRight size={14} />
                </div>
              </Link>
            ))
          ) : (
            <>
              <Link to="/gut-health" className="crosslink-card main-hub-card">
                {!isIbs && <span className="crosslink-tag">Clinical Hub</span>}
                <h3 className="crosslink-title">
                  {isIbs ? 'All Gut Health Programmes & Methodology' : 'All Gut Health Programs & Methodology'}
                </h3>
                {!isIbs && (
                  <p className="crosslink-desc">
                    Review our complete 3-phase clinical methodology, 5 program tiers, and 8 core pillars.
                  </p>
                )}
                <div className="crosslink-arrow">
                  <span>{isIbs ? 'View Gut Health Programmes' : 'View Full Gut Protocol'}</span>
                  <ArrowRight size={14} />
                </div>
              </Link>

              {siblingSlugs.map((s) => {
                const sib = SUB_PAGES_DATA[s]
                return (
                  <Link key={s} to={`/gut-health/${s}`} className="crosslink-card">
                    {!isIbs && <span className="crosslink-tag">{sib.heroBadge}</span>}
                    <h3 className="crosslink-title">{sib.title}</h3>
                    <p className="crosslink-desc">{sib.subtitle}</p>
                    <div className="crosslink-arrow">
                      <span>{isIbs ? 'Explore Nutrition Guidance' : 'Explore Protocol'}</span>
                      <ArrowRight size={14} />
                    </div>
                  </Link>
                )
              })}
            </>
          )}
        </div>
      </Section>

      {/* 8. CTA BAND */}
      <CtaBand
        eyebrow={condition.ctaEyebrow || 'GET STARTED TODAY'}
        headline={condition.ctaHeadline || `Ready to Support Your ${condition.heroBadge}?`}
        headlineHighlight={condition.ctaHeadlineHighlight ?? 'Book Your Discovery Call.'}
        consultationItems={condition.consultationItems}
        text={condition.ctaText || 'Speak directly with Meenu Balaji to explore practical, evidence-informed nutrition guidance tailored to your preferences and lifestyle.'}
        primaryCtaText={condition.ctaPrimaryText || (isIbs ? 'Book a Free Discovery Call' : 'Book Free 10-Min Discovery Call')}
        secondaryCtaText={condition.ctaSecondaryText !== undefined ? condition.ctaSecondaryText : 'Email Meenu'}
        trustStatement="Evidence-Informed Nutrition • Vancouver, BC • Online Consultations"
      />

      {condition.whatToExpect && (
        <Section width="wide" bg="base" className="condition-expect-section">
          <div className="gut-section-header">
            <h2 className="gut-sec-title">{condition.whatToExpect.title}</h2>
          </div>

          <div className="protocol-steps-grid">
            {condition.whatToExpect.items.map((item) => (
              <div key={item.step} className="protocol-step-card">
                <div className="step-badge">{item.step}</div>
                <h3 className="step-title">{item.title}</h3>
                <p className="step-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      {condition.aboutSection && (
        <Section width="wide" bg="alt" className="condition-about-section">
          <div className="condition-about-card">
            <h2 className="gut-sec-title">{condition.aboutSection.title}</h2>
            <p className="condition-about-name">{condition.aboutSection.name}</p>
            <p className="condition-about-role">{condition.aboutSection.role}</p>
            <p className="condition-about-exp">{condition.aboutSection.experience}</p>
            <p className="gut-sec-subtitle">{condition.aboutSection.summary}</p>
          </div>
        </Section>
      )}

      {condition.disclaimer?.length > 0 && (
        <Section width="wide" bg={condition.aboutSection ? 'base' : 'alt'} className="condition-disclaimer-section">
          <div className="gut-section-header">
            {isIbs
              ? <h2 className="gut-sec-title">Scope of Services &amp; Disclaimer</h2>
              : <span className="gut-sec-eyebrow">{condition.disclaimerTitle || 'SCOPE OF SERVICES & DISCLAIMER'}</span>}
            {condition.disclaimer.map((p, idx) => (
              <p key={idx} className="gut-sec-subtitle" style={{ marginTop: idx > 0 ? 12 : 0 }}>{p}</p>
            ))}
          </div>
        </Section>
      )}
    </div>
  )
}
