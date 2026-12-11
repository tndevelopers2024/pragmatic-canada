import { useState } from 'react'
import { Link } from 'react-router-dom'
import './CookieBanner.css'

const CONSENT_KEY = 'pragmatic_cookie_consent'

function readStoredConsent() {
  try {
    const raw = localStorage.getItem(CONSENT_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export default function CookieBanner() {
  const [consent, setConsent] = useState(() => readStoredConsent())
  const [showSettings, setShowSettings] = useState(false)
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true)

  if (consent) return null

  const saveConsent = (analytics) => {
    const next = {
      essential: true,
      analytics,
      timestamp: new Date().toISOString(),
    }
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify(next))
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    setConsent(next)
  }

  return (
    <div
      className="cookie-banner"
      role="dialog"
      aria-label="Cookie consent"
      aria-live="polite"
    >
      <div className="cookie-banner-inner">
        <div className="cookie-banner-text">
          <p className="cookie-banner-title">We value your privacy</p>
          <p className="cookie-banner-desc">
            We use essential cookies to keep this site working properly and optional
            analytics cookies to improve your experience. Read our{' '}
            <Link to="/privacy">Privacy Policy</Link>.
          </p>
        </div>

        {showSettings && (
          <div className="cookie-banner-settings">
            <label className="cookie-setting-row">
              <input type="checkbox" checked disabled />
              <span>Essential cookies (always active)</span>
            </label>
            <label className="cookie-setting-row">
              <input
                type="checkbox"
                checked={analyticsEnabled}
                onChange={(e) => setAnalyticsEnabled(e.target.checked)}
              />
              <span>Analytics cookies</span>
            </label>
          </div>
        )}

        <div className="cookie-banner-actions">
          <button
            type="button"
            className="cookie-btn cookie-btn-secondary"
            onClick={() => saveConsent(false)}
          >
            Reject
          </button>
          {showSettings ? (
            <button
              type="button"
              className="cookie-btn cookie-btn-primary"
              onClick={() => saveConsent(analyticsEnabled)}
            >
              Save preferences
            </button>
          ) : (
            <button
              type="button"
              className="cookie-btn cookie-btn-ghost"
              onClick={() => setShowSettings(true)}
            >
              Settings
            </button>
          )}
          <button
            type="button"
            className="cookie-btn cookie-btn-primary"
            onClick={() => saveConsent(true)}
          >
            Accept all
          </button>
        </div>
      </div>
    </div>
  )
}
