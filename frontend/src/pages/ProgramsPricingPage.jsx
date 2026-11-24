import { Link } from 'react-router-dom'
import signatureImage from '../assets/signature-nutrition.jpg'
import { ArrowRight, CheckCircle2 } from 'lucide-react'
import PageHero from '../components/PageHero'
import Section from '../components/Section'
import { useBook } from '../context/bookContext'
import { useSeo } from '../components/Seo'
import content from '../data/programsPricing.json'
import { SignatureContent } from './SignaturePage'
import './programsPricing.css'

const specialistPrograms = [
  { title: 'Weight Loss', description: 'Achieve sustainable weight loss with a science-backed approach, focusing on balanced meals, personalized plans, and lasting results. Prioritizing your health ensures progress without restrictive diets. Transform your journey with practical, effective strategies!', to: '/more-care/weight-loss' },
  { title: 'Sports Nutrition', description: 'Fuel your performance with expert sports nutrition tailored to your goals. Optimize energy, recovery, and endurance with a science-backed approach. Achieve peak performance and lasting results!', to: '/sports-nutrition' },
  { title: 'Weight Gain', description: 'Achieve healthy weight gain with a personalized, science-backed approach focusing on balanced nutrition and sustainable habits. Build strength, energy, and confidence with lasting results. Transform your journey today!', to: '/contact?plan=Weight%20Gain', actionLabel: 'Enquire about program' },
  { title: 'Gut Health', description: 'Restore your gut health with a science-backed approach that improves digestion, boosts immunity, and enhances overall well-being. We focus on balanced nutrition and personalized care for long-term results. Heal your gut naturally and thrive!', to: '/gut-health' },
  { title: 'Child Nutrition', description: "Support your child's growth and development with balanced, science-backed nutrition. Our personalized approach ensures they get the essential nutrients for a healthy, thriving future. Build strong foundations for lifelong well-being!", to: '/more-care/child-teen-nutrition' }
]

export default function ProgramsPricingPage() {
  const openBook = useBook()
  useSeo('Programs & Pricing', 'Compare nutrition plans, specialist care and the Signature Nutrition Program at Pragmatic Nutrition.')
  return (
    <div className="programs-pricing-page">
      <PageHero title="Programs & Pricing" blurb="Food is more than just calories." />
      <Section id="initial-pricing" width="wide" bg="base" eyebrow="Pragmatic Nutrition – Canada" title="Proposed initial price list">
        <div className="gut-programs-grid pricing-plans-grid">
          {content.plans.map(plan => (
            <article className="gut-program-card" key={plan.title}>
              <h3 className="program-title">{plan.title}</h3>
              <p className="price-duration">{plan.duration}</p>
              <div className="program-price-box">
                <span className="pricing-price-label">{plan.offerPrice ? 'Offer price' : 'Price'}</span>
                <span className="price-number">C${plan.offerPrice ?? plan.price}</span>
                {plan.offerPrice && (
                  <p className="pricing-regular-price">Regular price <s>C${plan.price}</s></p>
                )}
              </div>
              <div className="program-action"><button className="program-select-btn" type="button" onClick={openBook}>Discuss this plan<ArrowRight size={16} aria-hidden="true" /></button></div>
            </article>
          ))}
        </div>
        <div className="pricing-stats-strip" aria-label="Practice track record">
          <div className="pricing-stat-item"><strong>4,500+</strong><span>Clients Served Globally</span></div>
          <div className="pricing-stat-item"><strong>100%</strong><span>Customized Nutrition Plans</span></div>
          <div className="pricing-stat-item"><strong>14+</strong><span>Years of Clinical Expertise</span></div>
        </div>
      </Section>
      <Section width="wide" bg="white" eyebrow="SPECIALIST CARE" title="Services">
        <div className="subtopics-grid">{specialistPrograms.map(program => <article className="subtopic-card" key={program.title}><h3 className="subtopic-name">{program.title}</h3><p className="subtopic-blurb">{program.description}</p>{program.to && <Link className="subtopic-action" to={program.to}>{program.actionLabel || 'View programs'}<ArrowRight size={14} aria-hidden="true" /></Link>}</article>)}</div>
      </Section>
      <Section className="pricing-signature-section" width="wide" bg="base">
        <div className="pricing-signature-grid">
          <div>
            <div className="section-header">
              <span className="section-eyebrow">SELECTIVE INTAKE</span>
              <h2 className="section-title">Signature Nutrition Program</h2>
              <p className="lead">Exclusive Nutrition for Leaders Who Cannot Afford Suboptimal Performance.</p>
            </div>
            <p className="placeholder-desc">Nutrition and metabolic performance support for business leaders, where cognitive endurance and metabolic stability directly influence leadership performance. This program is structured, data-led, and designed for elite demands.</p>
            <p className="placeholder-desc">Engagements typically begin at C$1,932.50 for a 24-week period, depending on diagnostic depth and performance goals.</p>
            <p className="placeholder-desc">Three clients per quarter. Final pricing is discussed during the application process.</p>
            <Link className="btn btn-primary" to="/signature-nutrition-program">Explore the Signature Program<ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <img className="pricing-signature-image" src={signatureImage} alt="Professional enjoying a balanced meal at work" loading="lazy" />
          <div className="program-features-list pricing-signature-features"><strong className="features-head">Program inclusions</strong><ul>{['Personal blood work review', 'Body composition tracking', 'Gut microbiome testing or DNA nutrigenomics, clinically selected by Meenu', 'Two focused review consultations each month with Meenu', 'Monthly plan adaptation', 'Structured WhatsApp or email support between sessions'].map(feature => <li key={feature}><CheckCircle2 size={16} className="feature-check" aria-hidden="true" /><span>{feature}</span></li>)}</ul></div>
        </div>
      </Section>
      <div id="signature-program-details" aria-label="Signature Nutrition Program details">
        <SignatureContent />
      </div>
      <Section width="wide" bg="white" title="Ready to take the first step?" lead="Schedule a free, no-obligation consultation with our nutrition expert and discover the right plan for you.">
        <button className="btn btn-primary" type="button" onClick={openBook}>Book a Free Health Assessment<ArrowRight size={16} aria-hidden="true" /></button>
      </Section>
    </div>
  )
}
