import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Mail,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Utensils,
  UserCheck,
  Activity,
  Apple,
  Moon,
  Pill,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Award,
  Globe,
  Clock,
  Compass,
  MessageCircle,
  ChefHat,
  WheatOff,
  Leaf
} from 'lucide-react'
import { useSeo } from '../components/Seo'
import Section from '../components/Section'
import CtaBand from '../components/CtaBand'
import GutAssessmentSection from '../components/GutAssessmentSection'
import ProgrammeCards from '../components/ProgrammeCards'
import { useBook } from '../context/bookContext'
import { emailLink } from '../data/site'
import {
  GUT_HERO,
  DIGESTIVE_WELLNESS_PROGRAMMES,
  EIGHT_PILLARS,
  CLINICAL_DIFFERENTIATORS,
  WHO_IS_THIS_FOR,
  GUT_FAQS
} from '../data/gutHealthData'

// Icon mapping helper for 8 pillars
const ICON_MAP = {
  Stethoscope: Stethoscope,
  Utensils: Utensils,
  UserCheck: UserCheck,
  Sparkles: Sparkles,
  Apple: Apple,
  Moon: Moon,
  Pill: Pill,
  ShieldCheck: ShieldCheck
}

const PRACTICAL_RESOURCES = [
  {
    title: 'Gut Health Recipes',
    desc: 'Explore 8 dietitian-crafted gluten-free, plant-based, and refined-sugar-free Indian recipes built for everyday digestive comfort.',
    to: '/gut-health-recipes',
    cta: 'Browse all recipes',
    Icon: ChefHat
  },
  {
    title: 'Gluten-Free Diet Guide',
    desc: 'Understand celiac disease, non-celiac gluten sensitivity, hidden gluten sources, and balanced Indian gluten-free meal planning.',
    to: '/gluten-free-diet',
    cta: 'Read gluten-free guide',
    Icon: WheatOff
  },
  {
    title: 'Liver Detox Foods',
    desc: 'Learn how everyday cruciferous vegetables, garlic, citrus, and healthy fats support natural liver and gut clearance pathways.',
    to: '/liver-detox-foods',
    cta: 'Explore liver-supporting foods',
    Icon: Leaf
  }
]

