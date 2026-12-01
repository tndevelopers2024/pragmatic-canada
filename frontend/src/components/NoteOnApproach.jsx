export default function NoteOnApproach() {
  return (
    <section
      className="note-approach-section"
      id="note-on-approach"
      aria-labelledby="note-approach-heading"
    >
      <div className="note-approach-container">
        <div className="note-approach-grid">
          
          {/* Left Column: Eyebrow & Heading */}
          <div className="note-approach-heading-col">
            <span className="note-approach-eyebrow">A THOUGHTFUL APPROACH TO NUTRITION</span>
            <h2 id="note-approach-heading" className="note-approach-title">
              A Note on <span className="note-approach-title-emphasis">My Approach</span>
            </h2>
            
          </div>

          {/* Right Column: 3 Editorial Paragraphs */}
          <div className="note-approach-body-col">
            <p className="note-approach-lead">
              I value careful listening, sound nutritional reasoning and honest communication. I do not assume that every concern has a simple dietary explanation, or that every person needs the same level of intervention.
            </p>
            <p>
              When a concern requires medical assessment, diagnosis or treatment, I encourage the individual to work with the appropriate healthcare professional. Nutrition guidance should complement, not replace, appropriate medical care.
            </p>
            <p>
              My role is to make nutrition science understandable and translate it into practical food and lifestyle choices that fit real life.
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}
