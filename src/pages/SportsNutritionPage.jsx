import { Link } from 'react-router-dom'
import { Sprout, ArrowRight, Dumbbell, Utensils, Users, Award, Droplets, Clock, Pill, HeartPulse, Plane, Target } from 'lucide-react'
import PageHero from '../components/PageHero'
import Section from '../components/Section'
import CtaBand from '../components/CtaBand'
import Faq from '../components/Faq'
import ProgrammeCards from '../components/ProgrammeCards'
import { useSeo } from '../components/Seo'
import { useBook } from '../context/bookContext'
import { PAGES } from '../data/site'
import content from '../data/sportsNutritionContent.json'
import sportsPhoto from '../assets/sports-nutrition-meal.jpg'
import competitivePhoto from '../assets/competitive-athlete-recovery.jpg'
import meenuPhoto from '../assets/Faithfully Enhanced Portrait.png'
import charitaPhoto from '../assets/charita.avif'
import dhairyaPhoto from '../assets/dhairya.avif'
import saiAmeyaPhoto from '../assets/Sai-ameya.avif'
import aahanaPhoto from '../assets/aahana-singh4.avif'
import niralyaPhoto from '../assets/niralya-satheesh-kumar.jpeg'
import './sportsContentLayout.css'

const ATHLETE_IMAGES = {
  'sai-ameya': saiAmeyaPhoto,
  charita: charitaPhoto,
  dhairya: dhairyaPhoto,
  aahana: aahanaPhoto,
  niralya: niralyaPhoto
}

// Use full-width sections with the existing typography and button styles.
function ContentSection({ title, children, icon, eyebrow, className = '' }) {
  return (
    <Section width="wide" bg="white" className={`sports-editorial-section ${className}`}>
      <div className="gut-section-header">
        <div className="placeholder-icon" aria-hidden="true">
          {icon || <Sprout size={32} strokeWidth={2} className="text-moss" />}
        </div>
        {eyebrow && <span className="subtopic-badge">{eyebrow}</span>}
        <h2 className="placeholder-heading">{title}</h2>
      </div>
      {children}
    </Section>
  )
}

function Paragraphs({ items }) {
  const openBook = useBook()
  return items.map(text => /^(Book your Sports Nutrition|Book a Sports Nutrition)/i.test(text) ? (
    <p key={text}>
      <button type="button" className="btn btn-primary" onClick={openBook}>
        {text}<ArrowRight size={14} aria-hidden="true" />
      </button>
    </p>
  ) : <p className="placeholder-desc" key={text}>{text}</p>)
}

function Features({ items, icons }) {
  return (
    <div className={icons ? 'gut-pillars-grid' : 'gut-who-grid'}>
      {items.map((item, index) => (
        <div className={`placeholder-feature ${icons ? 'gut-pillar-card' : 'gut-who-card'}`} key={item.title}>
          {!icons && <span className="subtopic-badge">{String(index + 1).padStart(2, '0')}</span>}
          {icons?.[index] && <div className="placeholder-icon" aria-hidden="true">{icons[index]}</div>}
          <strong>{item.title}</strong>
          {item.description && <span>{item.description}</span>}
          {item.paragraphs?.map(text => <span key={text}>{text}</span>)}
        </div>
      ))}
    </div>
  )
}

