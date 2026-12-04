import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  HeartPulse,
  ShieldCheck,
  Plus,
  Apple,
  CalendarClock,
  Utensils,
  Info,
  FlaskConical,
  Fish,
  Pill
} from 'lucide-react'
import PageHero from '../components/PageHero'
import { useSeo } from '../components/Seo'
import source from '../data/moreCareSourceContent.json'
import './childNutrition.css'

const adhd = source['adhd-nutrition']
const adhdEatingPatternsImage = '/images/heroes/adhd.webp'
const adhdFamilyImage = '/images/more-care/adhd-family-food-education.jpg'
const EVERYDAY_EATING_TOPICS = [
  {
    number: '01',
    title: 'Irregular meal routines',
    icon: CalendarClock,
    description:
      'Busy school days, distractions and changes in routine can make regular meals difficult. Predictable meal and snack opportunities can help families establish a more consistent eating pattern.'
  },
  {
    number: '02',
    title: 'Selective eating and sensory preferences',
    icon: Utensils,
    description:
      'Some children prefer familiar foods and may find unfamiliar textures, smells or appearances difficult to accept. Food exploration can be gradual and should not involve pressure or force.'
  },
  {
    number: '03',
    title: 'Appetite changes',
    icon: HeartPulse,
    description:
      "Appetite can vary with age, activity, sleep, routine and individual circumstances. Some ADHD medications can also affect appetite. If a child has a persistent change in appetite, growth or eating behaviour, parents should discuss this with the child's prescribing healthcare professional."
  },
  {
    number: '04',
    title: 'Food variety and nutritional adequacy',
    icon: Apple,
    description:
      'A varied diet can provide the range of nutrients children need for everyday health. When a child eats a limited selection of foods, it can be useful to review their overall food variety and seek appropriate professional advice if nutritional adequacy is a concern.'
  }
]

const COMFORTABLE_MEALTIME_APPROACHES = [
  {
    number: '01',
    text: 'Keep meal and snack opportunities reasonably predictable.'
  },
  {
    number: '02',
    text: 'Offer familiar foods alongside small opportunities to explore something new.'
  },
  {
    number: '03',
    text: 'Respect sensory preferences while allowing gradual food exposure.'
  },
  {
    number: '04',
    text: 'Avoid forcing children to finish everything on their plate.'
  },
  {
    number: '05',
    text: 'Keep mealtimes calm and reduce unnecessary distractions where practical.'
  },
  {
    number: '06',
    text: 'Involve children in age-appropriate food preparation and meal choices.'
  },
  {
    number: '07',
    text: 'Focus on consistency and food variety rather than perfection.'
  }
]

const NUTRITION_RESEARCH_TOPICS = [
  {
    number: '01',
    title: 'Nutritional adequacy',
    icon: Apple,
    description:
      'Children need sufficient energy and nutrients for normal growth and everyday health. This is relevant to all children, whether or not they have ADHD.'
  },
  {
    number: '02',
    title: 'Food additives',
    icon: FlaskConical,
    description:
      'Research has investigated whether certain artificial food colours may affect behaviour in some children. This does not establish that food additives cause ADHD, and broad food elimination is not justified for every child.'
  },
  {
    number: '03',
    title: 'Omega-3 supplements',
    icon: Fish,
    description:
      'Research has examined omega-3 fatty acids in relation to ADHD, but findings do not establish supplements as a replacement for standard ADHD care.'
  },
  {
    number: '04',
    title: 'Micronutrients',
    icon: Pill,
    description:
      'Iron, zinc and other nutrients have important roles in normal body function. Supplementation should not be based on an ADHD diagnosis alone. Concerns about deficiency should be discussed with an appropriate healthcare professional.'
  },
  {
    number: '05',
    title: 'Gut health',
    icon: HeartPulse,
    description:
      'Digestive symptoms can occur in children for many reasons. The presence of ADHD does not establish a gut microbiome problem, impaired nutrient absorption or a need for restrictive diets.'
  }
]

const PARENT_PRECAUTIONS = [
  'Do not remove multiple food groups without an appropriate clinical reason and professional guidance.',
  'Do not start supplements or high-dose nutrients based solely on online ADHD advice.',
  'Do not stop or alter prescribed medication because of a dietary recommendation.',
  "Do not assume that a child's food preferences indicate a deficiency.",
  'Do not interpret digestive symptoms as proof of a gut-brain imbalance.'
]

