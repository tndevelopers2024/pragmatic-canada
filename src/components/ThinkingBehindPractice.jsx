import { BookOpen, Search, Leaf, UserRound, House, Activity } from 'lucide-react'

const PILLARS = [
  {
    id: 'evidence',
    title: 'Evidence Informed, With Room for Individual Differences',
    icon: BookOpen,
    iconTheme: 'teal',
    number: '01',
    paragraphs: [
      'I use peer-reviewed nutrition research to inform my work. However, research findings need to be interpreted in context.',
      'A recommendation that is useful for one person may not be appropriate for another. I consider the strength and limitations of the available evidence alongside individual circumstances before applying it to everyday food choices.'
    ]
  },
  {
    id: 'understanding',
    title: 'Understanding Before Recommending',
    icon: Search,
    iconTheme: 'amber',
    number: '02',
    paragraphs: [
      'Symptoms, food preferences and nutritional needs can have different contributing factors. I avoid assuming that one food, supplement or dietary approach is the answer for everyone.',
      "Understanding the person's history and circumstances helps make recommendations more relevant."
    ]
  },
  {
    id: 'food-first',
    title: 'Food-First and Practical',
    icon: Leaf,
    iconTheme: 'mint',
    number: '03',
    paragraphs: [
      'I prioritise food choices, dietary variety and nutritional adequacy. Supplements may be considered when there is a reasonable nutritional basis for doing so, but they are not automatically included in every plan.',
      "Recommendations should be useful, accessible and compatible with the person's usual eating habits."
    ]
  },
  {
    id: 'personalisation',
    title: 'Personalisation Rather Than Templates',
    icon: UserRound,
    iconTheme: 'teal',
    number: '04',
    paragraphs: [
      'There is no single gut-health diet or universal athlete meal plan.',
      'Two people with similar concerns or training demands may have different nutritional requirements. Plans are adapted to individual preferences, food tolerance, activity, routines and practical needs.'
    ]
  },
  {
    id: 'real-life',
    title: 'Built Around Real Life',
    icon: House,
    iconTheme: 'amber',
    number: '05',
    paragraphs: [
      'Nutrition needs to work beyond the consultation.',
      "I consider Indian food patterns, family meals, work schedules, travel, training commitments, food availability and the individual's ability to make changes consistently."
    ]
  },
  {
    id: 'behaviour',
    title: 'Sustainable Behaviour Change',
    icon: Activity,
    iconTheme: 'mint',
    number: '06',
    paragraphs: [
      'Knowing what to eat and being able to follow it consistently are not always the same thing.',
      'I consider eating patterns, daily routines, practical barriers and individual preferences when helping people make changes. The focus is on building habits that can be maintained rather than relying on short-term motivation or rigid rules.'
    ]
  }
]

export default function ThinkingBehindPractice() {
  return (
    <section
      className="thinking-practice-section"
      id="thinking-behind-practice"
      aria-label="The Thinking Behind My Practice"
    >
      <div className="thinking-practice-container">
        
        {/* Centered Editorial Header */}
        <div className="thinking-practice-header">
          <span className="thinking-practice-eyebrow">CLINICAL PHILOSOPHY</span>
          <h2 className="thinking-practice-title">The Thinking Behind My Practice</h2>
          <p className="thinking-practice-lead">Nutrition should work in real life.</p>
        </div>

        {/* 6-Pillar Modern Card Grid */}
        <div className="thinking-practice-grid">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon
            return (
              <article
                key={pillar.id}
                className={`thinking-card thinking-card-${pillar.iconTheme}`}
              >
                <div className="thinking-card-top-row">
                  <div className={`thinking-icon-badge badge-${pillar.iconTheme}`} aria-hidden="true">
                    <Icon size={22} strokeWidth={2.2} />
                  </div>
                  <span className="thinking-card-number">{pillar.number}</span>
                </div>

                <h3 className="thinking-card-title">{pillar.title}</h3>

                <div className="thinking-card-body">
                  {pillar.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </article>
            )
          })}
        </div>

      </div>
    </section>
  )
}