export default function GutHealthPage() {
  useSeo(
    'Gut Health Nutrition in Vancouver, BC | Meenu Balaji, M.H.Sc.',
    'Gut health nutritionist with 14+ years experience. Personalised evidence-based plans for IBS, SIBO, bloating, acidity & gut healing using real Indian food.'
  )

  const openBook = useBook()
  const [activeFaq, setActiveFaq] = useState(0)

  return (
    <div className="gut-health-page-container">
      {/* 1. HERO SECTION */}
      <header className="gut-hero-section">
        <div className="sec-wide gut-hero-inner">
          {/* Breadcrumbs */}
          <nav className="breadcrumbs-nav" aria-label="Breadcrumbs">
            <Link to="/" className="breadcrumb-link">Home</Link>
            <ChevronRight size={13} strokeWidth={2} className="breadcrumb-separator" aria-hidden="true" />
            <span className="breadcrumb-current" aria-current="page">Gut Health Nutrition</span>
          </nav>

          <div className="gut-hero-grid">
            <div className="gut-hero-content">
              <div className="gut-badge-wrap">
                <span className="gut-badge-dot" aria-hidden="true" />
                <span className="gut-badge-text">{GUT_HERO.badge}</span>
              </div>

              <h1 className="gut-hero-title">{GUT_HERO.title}</h1>
              <p className="gut-hero-subtitle">{GUT_HERO.subtitle}</p>
              <p className="gut-hero-intro">{GUT_HERO.intro}</p>

              {/* Action Buttons */}
              <div className="gut-hero-actions">
                <button
                  type="button"
                  className="clinical-btn-primary"
                  onClick={openBook}
                  aria-label="Book A Free 10-Minute Discovery Call"
                >
                  <span>Book Free 10-Min Discovery Call</span>
                  <ArrowRight size={18} strokeWidth={2.5} className="btn-arrow-icon" />
                </button>

                <Link to="/gut-health-checker" className="gut-hero-secondary-btn">
                  <span>Take Free Gut Assessment</span>
                  <Activity size={16} strokeWidth={2} />
                </Link>

                <a
                  href={emailLink('Hi Meenu, I would like to consult with you regarding gut health.')}
                  className="gut-hero-wa-btn"
                  aria-label="Email Meenu Balaji"
                >
                  <Mail size={18} aria-hidden="true" />
                  <span>Email Meenu</span>
                </a>
              </div>

              <p className="gut-hero-note">
                Not sure where to begin? In this quick call, Meenu will understand your gut health concerns and guide you on next steps, no obligation.
              </p>

              <div className="condition-trust-strip">
                <div className="trust-item">
                  <CheckCircle2 size={16} className="text-leaf" />
                  <span>14+ Years of Nutrition Practice</span>
                </div>
                <div className="trust-item">
                  <CheckCircle2 size={16} className="text-leaf" />
                  <span>IBS, SIBO, Acidity &amp; Microbiome Care</span>
                </div>
                <div className="trust-item">
                  <CheckCircle2 size={16} className="text-leaf" />
                  <span>Food-First Indian Nutrition</span>
                </div>
              </div>
            </div>

            {/* Proof & Photography Panel */}
            <div className="gut-hero-card-panel">
              <div className="condition-hero-media-card gut-hero-media-card">
                <img
                  src={GUT_HERO.heroImage}
                  alt={GUT_HERO.heroImageAlt}
                  className="condition-hero-img"
                  loading="eager"
                />
                <div className="condition-hero-media-caption">
                  <CheckCircle2 size={15} className="text-leaf" aria-hidden="true" />
                  <span>{GUT_HERO.heroImageCaption}</span>
                </div>
              </div>

              <div className="gut-stats-card">
                <div className="gut-stats-header">
                  <span className="stats-header-tag">CLINICAL TRACK RECORD</span>
                  <h3 className="stats-header-title">Science-Backed Gut Recovery</h3>
                </div>

                <div className="gut-stats-grid">
                  {GUT_HERO.stats.map((st, i) => (
                    <div key={i} className="gut-stat-item">
                      <span className="gut-stat-val">{st.value}</span>
                      <strong className="gut-stat-lbl">{st.label}</strong>
                      <span className="gut-stat-sub">{st.sub}</span>
                    </div>
                  ))}
                </div>

                <div className="gut-stats-footer">
                  <div className="stats-footer-loc">
                    <span className="loc-bullet" />
                    <span>{GUT_HERO.locationsNote}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 2. SUB-PAGE EXPLORATION PILLS */}
          <div className="gut-subpages-nav-banner">
            <span className="subpages-nav-label">Explore Specialized Protocols:</span>
            <div className="subpages-pills-list">
              <Link to="/gut-health/ibs-bloating" className="subpage-pill-link">
                <span>IBS & Bloating</span>
                <ChevronRight size={14} strokeWidth={2.5} />
              </Link>
              <Link to="/gut-health/acidity-gerd" className="subpage-pill-link">
                <span>Acidity & GERD</span>
                <ChevronRight size={14} strokeWidth={2.5} />
              </Link>
              <Link to="/gut-health/constipation-digestion" className="subpage-pill-link">
                <span>Constipation & Motility</span>
                <ChevronRight size={14} strokeWidth={2.5} />
              </Link>
              <Link to="/gut-health/sibo-gluten-intolerance" className="subpage-pill-link">
                <span>SIBO & Food Intolerance</span>
                <ChevronRight size={14} strokeWidth={2.5} />
              </Link>
            </div>
          </div>
        </div>
      </header>

      <GutAssessmentSection />

      {/* 3. WHO IS THIS GUT HEALTH PROGRAM FOR? */}
      <Section width="wide" bg="base" className="gut-overview-section" id="who-it-is-for">
        <div className="gut-section-header">
          <span className="gut-sec-eyebrow">DIGESTIVE WELLNESS</span>
          <h2 className="gut-sec-title">Who Is This Gut Health Program For?</h2>
        </div>

        <div className="gut-lead-box">
          <p className="lead gut-lead-text">
            Persistent bloating, IBS-type symptoms, SIBO, acid reflux, constipation, diarrhoea, and food intolerances can feel overwhelming, especially after trying multiple diets, supplements, or quick-fix remedies. A nutrition consultation can help you review your eating patterns and discuss practical next steps.
          </p>
        </div>

        <div className="gut-approach-cards-grid">
          <div className="gut-approach-card">
            <div className="approach-card-header">
              <div className="approach-icon-wrap">
                <Utensils size={22} className="approach-icon" />
              </div>
              <span className="approach-badge">BEHAVIOUR-FIRST</span>
            </div>
            <h3 className="approach-card-title">Holistic, Behaviour-First Approach</h3>
            <p className="approach-card-desc">
              At Pragmatic Nutrition, we take a holistic, behaviour-first approach. We consider your digestive comfort, food preferences, work schedule and family routines when developing practical nutrition strategies.
            </p>
          </div>

          <div className="gut-approach-card">
            <div className="approach-card-header">
              <div className="approach-icon-wrap">
                <Stethoscope size={22} className="approach-icon" />
              </div>
              <span className="approach-badge">TARGETED SCIENCE</span>
            </div>
            <h3 className="approach-card-title">Review of Existing Reports</h3>
            <p className="approach-card-desc">
              Where appropriate, Meenu can review relevant existing reports as part of a nutrition consultation. Guidance focuses on eating patterns, food tolerance and dietary adequacy.
            </p>
          </div>

          <div className="gut-approach-card">
            <div className="approach-card-header">
              <div className="approach-icon-wrap">
                <Globe size={22} className="approach-icon" />
              </div>
              <span className="approach-badge">HYBRID CARE</span>
            </div>
            <h3 className="approach-card-title">Online & In-Clinic Consultations</h3>
            <p className="approach-card-desc">
              Pragmatic Nutrition is based in Vancouver, BC. Consultations are available online.
            </p>
          </div>
        </div>

        <div className="gut-overview-dual-grid">
          {/* Why This Program Works */}
          <div className="gut-method-card">
            <div className="method-card-badge-wrap">
              <span className="method-tag">STRUCTURED METHODOLOGY</span>
            </div>
            <h3 className="method-card-title">Why This Program Works</h3>
            <p className="method-card-desc">
              Every program follows a structured three-phase journey: Reset, Restore, and Rebuild, so your gut has time to heal progressively rather than being overwhelmed all at once. We use a hybrid model combining online support, lab test interpretation with data-backed tracking, gut-friendly Indian meal plans, and behaviour-based guidance that delivers sustainable results within weeks, not months of guesswork.
            </p>
            <div className="method-phases-pills">
              <div className="method-phase-pill">
                <span className="phase-pill-num">01</span>
                <span className="phase-pill-text">Reset</span>
              </div>
              <span className="method-phase-arrow" aria-hidden="true">→</span>
              <div className="method-phase-pill">
                <span className="phase-pill-num">02</span>
                <span className="phase-pill-text">Restore</span>
              </div>
              <span className="method-phase-arrow" aria-hidden="true">→</span>
              <div className="method-phase-pill">
                <span className="phase-pill-num">03</span>
                <span className="phase-pill-text">Rebuild</span>
              </div>
            </div>
          </div>

          {/* Shared programme inclusions */}
          <div className="gut-inclusions-card">
            <div className="method-card-badge-wrap">
              <span className="method-tag method-tag-alt">WHAT’S INCLUDED</span>
            </div>
            <h3 className="inclusions-card-title">Included in Every Digestive Wellness Programme</h3>
            
            <div className="inclusions-pill-grid">
              <div className="inclusion-item">
                <CheckCircle2 size={16} className="inclusion-check" />
                <span>40-minute initial video consultation</span>
              </div>
              <div className="inclusion-item">
                <CheckCircle2 size={16} className="inclusion-check" />
                <span>15-minute video review every 10 days</span>
              </div>
              <div className="inclusion-item">
                <CheckCircle2 size={16} className="inclusion-check" />
                <span>Personalised dietary guidance</span>
              </div>
              <div className="inclusion-item">
                <CheckCircle2 size={16} className="inclusion-check" />
                <span>WhatsApp support when required</span>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 7. PROGRAMS & PRICING */}
      <Section width="wide" bg="white" className="gut-programs-section" id="pricing">
        <div className="gut-section-header">
          <h2 className="gut-sec-title">Digestive Wellness Programmes</h2>
        </div>

        <ProgrammeCards programmes={DIGESTIVE_WELLNESS_PROGRAMMES} />

        <div className="gut-pricing-footnote">
          <p className="disclaimer-subtext">
            These programs provide nutrition and health coaching support and do not replace medical advice. Please consult your physician for medical conditions or medication changes.
          </p>
        </div>

        <div className="gut-pricing-subnote">
          <h4 className="subnote-heading">Best Gut Health Programs</h4>
          <p>Pragmatic Nutrition is based in Vancouver, BC and offers online consultations. International clients are supported through health coaching–based programs.</p>
        </div>
      </Section>

      {/* 8. THE 8 PILLARS OF PRAGMATIC GUT NUTRITION */}
      <Section width="wide" bg="alt" className="gut-pillars-section">
        <div className="gut-section-header">
          <span className="gut-sec-eyebrow">THE 8 PILLARS</span>
          <h2 className="gut-sec-title">Why Choose Pragmatic Nutrition for Your Gut Journey</h2>
          <p className="gut-sec-subtitle">
            Our nutrition practice bridges food biochemistry, digestive physiology, and behavioral coaching to create sustainable gut healing.
          </p>
        </div>

        <div className="gut-pillars-grid">
          {EIGHT_PILLARS.map((pillar, idx) => {
            const IconComp = ICON_MAP[pillar.icon] || Sparkles
            return (
              <div key={idx} className="gut-pillar-card">
                <div className="pillar-icon-box">
                  <IconComp size={22} className="pillar-icon" />
                </div>
                <h3 className="pillar-title">{pillar.title}</h3>
                <p className="pillar-desc">{pillar.desc}</p>
              </div>
            )
          })}
        </div>
      </Section>

      <Section width="wide" bg="white" className="gut-included-section">
        <div className="gut-section-header">
          <span className="gut-sec-eyebrow">EVERY PLAN IN DETAIL</span>
          <h2 className="gut-sec-title">What’s Included</h2>
          <p className="gut-sec-subtitle">Comprehensive care and clinical touchpoints built into every program.</p>
        </div>
        <div className="gut-pillars-grid">
          <article className="gut-pillar-card">
            <div className="pillar-icon-box">
              <MessageCircle size={22} className="pillar-icon" />
            </div>
            <h3 className="pillar-title">Ongoing Online Support</h3>
            <p className="pillar-desc">Stay supported between consultations by email for guidance, clarification, and timely course-correction when symptoms or questions arise.</p>
          </article>
          <article className="gut-pillar-card">
            <div className="pillar-icon-box">
              <Clock size={22} className="pillar-icon" />
            </div>
            <h3 className="pillar-title">Structured Follow-Ups</h3>
            <p className="pillar-desc">Your progress is reviewed at regular intervals (typically every 10 days), with personalised adjustments based on symptoms, tolerance, and real-life feedback, not rigid timelines.</p>
          </article>
          <article className="gut-pillar-card">
            <div className="pillar-icon-box">
              <Utensils size={22} className="pillar-icon" />
            </div>
            <h3 className="pillar-title">Personalised Nutrition Plan with Recipes</h3>
            <p className="pillar-desc">Receive gut-friendly, Indian-food-based nutrition plans along with practical recipes designed to support digestion, reduce symptoms, and fit seamlessly into daily life.</p>
          </article>
          <article className="gut-pillar-card">
            <div className="pillar-icon-box">
              <Compass size={22} className="pillar-icon" />
            </div>
            <h3 className="pillar-title">Lifestyle &amp; Behavioural Guidance</h3>
            <p className="pillar-desc">Get targeted, expert recommendations to strengthen gut-supportive habits — including meal timing, stress-gut regulation, and sustainable routines that support long-term results.</p>
          </article>
        </div>
        <div className="gut-included-cta-banner">
          <h3 className="included-cta-title">Join the Gut Health Plan Today!</h3>
          <button type="button" className="btn btn-primary" onClick={openBook}>
            <span>Book Now</span>
            <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </Section>

      {/* 9. CLINICAL DIFFERENTIATORS */}
      <Section width="wide" bg="base" className="gut-differentiators-section">
        <div className="differentiators-card">
          <div className="diff-header">
            <span className="gut-sec-eyebrow">CLINICAL EXCELLENCE</span>
            <h2 className="diff-title">What to look for in a gut health nutritionist</h2>
            <p className="diff-lead">
              The best gut health nutritionist is someone who:
            </p>
          </div>

          <div className="diff-checklist-grid">
            {CLINICAL_DIFFERENTIATORS.map((diff, i) => (
              <div key={i} className="diff-checklist-item">
                <div className="diff-check-icon">
                  <CheckCircle2 size={20} />
                </div>
                <span className="diff-check-text">{diff}</span>
              </div>
            ))}
          </div>
          <div className="diff-footer">
            <p className="diff-footer-text">
              Read our blog on <Link to="/blog" className="diff-blog-link">how to choose the right Gut health nutritionist for you <ArrowRight size={14} aria-hidden="true" /></Link>
            </p>
          </div>
        </div>
      </Section>

      {/* 10. WHO IS THIS FOR? */}
      <Section width="wide" bg="alt" className="gut-who-for-section">
        <div className="gut-section-header">
          <span className="gut-sec-eyebrow">CLIENT PROFILES</span>
          <h2 className="gut-sec-title">Who Is This For?</h2>
          <p className="gut-sec-subtitle">
            This plan is ideal for:
          </p>
        </div>

        <div className="gut-who-grid">
          {WHO_IS_THIS_FOR.map((item, idx) => (
            <div key={idx} className="gut-who-card">
              <div className="who-card-num">0{idx + 1}</div>
              <h3 className="who-card-title">{item.title}</h3>
              <p className="who-card-desc">{item.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* 11. MEET MEENU BALAJI */}
      <Section width="wide" bg="base" className="gut-meet-section">
        <div className="gut-meet-card">
          <div className="gut-meet-text">
            <span className="gut-sec-eyebrow">YOUR CLINICAL GUT EXPERT</span>
            <h2 className="gut-meet-name">Meenu Balaji, M.H.Sc</h2>
            <p className="gut-meet-creds">
              Master of Health Science (Food Science & Nutrition) • 14+ Years of Nutrition Practice (India, UK, New Zealand)
            </p>

            <p className="gut-meet-p">
              Meenu is based in Vancouver, BC, with 14+ years of global experience (UK, NZ and India) and has worked with 4500+ clients. She offers personalized, evidence-based plans to help with IBS, bloating, food sensitivities, and microbiome balance.
            </p>

            <p className="gut-meet-p">Through online consultations, she supports your journey to better digestion and overall wellness.</p>
            <p className="gut-meet-p">My approach combines nutrition science, digestive physiology, microbiome testing, and behavioral nutrition to create lasting, measurable improvement.</p>

            <div className="gut-meet-actions">
              <button
                type="button"
                className="clinical-btn-primary"
                onClick={openBook}
              >
                <span>Book Consultation With Meenu</span>
                <ArrowRight size={16} />
              </button>
              <Link to="/about" className="gut-meet-link">
                <span>Read Full Clinical Bio</span>
                <ChevronRight size={14} />
              </Link>
            </div>
          </div>

          <div className="gut-meet-sidebar">
            <div className="meet-credentials-box">
              <div className="cred-badge-row">
                <Award size={20} className="cred-icon" />
                <strong>Clinical Highlights</strong>
              </div>
              <ul className="cred-list">
                <li>M.H.Sc Food Science & Nutrition</li>
                <li>Peer Reviewer, European Journal of Nutrition</li>
                <li>14+ Years Global Practice (India, UK, NZ)</li>
                <li>4,500+ clients</li>
                <li>Vancouver, BC • Online consultations</li>
              </ul>
            </div>
          </div>
        </div>
      </Section>

      <Section width="wide" bg="white" className="gut-step-action-section">
        <div className="gut-step-action-card">
          <span className="gut-sec-eyebrow">START YOUR RECOVERY</span>
          <h2 className="gut-sec-title">Take the First Step Towards a Healthier Gut!</h2>
          <p className="gut-sec-subtitle">Join the Gut Health Diet Plan today to transform your well-being from the inside out.</p>
          <div className="gut-step-action-btn-wrap">
            <Link to="/programs-pricing" className="btn btn-primary">
              <span>Sign Up Now!</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </Section>

      <Section width="wide" bg="base" eyebrow="PRACTICAL RESOURCES" title="Gut Health Recipes & Dietary Guides">
        <div className="subtopics-grid">
          {PRACTICAL_RESOURCES.map(({ title, desc, to, cta, Icon }) => (
            <article key={to} className="subtopic-card">
              <div className="pillar-icon-box" aria-hidden="true">
                <Icon size={20} className="pillar-icon" />
              </div>
              <h3 className="subtopic-name">{title}</h3>
              <p className="subtopic-blurb">{desc}</p>
              <Link className="subtopic-action" to={to}>{cta}<ArrowRight size={14} aria-hidden="true" /></Link>
            </article>
          ))}
        </div>
      </Section>

      {/* 12. FREQUENTLY ASKED QUESTIONS */}
      <Section width="wide" bg="alt" className="gut-faq-section">
        <div className="gut-section-header">
          <span className="gut-sec-eyebrow">COMMON QUESTIONS</span>
          <h2 className="gut-sec-title">Frequently Asked Questions</h2>
          <p className="gut-sec-subtitle">
            Clear answers regarding our online gut health consultations, testing, and food protocols.
          </p>
        </div>

        <div className="gut-faq-accordion-list">
          {GUT_FAQS.map((item, index) => {
            const isOpen = activeFaq === index
            return (
              <div
                key={index}
                className={`gut-faq-item ${isOpen ? 'faq-item-open' : ''}`}
              >
                <button
                  type="button"
                  className="gut-faq-question-btn"
                  onClick={() => setActiveFaq(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                >
                  <span className="faq-num">0{index + 1}</span>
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

      <Section width="wide" bg="base" className="gut-disclaimer-section">
        <div className="gut-disclaimer-box">
          <h3 className="disclaimer-title">Scope of Services &amp; Disclaimer</h3>
          <p>The guidance and content provided by Pragmatic Nutrition are intended for general educational and wellness purposes only. These services are not a substitute for medical care, diagnosis, or treatment in any country.</p>
          <p>If you have any pre-existing medical conditions or are under medical treatment, please consult your doctor, registered dietitian, or a licensed healthcare provider in your country before starting any nutrition or wellness program.</p>
        </div>
      </Section>

      {/* 13. CTA BAND */}
      <CtaBand
        eyebrow="TAKE THE FIRST STEP"
        headline="Ready to End Chronic Gut Discomfort?"
        headlineHighlight="Start With Personalised Nutrition."
        text="Book a free discovery call with Meenu Balaji to discuss your nutrition goals and available support."
        primaryCtaText="Book Your Free Discovery Call"
        secondaryCtaText="Email Meenu"
        trustStatement="Based in Vancouver, BC • Online consultations"
      />
    </div>
  )
}