const ADHD_FAQS = [
  {
    number: '01',
    question: 'Can nutrition treat ADHD?',
    paragraphs: [
      'No. Nutrition is not a treatment or cure for ADHD. A balanced and varied diet supports general health, but it should not replace evidence-based ADHD care.'
    ]
  },
  {
    number: '02',
    question: 'Does sugar cause ADHD or hyperactivity?',
    paragraphs: [
      "ADHD is a neurodevelopmental condition and is not caused by eating sugar. Children's responses to foods and eating occasions can vary, but sugar should not be presented as the cause of ADHD."
    ]
  },
  {
    number: '03',
    question: 'Should children with ADHD avoid food colours?',
    paragraphs: [
      'Research has examined possible behavioural effects of certain artificial food colours in some children. This does not mean all children with ADHD need to avoid food colours or follow a restrictive diet.'
    ]
  },
  {
    number: '04',
    question: 'Can omega-3 supplements help children with ADHD?',
    paragraphs: [
      "Omega-3 supplements have been studied, but the evidence does not establish them as an ADHD treatment. Parents should discuss supplement use with their child's healthcare professional."
    ]
  },
  {
    number: '05',
    question: 'What if my child with ADHD is a very selective eater?',
    paragraphs: [
      'Start by observing food preferences, accepted textures and everyday eating routines. Offer familiar foods alongside gradual opportunities to explore other foods without pressure. Persistent or severe food restriction, nutritional concerns or growth concerns should be assessed by an appropriately qualified healthcare professional.'
    ]
  },
  {
    number: '06',
    question: "What if ADHD medication affects my child's appetite?",
    paragraphs: [
      "Some ADHD medications can affect appetite. Do not change medication or its timing independently. Discuss persistent appetite changes, weight concerns or difficulties maintaining adequate food intake with the prescribing professional."
    ]
  },
  {
    number: '07',
    question: 'Can I book an ADHD-specific nutrition consultation?',
    paragraphs: [
      'Pragmatic Nutrition does not offer ADHD diagnosis, treatment or condition-specific dietary management in British Columbia. Families looking for general food education and practical meal-planning guidance can explore our Child & Teen Nutrition service.'
    ],
    renderContent: () => (
      <p>
        Pragmatic Nutrition does not offer ADHD diagnosis, treatment or condition-specific dietary management in British Columbia. Families looking for general food education and practical meal-planning guidance can explore our{' '}
        <Link to="/more-care/child-teen-nutrition">Child &amp; Teen Nutrition</Link> service.
      </p>
    )
  }
]

function Chapter({ title, eyebrow, children, tinted = false, id, className = '' }) {
  return (
    <section id={id} className={`cn-section ${tinted ? 'cn-section-tint' : ''} ${className}`}>
      <div className="cn-container">
        {(title || eyebrow) && (
          <header className="cn-section-heading">
            {eyebrow && <p className="cn-eyebrow">{eyebrow}</p>}
            {title && <h2>{title}</h2>}
          </header>
        )}
        {children}
      </div>
    </section>
  )
}

