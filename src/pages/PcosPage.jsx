import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Quote, CheckCircle2, BriefcaseBusiness, Utensils, ChefHat, Luggage, Heart, Plus } from 'lucide-react'
import PageHero from '../components/PageHero'
import { BookButton, Paragraphs, Chapter, Checklist } from './ChildNutritionPage'
import content from '../data/moreCareContent.json'
import { MORE_CARE_SLUGS, RESULTS } from '../data/site'
import meenuPhoto from '../assets/Faithfully Enhanced Portrait.png'
import './childNutrition.css'
import './pcos.css'

const REAL_LIFE_ICONS = [BriefcaseBusiness, Utensils, ChefHat, Luggage, Heart]

export default function PcosPage({ variant = 'pcos' }) {
  const [openFaq, setOpenFaq] = useState(0)
  const page = content[variant]
  const [approach, metabolic, expert] = page.sections
  const review = RESULTS.find(item => item.t === page.resultCategory)
  // The legacy source is diabetes-focused. Keep only the neutral first sentence.
  const approachIntroduction = approach.paragraphs && approach.paragraphs[0] ? approach.paragraphs[0].split('. ')[0] + '.' : ''
  const heroImage = variant === 'weight-loss'
    ? { src: '/images/more-care/weight-management.webp', alt: 'Blue plate with tiles spelling weight loss' }
    : { src: '/images/more-care/pcos-nutrition.webp', alt: 'Indian meals with rice, vegetables, dal and roti' }
  return <div className="cn-page pn-page">
    <PageHero title={page.label} blurb={page.description} parent={{ label: 'More Care', to: '/more-care' }} />
    <Chapter className="cn-intro-section">
      <div className="cn-intro">
        {variant === 'weight-loss' && page.practicalApproach ? (
          <div>
            <h2>{page.practicalApproach.title}</h2>
            {page.practicalApproach.paragraphs.map((p, idx) => (
              <p key={idx} className={idx === page.practicalApproach.paragraphs.length - 1 ? 'pn-intro-lead-in' : ''}>{p}</p>
            ))}
            <Checklist lines={page.practicalApproach.considerations} />
            <p className="pn-intro-closing">{page.practicalApproach.closing}</p>
            <BookButton text={page.practicalApproach.ctaText} />
          </div>
        ) : (
          <div>
            <Paragraphs lines={page.intro} />
            <BookButton text="Book a Free Discovery Call" />
          </div>
        )}
        <img
          src={heroImage.src}
          alt={heroImage.alt}
          width="960"
          height="540"
          className="condition-hero-img"
          loading="eager"
          style={{ objectPosition: variant === 'weight-loss' ? '15% center' : 'center center' }}
        />
      </div>
    </Chapter>
    <Chapter title={approach.title} tinted className="pn-approach-section">
      {variant === 'weight-loss' && approach.stages ? (
        <>
          <div className="pn-approach pn-approach-stacked">
            {approach.paragraphs.map((p, idx) => (
              <p key={idx} className={idx === approach.paragraphs.length - 1 ? 'pn-approach-lead-in' : ''}>{p}</p>
            ))}
          </div>
          <div className="cn-card pn-process">
            <ol className="pn-step-list pn-guidance-step-list">
              {approach.stages.map((stage, i) => (
                <li key={stage.title} className="pn-step-item">
                  <div className="pn-step-header">
                    <span className="pn-step-num" aria-hidden="true">{String(stage.step || i + 1).padStart(2, '0')}</span>
                    <h3 className="pn-step-title">{stage.title}</h3>
                  </div>
                  <p className="pn-step-desc">{stage.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </>
      ) : (
        <>
          <div className="pn-approach"><p>{approachIntroduction}</p><p>{approach.paragraphs[3]}</p></div>
          <div className="cn-card pn-process"><p>{approach.paragraphs[1]}</p><ol className="pn-step-list">{approach.paragraphs[2].split(' → ').map((step, i) => <li key={step}><span>{step}</span>{i < 4 && <span className="cn-visually-hidden" aria-hidden="true"> → </span>}</li>)}</ol></div>
        </>
      )}
    </Chapter>
    <Chapter title={metabolic.title}>
      <div className="pn-metabolic">
        <img className="pn-metabolic-image" src="/images/more-care/pcos-metabolic-health-generated.jpg" alt="Woman preparing a balanced Indian meal with dal, vegetables, rice and curd" width="1200" height="800" loading="lazy" />
        <div>
          {variant === 'weight-loss' && metabolic.checklist ? (
            <>
              <p>{metabolic.intro || metabolic.paragraphs[0]}</p>
              <div className="cn-card">
                <p className="pn-metabolic-lead">{metabolic.leadIn || metabolic.paragraphs[1]}</p>
                <ul className="cn-checklist">
                  {metabolic.checklist.map((item, i) => (
                    <li key={i}>
                      <CheckCircle2 size={18} strokeWidth={1.8} aria-hidden="true" />
                      <span>
                        <strong>{item.term}</strong> {item.description}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="pn-metabolic-note">{metabolic.closing || metabolic.paragraphs[metabolic.paragraphs.length - 1]}</p>
            </>
          ) : (
            <>
              <p>{metabolic.paragraphs[0]}</p>
              <div className="cn-card"><p>{metabolic.paragraphs[1]}</p><Checklist lines={metabolic.paragraphs.slice(2, 7)} /></div>
              <p className="pn-metabolic-note">{metabolic.paragraphs[7]}</p>
            </>
          )}
        </div>
      </div>
    </Chapter>
    {variant === 'weight-loss' && page.realLife && (
      <Chapter title={page.realLife.title} className="pn-real-life-section">
        <div className="cn-feature-grid pn-real-life-grid">
          {page.realLife.items.map((item, i) => {
            const Icon = REAL_LIFE_ICONS[i] || Heart
            return (
              <article key={i} className="cn-card cn-feature pn-real-life-card">
                <div className="cn-card-top">
                  <span className="cn-icon">
                    <Icon size={24} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <span className="cn-number" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="pn-real-life-card-title">{item.title}</h3>
                <p className="pn-real-life-card-desc">{item.description}</p>
              </article>
            )
          })}
        </div>
      </Chapter>
    )}
    {variant === 'weight-loss' && page.testimonial ? (
      <Chapter title={page.testimonial.heading} tinted>
        <figure className="pn-testimonial cn-card">
          <div>
            <Quote className="pn-quote-icon" size={32} strokeWidth={1.5} aria-hidden="true" />
            <blockquote>{page.testimonial.quote}</blockquote>
          </div>
          <figcaption>
            <strong>{page.testimonial.name}</strong>
            <p className="pn-testimonial-role">{page.testimonial.role}</p>
          </figcaption>
        </figure>
        <p className="pn-testimonial-disclaimer">{page.testimonial.disclaimer}</p>
      </Chapter>
    ) : (
      <Chapter title="What people say about working with Meenu" tinted>
        <figure className="pn-testimonial cn-card"><div><Quote className="pn-quote-icon" size={32} strokeWidth={1.5} aria-hidden="true" /><blockquote>{review.quote}</blockquote></div><figcaption><strong>{review.name}</strong><p>{review.role}</p></figcaption></figure>
      </Chapter>
    )}
    <Chapter title={expert.title}>
      <div className="cn-expert">
        <img src={meenuPhoto} alt="Meenu Balaji, founder and nutritionist" width="480" height="600" loading="lazy" />
        <div>
          {variant === 'weight-loss' && expert.qualifications ? (
            <>
              {expert.intro.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
              <p className="pn-expert-lead">{expert.qualificationsLead}</p>
              <Checklist lines={expert.qualifications} />
              <div className="pn-expert-closing">
                <p>{expert.closing}</p>
                <Link to="/about" className="pn-text-link">About Meenu<ArrowRight size={16} aria-hidden="true" /></Link>
              </div>
            </>
          ) : (
            <>
              <p>{expert.paragraphs[0]}</p>
              <Checklist lines={expert.paragraphs.slice(1, 10)} />
              <div className="pn-expert-closing">
                <Paragraphs lines={expert.paragraphs.slice(10)} />
                <Link to="/about" className="pn-text-link">About Meenu<ArrowRight size={16} aria-hidden="true" /></Link>
              </div>
            </>
          )}
        </div>
      </div>
    </Chapter>
    {variant === 'weight-loss' && page.closingConsultation ? (
      <Chapter tinted className="pn-closing-section">
        <div className="cn-consultation">
          <div>
            <h2>{page.closingConsultation.heading}</h2>
            <p className="pn-consultation-lead">{page.closingConsultation.lead}</p>
            <p className="pn-consultation-desc">{page.closingConsultation.description}</p>
          </div>
          <BookButton text={page.closingConsultation.buttonText} />
        </div>
        <p className="pn-care-note">{page.closingConsultation.disclaimer}</p>
      </Chapter>
    ) : (
      <Chapter tinted className="pn-closing-section">
        <div className="cn-consultation">
          <div>
            <h2>Start with a conversation</h2>
            <p>Discuss your goals, routines and health concerns with Meenu to find the right support.</p>
          </div>
          <BookButton text="Book a Free Discovery Call" />
        </div>
        <p className="pn-care-note">Nutrition guidance complements your medical care. Consult your treating healthcare professional about changes to medication or treatment.</p>
      </Chapter>
    )}
    {variant === 'weight-loss' && page.faqs && page.faqs.length > 0 && (
      <section className="cn-section cn-faq-section">
        <div className="cn-container">
          <header className="cn-section-heading">
            <h2>Frequently Asked Questions</h2>
          </header>
          <div className="cn-faq-list">
            {page.faqs.map((item, i) => (
              <article
                className={`cn-faq-item ${openFaq === i ? 'is-open' : ''}`}
                key={item.question}
              >
                <h3>
                  <button
                    type="button"
                    className="faq-question-btn cn-faq-trigger"
                    aria-expanded={openFaq === i}
                    aria-controls={`weight-faq-answer-${i}`}
                    id={`weight-faq-question-${i}`}
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    <span className="cn-faq-number">{item.number}</span>
                    <span>{item.question}</span>
                    <Plus size={19} className="cn-faq-plus" aria-hidden="true" />
                  </button>
                </h3>
                <div
                  className="cn-faq-answer"
                  id={`weight-faq-answer-${i}`}
                  role="region"
                  aria-labelledby={`weight-faq-question-${i}`}
                  hidden={openFaq !== i}
                >
                  <Paragraphs lines={item.paragraphs} />
                </div>
              </article>
            ))}
          </div>
          <div className="cn-contact-line">
            <h3>{page.faqTail ? page.faqTail[0] : 'Have More Questions?'}</h3>
            <Link to="/contact" className="btn btn-secondary cn-button-secondary">
              {page.faqTail ? page.faqTail[1] : 'CONTACT US'}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    )}
    {variant === 'weight-loss' && page.aboutPragmatic && (
      <Chapter title={page.aboutPragmatic.heading} tinted className="pn-about-pragmatic-section">
        <div className="pn-about-pragmatic-layout">
          <div className="pn-about-pragmatic-identity">
            <h3 className="pn-about-practitioner">{page.aboutPragmatic.practitioner}</h3>
            <p className="pn-about-designation">{page.aboutPragmatic.designation}</p>
            <p className="pn-about-experience">{page.aboutPragmatic.experience}</p>
          </div>
          <div className="pn-about-scope">
            <p>{page.aboutPragmatic.scopeStatement}</p>
          </div>
        </div>
      </Chapter>
    )}
    <Chapter title="Explore more care" className="cn-related"><nav aria-label="Other nutrition services">{MORE_CARE_SLUGS.filter(slug => slug !== variant).map(slug => <Link key={slug} to={`/more-care/${slug}`}>{content[slug].label}<ArrowRight size={16} aria-hidden="true" /></Link>)}</nav></Chapter>
  </div>
}
