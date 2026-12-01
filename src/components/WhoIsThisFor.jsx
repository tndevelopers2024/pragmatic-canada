import { CheckCircle2, Clock } from 'lucide-react'

const AUDIENCE_POINTS = [
  'Want to understand their digestive health and improve everyday food habits.',
  'Need practical guidance around bloating, bowel regularity and food choices.',
  'Want to build more balanced and varied eating patterns.',
  'Are navigating changing nutritional needs through different life stages, including perimenopause and menopause.',
  'Want practical nutrition guidance for children and teenagers.',
  'Are looking to support training, competition and everyday sports nutrition.',
  'Have tried multiple diets and want a more individualised, sustainable approach.',
  'Feel overwhelmed by conflicting nutrition information and want clearer guidance.',
  'Prefer familiar Indian foods and realistic meal plans over restrictive templates.'
]

export default function WhoIsThisFor() {
  return (
    <section className="who-for-section" id="who-is-this-for" aria-label="Who Is This For and What Working With Me Looks Like">
      <div className="who-for-container">
        
        {/* Block 1: Who Is This For? */}
        <div className="who-for-block">
          <div className="who-for-header">
            <span className="who-for-eyebrow">CLINICAL FIT &amp; AUDIENCE</span>
            <h2 className="who-for-title">Who Is This For?</h2>
            <p className="who-for-lead">
              My nutrition practice is suited to individuals and families looking for practical, evidence-informed food guidance.
            </p>
            <p className="who-for-subheading">
              This may include people who:
            </p>
          </div>

          <div className="who-for-cards-grid">
            {AUDIENCE_POINTS.map((point, index) => (
              <div key={index} className="who-for-card">
                <div className="who-for-check-icon" aria-hidden="true">
                  <CheckCircle2 size={20} strokeWidth={2.4} />
                </div>
                <div className="who-for-card-content">
                  <p>{point}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Subtle Closing Information Box */}
          <div className="who-for-closing-box">
            <p className="who-for-closing-note">
              Recommendations are tailored to the individual's circumstances and remain within the scope of the nutrition services offered.
            </p>
          </div>
        </div>

        {/* Block 2: What Working With Me Looks Like */}
        <div className="working-with-me-block">
          <div className="working-header-row">
            <span className="working-eyebrow">THE CONSULTATION EXPERIENCE</span>
            <h2 className="working-title">
              What <em>Working With Me</em> Looks Like
            </h2>
          </div>

          <div className="working-card-editorial">
            <div className="working-highlight-pill">
              <Clock size={15} className="pill-clock-icon" aria-hidden="true" />
              <span>A 45-Minute Individual Consultation</span>
            </div>

            <p className="working-lead-paragraph">
              The first consultation is an opportunity to understand your circumstances in detail rather than rushing into a standard meal plan.
            </p>

            <div className="working-pillars-row" aria-label="Consultation Milestones">
              <div className="working-pillar-item">
                <div className="pillar-num">01</div>
                <div className="pillar-content">
                  <strong className="pillar-title">Understanding Your History</strong>
                  <span className="pillar-desc">We discuss your food habits, nutritional concerns, previous dietary changes, preferences and what you hope to achieve.</span>
                </div>
              </div>

              <div className="working-pillar-item">
                <div className="pillar-num">02</div>
                <div className="pillar-content">
                  <strong className="pillar-title">Looking at the Bigger Picture</strong>
                  <span className="pillar-desc">Where relevant, we consider sleep, stress, activity levels, digestive patterns, work and family routines, and other factors that influence everyday nutrition.</span>
                </div>
              </div>

              <div className="working-pillar-item">
                <div className="pillar-num">03</div>
                <div className="pillar-content">
                  <strong className="pillar-title">Making Sense of Your Nutritional Needs</strong>
                  <span className="pillar-desc">I evaluate the information shared and identify the dietary areas that may benefit from attention. Recommendations are based on the available evidence and kept relevant to your needs.</span>
                </div>
              </div>

              <div className="working-pillar-item">
                <div className="pillar-num">04</div>
                <div className="pillar-content">
                  <strong className="pillar-title">Practical Food and Lifestyle Guidance</strong>
                  <span className="pillar-desc">We translate those recommendations into realistic food choices, meal planning and everyday habits, taking your cultural preferences, schedule and access to food into account.</span>
                </div>
              </div>

              <div className="working-pillar-item">
                <div className="pillar-num">05</div>
                <div className="pillar-content">
                  <strong className="pillar-title">Review and Refinement</strong>
                  <span className="pillar-desc">Nutrition is not always a straight line. Feedback and progress help determine whether recommendations need to be adjusted. The aim is to build understanding and consistency rather than dependence on a fixed plan.</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