export default function AdhdNutritionPage() {
  useSeo(
    'ADHD and Nutrition: What Parents Should Know',
    'Practical food education for parents on appetite, food preferences and mealtime routines for children with ADHD.'
  )

  const [openFaq, setOpenFaq] = useState(0)

  return (
    <div className="cn-page adhd-dedicated-page" data-source-url={adhd.sourceUrl}>
      <PageHero heroKey="/more-care/adhd-nutrition" />

      {/* Everyday eating patterns */}
      <Chapter tinted id="root-cause">
        <div className="cn-section-heading">
          <p className="cn-eyebrow">FOOD &amp; EVERYDAY ROUTINES</p>
          <h2>ADHD and Everyday Eating Patterns</h2>
        </div>
        <div className="adhd-root-media-frame">
          <img
            src={adhdEatingPatternsImage}
            alt="Mother and child smiling together at a sunlit wooden table while adding pumpkin seeds to a nourishing oat and fruit breakfast bowl"
            className="adhd-root-img"
            loading="lazy"
          />
        </div>
        <div className="cn-reading">
          <p className="placeholder-desc">
            ADHD can affect daily routines in different ways. Some children may become distracted during meals, forget to eat, struggle with transitions or have strong preferences around food textures, tastes and presentation.
          </p>
          <p className="placeholder-desc">
            These experiences vary from child to child. They should not automatically be interpreted as nutritional deficiencies or evidence that a particular food is causing ADHD symptoms.
          </p>
          <p className="adhd-root-lead">Parents may find it helpful to consider:</p>
        </div>
        <div className="adhd-root-cause-grid">
          {EVERYDAY_EATING_TOPICS.map((topic) => {
            const TopicIcon = topic.icon
            return (
              <article className="cn-card adhd-root-card" key={topic.number}>
                <div className="cn-card-top">
                  <span className="cn-icon" aria-hidden="true">
                    <TopicIcon size={22} strokeWidth={1.8} />
                  </span>
                  <span className="cn-number" aria-hidden="true">{topic.number}</span>
                </div>
                <h3>{topic.title}</h3>
                <p>{topic.description}</p>
              </article>
            )
          })}
        </div>
      </Chapter>

      {/* Building More Comfortable Mealtimes */}
      <Chapter id="comfortable-mealtimes" className="adhd-mealtimes-section">
        <div className="adhd-mealtimes-wrap">
          <div className="cn-section-heading">
            <p className="cn-eyebrow">PRACTICAL MEALTIME GUIDANCE</p>
            <h2>Building More Comfortable Mealtimes</h2>
          </div>
          <div className="adhd-mealtimes-intro">
            <p className="placeholder-desc">
              A positive mealtime environment can make everyday eating easier for children and parents.
            </p>
            <h3 className="adhd-mealtimes-subheading">Consider these practical approaches:</h3>
          </div>
          <ol className="adhd-mealtimes-grid">
            {COMFORTABLE_MEALTIME_APPROACHES.map((item) => (
              <li className="cn-card adhd-mealtime-card" key={item.number}>
                <span className="adhd-mealtime-num" aria-hidden="true">{item.number}</span>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
          <div className="adhd-mealtimes-closing">
            <p>There is no need to turn every meal into a lesson or every unfamiliar food into a challenge.</p>
          </div>
        </div>
      </Chapter>

      {/* Section 1: What Does Nutrition Research Say About ADHD? */}
      <Chapter id="adhd-nutrition-research" className="adhd-research-section">
        <div className="adhd-section-inner">
          <div className="cn-section-heading">
            <p className="cn-eyebrow">NUTRITION RESEARCH &amp; EVIDENCE</p>
            <h2>What Does Nutrition Research Say About ADHD?</h2>
          </div>
          <div className="adhd-section-intro">
            <p>
              Nutrition research has explored several areas, including overall dietary patterns, micronutrient intake, food additives, omega-3 fatty acids and the effects of dietary supplements.
            </p>
            <p>
              However, evidence in these areas is varied. Findings from individual studies should not be interpreted as proof that a particular food, nutrient or dietary approach treats ADHD.
            </p>
            <div className="adhd-research-accent-line" aria-hidden="true" />
            <h3 className="adhd-section-subheading">A few important distinctions:</h3>
          </div>
          <div className="adhd-research-editorial-list" role="list">
            {NUTRITION_RESEARCH_TOPICS.map((topic) => {
              const IconComponent = topic.icon
              return (
                <article
                  className="adhd-research-row"
                  key={topic.number}
                  role="listitem"
                >
                  <div className="adhd-research-row-lead">
                    <span className="adhd-research-row-num" aria-hidden="true">
                      {topic.number}
                    </span>
                    <div className="adhd-research-row-icon-wrap" aria-hidden="true">
                      <IconComponent className="adhd-research-row-icon" />
                    </div>
                  </div>
                  <div className="adhd-research-row-body">
                    <h3 className="adhd-research-row-title">{topic.title}</h3>
                    <p className="adhd-research-row-text">{topic.description}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </Chapter>

      {/* Section 2: What Parents Should Avoid */}
      <Chapter id="adhd-parent-guidance" className="adhd-guidance-section">
        <div className="adhd-section-inner">
          <div className="cn-section-heading">
            <p className="cn-eyebrow">PRACTICAL GUIDANCE FOR PARENTS</p>
            <h2>What Parents Should Avoid</h2>
          </div>
          <div className="adhd-section-intro">
            <p>
              There is no universal ADHD diet. Be cautious of programmes that promise to improve attention, eliminate hyperactivity or change behaviour through restrictive food plans.
            </p>
            <h3 className="adhd-section-subheading">In particular:</h3>
          </div>
          <ul className="adhd-guidance-grid">
            {PARENT_PRECAUTIONS.map((item, idx) => (
              <li className="cn-card adhd-guidance-card" key={idx}>
                <span className="adhd-guidance-icon" aria-hidden="true">
                  <Info size={18} strokeWidth={2} />
                </span>
                <p>{item}</p>
              </li>
            ))}
          </ul>
          <div className="adhd-guidance-closing">
            <ShieldCheck size={20} strokeWidth={1.9} aria-hidden="true" />
            <p>
              For ADHD diagnosis, medication decisions, growth concerns, suspected deficiencies or persistent feeding difficulties, consult the child's appropriate healthcare professionals.
            </p>
          </div>
        </div>
      </Chapter>

      {/* Section 3: Supporting Families with Practical Food Education */}
      <Chapter id="adhd-family-support" className="adhd-family-section">
        <div className="adhd-section-inner">
          <div className="adhd-family-card">
            <div className="adhd-family-content">
              <p className="cn-eyebrow">PRACTICAL NUTRITION EDUCATION</p>
              <h2>Supporting Families with Practical Food Education</h2>
              <p className="adhd-family-intro">
                Every family has different routines, food preferences and practical constraints. General child and teen nutrition education can help parents think through everyday meal planning, food variety and age-appropriate eating routines.
              </p>
              <p className="adhd-family-main">
                At Pragmatic Nutrition, our broader Child &amp; Teen Nutrition service focuses on general food choices, practical Indian meal ideas, school tiffins, snack planning and family mealtime routines.
              </p>
              <div className="adhd-family-actions">
                <Link to="/more-care/child-teen-nutrition" className="btn btn-primary adhd-family-cta">
                  Explore Child &amp; Teen Nutrition
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="adhd-family-aside">
              <div className="adhd-family-media-frame">
                <img
                  src={adhdFamilyImage}
                  alt="Indian school tiffin box packed with mini vegetable uttapam, paratha triangles, cucumber and carrot sticks, cut fruit, roasted makhana and almonds beside yogurt, oat energy bites and a water bottle"
                  className="adhd-family-img"
                  loading="lazy"
                />
              </div>
              <div className="adhd-family-scope">
                <Info size={18} strokeWidth={2} aria-hidden="true" />
                <p>
                  This service does not provide ADHD assessment, diagnosis, treatment or condition-specific dietary management.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Chapter>

      {/* Frequently Asked Questions */}
      <Chapter title="Frequently Asked Questions" className="cn-faq-section">
        <div className="cn-faq-list">
          {ADHD_FAQS.map((item, i) => (
            <article
              className={`cn-faq-item ${openFaq === i ? 'is-open' : ''}`}
              key={item.question}
            >
              <h3>
                <button
                  type="button"
                  className="faq-question-btn cn-faq-trigger"
                  aria-expanded={openFaq === i}
                  aria-controls={`adhd-faq-answer-${i}`}
                  id={`adhd-faq-question-${i}`}
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="cn-faq-number">{item.number}</span>
                  <span>{item.question}</span>
                  <Plus size={19} className="cn-faq-plus" aria-hidden="true" />
                </button>
              </h3>
              <div
                className="cn-faq-answer"
                id={`adhd-faq-answer-${i}`}
                role="region"
                aria-labelledby={`adhd-faq-question-${i}`}
                hidden={openFaq !== i}
              >
                {item.renderContent ? (
                  item.renderContent()
                ) : (
                  item.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="cn-contact-line">
          <h3>{adhd.tail[0]}</h3>
          <Link to="/contact" className="btn btn-secondary cn-button-secondary">
            {adhd.tail[1]}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

      </Chapter>

      {/* About Pragmatic Nutrition */}
      <Chapter title="About Pragmatic Nutrition" tinted className="pn-about-pragmatic-section">
        <div className="pn-about-pragmatic-layout">
          <div className="pn-about-pragmatic-identity">
            <h3 className="pn-about-practitioner">Meenu Balaji, M.H.Sc. Food Science &amp; Nutrition</h3>
            <p className="pn-about-designation">Founder &amp; Chief Nutritionist, Pragmatic Nutrition</p>
            <p className="pn-about-experience">14+ years of nutrition practice across India, the UK and New Zealand.</p>
          </div>
          <div className="pn-about-scope">
            <p>
              Pragmatic Nutrition provides general food and lifestyle education within the practitioner&apos;s qualifications and applicable scope of practice. This information is educational and does not replace medical assessment, diagnosis or treatment. Children with ADHD should continue to receive appropriate care from their healthcare team.
            </p>
          </div>
        </div>
      </Chapter>

      {/* Related More Care Navigation */}
      <Chapter title="Explore More Nutrition Services" className="cn-related">
        <nav aria-label="Other nutrition services">
          <Link to="/more-care/child-teen-nutrition">
            Child &amp; Teen Nutrition
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link to="/more-care/weight-loss">
            Weight Loss
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </nav>
      </Chapter>
    </div>
  )
}