function OverviewContent({ page }) {
  const openBook = useBook()
  return (
    <>
      <Section width="wide" bg="white" className="sports-editorial-section">
        <div className="sports-content-intro-grid">
          <div>
            <div className="placeholder-icon" aria-hidden="true"><Dumbbell size={32} strokeWidth={2} /></div>
            <span className="subtopic-badge">{page.eyebrow}</span>
            <h2 className="placeholder-heading">{page.title}</h2>
            <Paragraphs items={page.intro} />
            <button type="button" className="btn btn-primary" onClick={openBook}>{content.shared.heroCta}<ArrowRight size={14} aria-hidden="true" /></button>
          </div>
          <figure className="sports-content-visual">
            <img src={sportsPhoto} alt="Athlete preparing a balanced meal after training" loading="lazy" />
          </figure>
        </div>
      </Section>
      <ContentSection title={page.features.title} icon={<Utensils size={32} strokeWidth={2} />}>
        <p className="placeholder-desc">{page.features.subtitle}</p>
        <Features items={page.features.items} icons={[
          <Dumbbell size={24} key="macros" />, <Droplets size={24} key="hydration" />,
          <Target size={24} key="composition" />, <Utensils size={24} key="food" />,
          <Clock size={24} key="timing" />, <Pill size={24} key="supplements" />,
          <HeartPulse size={24} key="recovery" />, <Plane size={24} key="travel" />
        ]} />
      </ContentSection>
      <Section width="wide" bg="white" className="sports-editorial-section sports-audience">
        <div className="sports-audience-layout">
          <div className="sports-audience-intro">
            <div className="sports-audience-icon" aria-hidden="true"><Users size={28} /></div>
            <h2>{page.audience.title}</h2>
            <p>{page.audience.intro}</p>
          </div>
          <div className="sports-audience-list">
            {page.audience.items.map(item => (
              <article className="sports-audience-item" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <ArrowRight className="sports-audience-arrow" size={20} aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </Section>
      <Section width="wide" bg="base" className="sports-editorial-section">
        <div className="sports-content-expert-grid">
          <figure className="sports-content-visual sports-content-portrait"><img src={meenuPhoto} alt="Meenu Balaji, sports nutritionist" loading="lazy" /></figure>
          <div>
            <div className="placeholder-icon" aria-hidden="true"><Award size={32} strokeWidth={2} /></div>
            <h2 className="placeholder-heading">{page.about.title}</h2>
            <Paragraphs items={page.about.paragraphs} />
            <Link to="/about" className="subtopic-action">About Meenu<ArrowRight size={14} aria-hidden="true" /></Link>
          </div>
        </div>
      </Section>
    </>
  )
}

function SportsPricingLink() {
  return (
    <Section width="wide" bg="white" className="sports-editorial-section sports-pricing-link">
      <div className="sports-pricing-link-row">
        <div>
          <h2 className="placeholder-heading">{content.pricing.title}</h2>
          <p className="placeholder-desc">{content.pricing.intro}</p>
        </div>
        <Link className="subtopic-action" to="/sports-nutrition#pricing">
          View Programmes &amp; Pricing
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </Section>
  )
}

function YouthContent({ page }) {
  return (
    <>
      <ContentSection
        title={page.recognition.title}
        eyebrow={page.recognition.eyebrow}
        icon={<Award size={32} strokeWidth={2} />}
      >
        <div className="sports-youth-intro"><Paragraphs items={page.intro} /></div>
        <div className="sports-youth-athletes">
          {page.recognition.athletes.map(athlete => (
            <article className="gut-pillar-card sports-youth-athlete" key={athlete.name}>
              <img src={ATHLETE_IMAGES[athlete.image] || dhairyaPhoto} alt={athlete.name} loading="lazy" />
              <div className="placeholder-feature"><strong>{athlete.name}</strong>{athlete.achievements.map(text => <span key={text}>{text}</span>)}</div>
            </article>
          ))}
        </div>
        {page.recognition.disclaimer && (
          <p className="placeholder-desc" style={{ marginTop: '24px', textAlign: 'center', fontStyle: 'italic' }}>
            {page.recognition.disclaimer}
          </p>
        )}
      </ContentSection>
      <ContentSection title={page.testimonials.title} icon={<Users size={32} strokeWidth={2} />}>
        <div className="sports-youth-testimonials">{page.testimonials.items.map(item => (
          <article className="gut-fail-card" key={item.name}>
            <div className="sports-testimonial-copy">
            <span className="subtopic-badge">{item.sport}</span>
            {item.title && <h3 className="subtopics-title">{item.title}</h3>}
            <Paragraphs items={item.paragraphs} />
            <div className="sports-youth-testimonial-person"><div className="placeholder-icon" aria-hidden="true">{item.initial}</div><p className="placeholder-desc"><strong>{item.name}</strong><br />{item.role}</p></div>
            </div>
          </article>
        ))}</div>
      </ContentSection>
      <Section width="wide" bg="white" className="sports-editorial-section sports-results">
        <div className="sports-results-heading">
          <h2>{page.results.title}</h2>
        </div>
        <div className="sports-results-grid">
          {page.results.items.map(item => (
            <article className="sports-result" key={item.title}>
              <h3>{item.title}</h3>
              {item.paragraphs?.map(text => <p key={text}>{text}</p>)}
            </article>
          ))}
        </div>
      </Section>
      {page.programmes && (
        <ContentSection
          title={page.programmes.title}
          eyebrow={page.programmes.eyebrow}
          icon={<Utensils size={32} strokeWidth={2} />}
        >
          <p className="placeholder-desc">{page.programmes.intro}</p>
          {page.programmes.subheading && (
            <p className="placeholder-desc"><strong>{page.programmes.subheading}</strong></p>
          )}
          <Features
            items={page.programmes.items}
            icons={[
              <Dumbbell size={24} key="fuelling" />,
              <Clock size={24} key="pre" />,
              <HeartPulse size={24} key="recovery" />,
              <Droplets size={24} key="hydration" />,
              <Plane size={24} key="comp" />,
              <Utensils size={24} key="school" />
            ]}
          />
          <div className="sports-programmes-cta">
            <Link className="btn btn-primary sports-programmes-cta-btn" to="/sports-nutrition#pricing">
              <span>{page.programmes.ctaLabel || 'View Sports Nutrition Programmes & Pricing'}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </ContentSection>
      )}
    </>
  )
}

function CompetitiveContent({ page }) {
  return (
    <>
      <Section width="wide" bg="white" className="sports-editorial-section sports-audience">
        <div className="sports-audience-layout">
          <div className="sports-audience-intro">
            <div className="sports-audience-icon" aria-hidden="true"><Users size={28} /></div>
            <h2>{page.disciplines.title}</h2>
            <p>{page.disciplines.subtitle}</p>
            <img
              className="competitive-concerns-image"
              src={competitivePhoto}
              alt="Athlete taking a hydration break after training"
              loading="lazy"
              style={{ marginTop: '24px', borderRadius: '14px', width: '100%' }}
            />
          </div>
          <div className="sports-audience-list">
            {page.disciplines.items.map(item => (
              <article className="sports-audience-item" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <ArrowRight className="sports-audience-arrow" size={20} aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
        <div style={{ marginTop: '32px' }}>
          <p className="placeholder-desc">{page.disciplines.experienceNote}</p>
          <p className="placeholder-desc" style={{ fontStyle: 'italic' }}>{page.disciplines.disclaimer}</p>
        </div>
      </Section>

      <ContentSection title={page.coverage.title} icon={<Utensils size={32} strokeWidth={2} />}>
        <Features items={page.coverage.items} />
      </ContentSection>

      <Section width="wide" bg="base" className="sports-editorial-section">
        <div className="gut-section-header">
          <div className="placeholder-icon" aria-hidden="true"><Target size={32} strokeWidth={2} className="text-moss" /></div>
          <h2 className="placeholder-heading">{page.approach.title}</h2>
          <p className="placeholder-desc">{page.approach.intro}</p>
        </div>
        <p className="placeholder-desc"><strong>{page.approach.subheading}</strong></p>
        <div className="gut-who-grid">
          {page.approach.items.map((item, idx) => (
            <div className="placeholder-feature gut-who-card" key={item}>
              <span className="subtopic-badge">{String(idx + 1).padStart(2, '0')}</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
        <p className="placeholder-desc" style={{ marginTop: '24px' }}>{page.approach.closing}</p>
      </Section>

      <ContentSection title={page.testimonials.title} icon={<Award size={32} strokeWidth={2} />}>
        <div className="sports-youth-testimonials">
          {page.testimonials.items.map(item => (
            <article className="gut-fail-card" key={item.name}>
              <div className="sports-testimonial-copy">
                <span className="subtopic-badge">{item.sport}</span>
                {item.title && <h3 className="subtopics-title">{item.title}</h3>}
                <Paragraphs items={item.paragraphs} />
                {item.note && <p className="placeholder-desc" style={{ fontStyle: 'italic' }}>{item.note}</p>}
                <div className="sports-youth-testimonial-person">
                  <div className="placeholder-icon" aria-hidden="true">{item.initial}</div>
                  <p className="placeholder-desc"><strong>{item.name}</strong><br />{item.role}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </ContentSection>

      <SportsPricingLink />
    </>
  )
}

export default function SportsNutritionPage({ variant = 'overview' }) {
  const page = content.pages[variant]
  const route = PAGES.find(item => item.to === page.path)
  useSeo(page.title, page.description)

  return (
    <div className={`sports-content-pages sports-content-${variant}`}>
      <PageHero title={route.label} blurb={route.blurb} parent={route.parent} />
      {variant === 'overview' && (
        <Section id="pricing" width="wide" bg="base" className="sports-editorial-section">
          <div className="gut-section-header">
            <h2 className="gut-sec-title">{content.pricing.title}</h2>
            <p className="gut-sec-subtitle">{content.pricing.intro}</p>
          </div>
          <ProgrammeCards programmes={content.pricing.programmes} />
        </Section>
      )}
      <div className="sports-content-flow">
        {variant === 'overview' ? <OverviewContent page={page} /> : variant === 'youth' ? <YouthContent page={page} /> : <CompetitiveContent page={page} />}
      </div>
      <Faq
        items={page.faqs.map(item => [item.question, <Paragraphs items={item.paragraphs} key={item.question} />])}
        heading={content.shared.faqTitle}
        headingHighlight=""
        description=""
        idPrefix={`sports-${variant}`}
      />
      <CtaBand
        eyebrow={page.cta?.eyebrow}
        headline={page.cta?.headline}
        headlineHighlight={page.cta?.headline ? '' : undefined}
        title={page.cta ? undefined : content.shared.cta.title}
        text={page.cta?.text || content.shared.cta.description}
        primaryCtaText={page.cta?.primaryCtaText || content.shared.cta.button}
        secondaryCtaText={page.cta?.secondaryCtaText}
        trustStatement={page.cta?.trustStatement}
      />
      {page.whatToExpect && (
        <ContentSection title={page.whatToExpect.title} icon={<Target size={32} strokeWidth={2} />}>
          <Features items={page.whatToExpect.items} />
        </ContentSection>
      )}
      {page.aboutPractice && (
        <Section width="wide" bg="base" className="sports-editorial-section">
          <div className="sports-content-expert-grid">
            <figure className="sports-content-visual sports-content-portrait">
              <img src={meenuPhoto} alt="Meenu Balaji, sports nutritionist" loading="lazy" />
            </figure>
            <div>
              <span className="subtopic-badge">{page.aboutPractice.eyebrow}</span>
              <h2 className="placeholder-heading">{page.aboutPractice.title}</h2>
              <p className="placeholder-desc"><strong>{page.aboutPractice.role}</strong></p>
              <Paragraphs items={page.aboutPractice.paragraphs} />
            </div>
          </div>
        </Section>
      )}
      {page.importantInfo && (
        <Section width="wide" bg="white" className="sports-editorial-section">
          <span className="subtopic-badge">{page.importantInfo.eyebrow}</span>
          <Paragraphs items={page.importantInfo.paragraphs} />
        </Section>
      )}
    </div>
  )
}
