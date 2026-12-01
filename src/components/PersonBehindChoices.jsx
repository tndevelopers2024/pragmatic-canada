export default function PersonBehindChoices() {
  return (
    <section
      className="person-choices-section"
      id="person-behind-choices"
      aria-labelledby="person-choices-heading"
    >
      <div className="person-choices-container">
        <div className="person-choices-grid">
          
          {/* Left Column: Heading */}
          <div className="person-choices-heading-col">
            <span className="person-choices-eyebrow">INDIVIDUALISED CARE</span>
            <h2 id="person-choices-heading" className="person-choices-title">
              Understanding the Person <span className="person-choices-title-emphasis">Behind the Food Choices</span>
            </h2>
          </div>

          {/* Right Column: 4 Editorial Paragraphs */}
          <div className="person-choices-body-col">
            <p className="person-choices-lead">
              A nutrition consultation should be more than a discussion about calories, ingredients or meal timings.
            </p>
            <p>
              I take time to understand the person's food history, current eating patterns, previous experiences, preferences and everyday routine. Where relevant, we also discuss stress, sleep, physical activity, digestive health and other lifestyle factors that may influence nutritional needs.
            </p>
            <p>
              This helps me understand the context behind the concern before suggesting dietary changes.
            </p>
            <p>
              My recommendations are not based on a fixed template. They are shaped by the information available, the person's priorities and what is realistically achievable.
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}
