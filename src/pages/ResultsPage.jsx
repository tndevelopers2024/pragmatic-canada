import { Quote, ExternalLink, Apple, Heart, Scale, Users, Trophy, CheckCircle2 } from 'lucide-react'
import PageHero from '../components/PageHero'
import { useSeo } from '../components/Seo'
import { useBook } from '../context/bookContext'
import { Chapter } from './ChildNutritionPage'
import content from '../data/resultsContent.json'
import sai from '../assets/Sai-ameya.avif'
import charita from '../assets/charita.avif'
import aahana from '../assets/aahana-singh4.avif'
import dhairya from '../assets/dhairya.avif'
import meenuPortrait from '../assets/Faithfully Enhanced Portrait.png'
import './resultsPage.css'

const photos = { sai, charita, aahana, dhairya }
const serviceIcons = { Apple, Heart, Scale, Users, Trophy }

export default function ResultsPage() {
  const openBook = useBook()
  useSeo('Results', content.testimonialsTitle)
  return (
    <div className="cn-page rp-page" data-source-url={content.sourceUrl}>
      <PageHero title="Results" />

      <Chapter
        title={content.testimonialsTitle}
        eyebrow={content.testimonialsEyebrow}
        id="client-testimonials"
        className="rp-testimonials-chapter"
      >
        <div
          className="testimonials-grid"
          role="region"
          aria-label="Client experiences and testimonials"
        >
          {content.testimonials.map((item) => (
            <article className="testimonial-card" key={item.client || item.name}>
              <div className="testimonial-card-header">
                <span className="testimonial-category">{item.category}</span>
                <Quote size={22} className="testimonial-quote-icon" aria-hidden="true" />
              </div>

              <blockquote className="testimonial-quote">
                {item.paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
                {item.editorialNote && (
                  <p className="testimonial-editorial-note">
                    *{item.editorialNote}
                  </p>
                )}
              </blockquote>

              <div className="testimonial-divider" aria-hidden="true" />

              <footer className="testimonial-footer">
                <span className="cn-avatar" aria-hidden="true">{item.initials}</span>
                <div className="testimonial-meta">
                  <h3 className="testimonial-client-name">{item.client || item.name}</h3>
                  {item.organisation && (
                    <p className="testimonial-client-org">{item.organisation}</p>
                  )}
                  {item.reviewLink && (
                    <a
                      href={item.reviewLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="testimonial-review-link"
                      aria-label={`View Google Review by ${item.client} (opens in new tab)`}
                    >
                      <span>{item.reviewLink.label}</span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </footer>
            </article>
          ))}
        </div>

        <p className="testimonial-disclaimer">{content.disclaimer}</p>
      </Chapter>

      <Chapter title={content.athletesTitle} tinted>
        <p className="cn-section-lead">{content.athletesIntro}</p>
        <div className="rp-athletes">
          {content.athletes.map((athlete) => (
            <article className="cn-card rp-athlete" key={athlete.name}>
              <div className="rp-athlete-photo">
                <img
                  src={photos[athlete.image]}
                  alt={athlete.name}
                  width="600"
                  height="800"
                  loading="lazy"
                />
              </div>
              <div className="rp-athlete-copy">
                <span className="cn-tag">{athlete.sport}</span>
                <h3>{athlete.name}</h3>
                <div className="rp-athlete-achievements">
                  {athlete.achievements.map((text) => (
                    <p key={text}>{text}</p>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
        {content.athletesDisclaimer && (
          <p className="rp-athletes-disclaimer">{content.athletesDisclaimer}</p>
        )}
      </Chapter>

      {content.services && (
        <Chapter
          title={content.servicesTitle}
          eyebrow={content.servicesEyebrow}
          id="nutrition-services"
          className="rp-services-chapter"
        >
          {content.servicesIntro && (
            <p className="cn-section-lead">{content.servicesIntro}</p>
          )}

          <div
            className="rp-services-grid"
            role="region"
            aria-label="Nutrition support areas"
          >
            {content.services.map((service, index) => {
              const Icon = serviceIcons[service.icon] || Apple
              const num = service.number || String(index + 1).padStart(2, '0')
              return (
                <article className="cn-card rp-service-card" key={service.title}>
                  <div className="cn-card-top">
                    <span className="cn-icon">
                      <Icon size={22} strokeWidth={2} aria-hidden="true" />
                    </span>
                    <span className="cn-number" aria-hidden="true">
                      {num}
                    </span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              )
            })}
          </div>

          {content.servicesClosing && (
            <p className="rp-services-closing">{content.servicesClosing}</p>
          )}
        </Chapter>
      )}

      {content.aboutMeenu && (
        <Chapter
          title={content.aboutMeenu.title}
          id="about-meenu"
          className="rp-about-meenu-section"
          tinted
        >
          <div className="cn-expert rp-expert">
            <img
              src={meenuPortrait}
              alt="Meenu Balaji, Founder & Chief Nutritionist of Pragmatic Nutrition"
              width="480"
              height="600"
              loading="lazy"
            />
            <div className="rp-expert-body">
              {content.aboutMeenu.intro.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}

              <p className="rp-expert-qualifications-intro">
                {content.aboutMeenu.qualificationsIntro}
              </p>

              <ul className="cn-checklist rp-expert-checklist">
                {content.aboutMeenu.qualifications.map((item, i) => (
                  <li key={i}>
                    <CheckCircle2 size={18} strokeWidth={2} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="rp-expert-closing">{content.aboutMeenu.closing}</p>
            </div>
          </div>
        </Chapter>
      )}

      {content.journeyCta && (
        <section
          className="transform-health-section rp-journey-section"
          aria-label={content.journeyCta.heading}
        >
          <div className="transform-health-container">
            <h2 className="transform-health-heading">{content.journeyCta.heading}</h2>
            <p className="transform-health-desc">{content.journeyCta.description}</p>
            <div className="transform-health-action">
              <button
                type="button"
                className="transform-health-btn"
                onClick={openBook}
                aria-label={content.journeyCta.buttonText}
              >
                <span>{content.journeyCta.buttonText}</span>
                <span className="btn-arrow" aria-hidden="true">&rarr;</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {content.disclaimerSection && (
        <section
          className="section bg-white rp-disclaimer-section"
          aria-label={content.disclaimerSection.title}
        >
          <div className="section-inner sec-wide">
            <div className="working-card-editorial">
              <h2 className="working-title">{content.disclaimerSection.title}</h2>
              {content.disclaimerSection.paragraphs.map((text, i) => (
                <p className="working-lead-paragraph" key={i}>
                  {text}
                </p>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
