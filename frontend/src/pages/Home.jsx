import { useSeo } from '../components/Seo'
import Hero from '../components/Hero'
import ProofStrip from '../components/ProofStrip'
import Champions from '../components/Champions'
import CoreAreas from '../components/CoreAreas'
import ResultsFilter from '../components/ResultsFilter'
import WhyPragmatic from '../components/WhyPragmatic'
import GutAssessmentSection from '../components/GutAssessmentSection'
import Faq from '../components/Faq'
import CtaBand from '../components/CtaBand'
import { RESULTS } from '../data/site'

const HOMEPAGE_TESTIMONIAL_CATEGORIES = ['All', 'Gut Health', 'Sports Nutrition', 'Weight Loss']
const HOMEPAGE_TESTIMONIALS = RESULTS.filter((item) => HOMEPAGE_TESTIMONIAL_CATEGORIES.includes(item.t))

export default function Home() {
  useSeo(
    'Gut Health & Sports Nutrition in Vancouver, BC | Meenu Balaji',
    'Pragmatic Nutrition is based in Vancouver, BC. Meenu Balaji, M.H.Sc., offers nutrition support for digestive wellness, athletic performance and everyday health.'
  )

  return (
    <>
      {/* 1. Hero: Visual hook & 4 Pillars */}
      <Hero />

      {/* 2. Proof Strip: Clinical track record & Press */}
      <ProofStrip />

      {/* 3. Core Disciplines: Gut Health & Sports Nutrition */}
      <CoreAreas />

      {/* 4. Social Proof: Champions & Elite Athletes (Performance That Speaks) */}
      <Champions
        description="Practical performance nutrition informed by experience supporting competitive athletes across different stages of training and competition."
        ctaButtonText="Book a Sports Nutrition Consultation"
      />

      {/* 5. Clinical Philosophy: The Pragmatic Approach */}
      <WhyPragmatic />

      {/* 6. Precision Care: Data-Led Diagnostic Testing */}



      {/* 9. Comprehensive Gut Health Assessment Spotlight */}
      <GutAssessmentSection />

      {/* 9. Social Proof: Verified Patient Clinical Outcomes */}
      <ResultsFilter
        eyebrow="REAL CLIENTS REAL OUTCOMES"
        heading="What People Say"
        headingHighlight="About Working with Meenu"
        categories={HOMEPAGE_TESTIMONIAL_CATEGORIES}
        items={HOMEPAGE_TESTIMONIALS}
      />

      {/* 11. FAQ: Common Inquiries & Clarity */}
      <Faq tight />

      {/* 12. Final Action Band */}
      <CtaBand
        eyebrow="START YOUR JOURNEY"
        headline="Start With A Plan"
        headlineHighlight="Built Around You."
        text="Personalised care, evidence-led protocols, and expert guidance designed around your goals."
        primaryCtaText="Book Your Free Discovery Call"
        secondaryCtaText="Email Meenu"
        trustStatement="Personalised care • Evidence-led • Available globally"
      />
    </>
  )
}
