import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  MapPin,
  Mail,
  Send,
  Calendar,
  Globe2,
  ArrowRight
} from 'lucide-react'
import PageHero from '../components/PageHero'
import { useSeo } from '../components/Seo'
import { useBook } from '../context/bookContext'
import SocialLinks from '../components/SocialLinks'
import { EMAIL, LOCATION, HPR_ID, MAJOR_LOCATIONS, emailLink } from '../data/site'
import './contact.css'

export default function ContactPage() {
  useSeo(
    'Contact Pragmatic Nutrition | Get Expert Nutrition Advice & Support',
    'Email Meenu Balaji, M.H.Sc, in Vancouver, BC about gut health, sports nutrition and personalised online nutrition support.'
  )

  const openBook = useBook()
  const [searchParams] = useSearchParams()
  const interest = (searchParams.get('plan') || searchParams.get('course'))?.trim().slice(0, 200)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [errorMsg, setErrorMsg] = useState('')
  const [honeypot, setHoneypot] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    concern: interest ? 'Other Nutrition Query' : 'Gut Health (IBS, Bloating, Acidity, GERD)',
    mode: 'Online Video Call',
    message: interest ? `I would like to enquire about ${interest}.` : ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    setErrorMsg('')
    try {
      const res = await fetch('/api/send-mail', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, website: honeypot })
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.ok) throw new Error(data.error || 'Could not send your message.')
      setStatus('sent')
    } catch (err) {
      setErrorMsg(err.message || 'Could not send your message.')
      setStatus('error')
    }
  }

  const inquiryEmailUrl = emailLink(
    `Hi Meenu, I would like to inquire about a consultation.\nName: ${formData.name}\nEmail: ${formData.email}\nConcern: ${formData.concern}\nPreferred mode: ${formData.mode}\nMessage: ${formData.message || 'I would like to consult with you.'}`
  )

  return (
    <div className="contact-page">
      <PageHero
        title="Contact Us"
        blurb="Stay connected with Pragmatic Nutrition. Don't hesitate to reach out — we're excited to hear from you and support you on your journey towards a healthier, happier you."
        badge="GET IN TOUCH"
      />

      <section className="contact-main-section">
        <div className="contact-container">
          <div className="contact-grid">
            {/* Left: Contact Info & Channels */}
            <div className="contact-info-col">
              <div className="contact-badge-pill">
                <Globe2 size={15} aria-hidden="true" />
                <span>Online Consultations</span>
              </div>

              <h2 className="contact-heading">We are here to support your health journey</h2>
              <p className="contact-subhead">
                For enquiries about gut health, sports nutrition, child nutrition or building sustainable habits, email Meenu or use the form on this page.
              </p>

              <div className="contact-cards-list">
                {/* Email */}
                <div className="contact-channel-card">
                  <div className="contact-channel-icon email">
                    <Mail size={22} aria-hidden="true" />
                  </div>
                  <div className="contact-channel-body">
                    <span className="contact-channel-label">Email Us</span>
                    <a href={`mailto:${EMAIL}`} className="contact-channel-value">
                      {EMAIL}
                    </a>
                    <p className="contact-channel-note">For consultation and business enquiries</p>
                  </div>
                </div>

                {/* Location */}
                <div className="contact-channel-card">
                  <div className="contact-channel-icon map">
                    <MapPin size={22} aria-hidden="true" />
                  </div>
                  <div className="contact-channel-body">
                    <span className="contact-channel-label">Based in</span>
                    <span className="contact-channel-value">{LOCATION}</span>
                  </div>
                </div>


              </div>

              {/* Discovery Call Card */}
              <div className="contact-discovery-card">
                <div className="contact-discovery-icon">
                  <Calendar size={24} aria-hidden="true" />
                </div>
                <div className="contact-discovery-text">
                  <h3>Prefer a 1-on-1 Discovery Call?</h3>
                  <p>Book a free 15-minute call with Meenu to assess your goals and find the right program fit.</p>
                </div>
                <button type="button" className="btn btn-primary" onClick={openBook}>
                  Schedule Call
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>

              {/* Social Channels */}
              <div className="contact-social-wrapper">
                <span className="contact-social-title">Follow Meenu on Social Media</span>
                <SocialLinks />
              </div>
            </div>

            {/* Right: Contact Inquiry Form */}
            <div className="contact-form-col">
              <div className="contact-form-panel">
                {status === 'sent' ? (
                  <div className="contact-success-state">
                    <h3>Thank you, your message has been sent</h3>
                    <p>
                      Meenu's team will reply by email.
                    </p>
                    <button
                      type="button"
                      className="btn btn-secondary contact-reset-btn"
                      onClick={() => setStatus('idle')}
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="contact-form-header">
                      <h3>Send a Message</h3>
                      <p>Fill out the form and your message will be emailed straight to Meenu.</p>
                    </div>

                    <form className="contact-form" onSubmit={handleSubmit}>
                      <label className="contact-field-group">
                        <span className="contact-field-label">Your Name *</span>
                        <input
                          type="text"
                          name="name"
                          required
                          autoComplete="name"
                          value={formData.name}
                          onChange={handleChange}
                          className="contact-input"
                        />
                      </label>

                      <label className="contact-field-group">
                        <span className="contact-field-label">Email Address *</span>
                        <input
                          type="email"
                          name="email"
                          required
                          autoComplete="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="contact-input"
                        />
                      </label>

                      <div className="contact-form-row">
                        <label className="contact-field-group">
                          <span className="contact-field-label">Area of Health Concern</span>
                          <select
                            name="concern"
                            value={formData.concern}
                            onChange={handleChange}
                            className="contact-select"
                          >
                            <option value="Gut Health (IBS, Bloating, Acidity, GERD)">Gut Health (IBS, Bloating, Acidity, GERD)</option>
                            <option value="Sports & Athletic Fuelling">Sports &amp; Athletic Fuelling</option>
                            <option value="Youth Athlete Nutrition">Youth Athlete Nutrition</option>
                            <option value="Child & Teen Nutrition">Child &amp; Teen Nutrition</option>
                            <option value="ADHD Nutrition Support">ADHD Nutrition Support</option>
                            <option value="Type 2 Diabetes / Pre-diabetes">Type 2 Diabetes / Pre-diabetes</option>
                            <option value="PCOS / Hormonal Health">PCOS / Hormonal Health</option>
                            <option value="Sustainable Weight Management">Sustainable Weight Management</option>
                            <option value="Other Nutrition Query">Other Nutrition Query</option>
                          </select>
                        </label>

                        <label className="contact-field-group">
                          <span className="contact-field-label">Preferred Mode</span>
                          <select
                            name="mode"
                            value={formData.mode}
                            onChange={handleChange}
                            className="contact-select"
                          >
                            <option value="Online Video Call">Online Video Call (Zoom / Google Meet)</option>
                            <option value="Email">Email</option>
                          </select>
                        </label>
                      </div>

                      <label className="contact-field-group">
                        <span className="contact-field-label">How can Meenu help you? (Optional)</span>
                        <textarea
                          name="message"
                          rows="4"
                          placeholder="Tell us briefly about your current symptoms, health goals, or specific dietary questions..."
                          value={formData.message}
                          onChange={handleChange}
                          className="contact-textarea"
                        />
                      </label>

                      {/* Honeypot: hidden from real users, bots tend to fill it */}
                      <input
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                        style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
                      />

                      {status === 'error' && (
                        <p role="alert" style={{ color: '#b42318', fontSize: '0.9rem', margin: 0 }}>
                          {errorMsg}{' '}
                          <a href={inquiryEmailUrl}>
                            Open an email draft
                          </a>
                        </p>
                      )}

                      <button
                        type="submit"
                        className="btn btn-primary contact-submit-btn"
                        disabled={status === 'sending'}
                      >
                        <Send size={16} aria-hidden="true" />
                        {status === 'sending' ? 'Sending…' : 'Send Message'}
                      </button>


                    </form>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="contact-original-copy">
            <h2>Hey there!</h2>
            <p>Thanks for stopping by. Whether you have a burning question about nutrition, need personalized advice, or just want to chat about your wellness goals, we're here to help. Your journey to better health starts with a conversation!</p>
            <h3>Our Commitment to You</h3>
            <p>At Pragmatic Nutrition, we're passionate about empowering you with the knowledge and support you need to thrive. Our team of nutrition experts is dedicated to providing trustworthy guidance and practical tips that fit seamlessly into your lifestyle.</p>
            <h3>How Can We Assist You?</h3>
            <p>Got a specific dietary concern? Looking for tips to boost your energy levels? Interested in our upcoming workshops or one-on-one consultations? Whatever it is, drop us a message using the form above and we'll get back to you promptly.</p>
            <h3>Stay Connected</h3>
            <p>Want to stay updated on the latest in nutrition trends, healthy recipes, and exclusive offers? Follow us on social media to join a vibrant community of health enthusiasts like yourself, or contact us about newsletter updates.</p>
            <h3>Let's Get Started</h3>
            <p>Don't hesitate to reach out! We're excited to hear from you and support you on your journey towards a healthier, happier you.</p>
            <p>Looking forward to hearing from you,<br />Meenu Balaji<br />Founder &amp; Chief Nutritionist</p>
          </div>

          {/* Bottom Trust Banner */}
          <div className="contact-trust-bar">
            <div className="contact-trust-item">
              <strong>HPR ID</strong>
              <span>{HPR_ID}</span>
            </div>
            <div className="contact-trust-divider" aria-hidden="true" />
            <div className="contact-trust-item">
              <strong>Clinical Leadership</strong>
              <span>Meenu Balaji, M.H.Sc (Food Science &amp; Nutrition)</span>
            </div>
            <div className="contact-trust-divider" aria-hidden="true" />
            <div className="contact-trust-item">
              <strong>Clients Served Globally</strong>
              <span>{MAJOR_LOCATIONS}</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
