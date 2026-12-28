import { useState } from 'react'
import { AlertCircle, CheckCircle2, Lock, LogOut, Server, ShieldCheck } from 'lucide-react'

const launchChecklist = [
  'Add RK Sir’s verified qualifications, experience, and milestones in src/pages/About.jsx.',
  'Add the official phone and WhatsApp number in src/pages/Contact.jsx and src/pages/Admissions.jsx.',
  'Review starter flashcards, PYQs, and Boss Quiz items in src/data/units.js and src/data/arenaData.js against the 2027 ISC syllabus.',
  'Set GOOGLE_SHEETS_WEBHOOK_URL and ADMIN_PASSCODE inside Netlify → Site configuration → Environment variables.'
]

export default function Admin() {
  const [passcode, setPasscode] = useState('')
  const [status, setStatus] = useState({ type: '', message: '' })
  const [loading, setLoading] = useState(false)
  const [session, setSession] = useState(null)

  const handleLogin = async (e) => {
    e.preventDefault()
    if (!passcode.trim()) {
      setStatus({ type: 'error', message: 'Enter the staff passcode.' })
      return
    }
    setLoading(true)
    setStatus({ type: '', message: '' })

    try {
      const res = await fetch('/.netlify/functions/admin-status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode })
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setStatus({ type: 'error', message: data.error || 'Authentication failed.' })
        return
      }
      setSession(data.config)
      setPasscode('')
    } catch {
      setStatus({
        type: 'error',
        message: 'Admin endpoint unavailable. Test on Netlify or via `netlify dev` (not plain `npm run dev`).'
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page wrap narrow">
      <div className="page-heading">
        <div>
          <span className="eyebrow">PROTECTED STAFF PORTAL</span>
          <h1>Teacher &amp; Admin Console</h1>
          <p>Configuration status is verified server-side. No webhooks or secrets are stored or exposed in browser code.</p>
        </div>
        {session && (
          <button type="button" className="button secondary" onClick={() => setSession(null)}>
            <LogOut size={15} /> Lock Console
          </button>
        )}
      </div>

      {!session ? (
        <form className="form-card" onSubmit={handleLogin}>
          {status.message && (
            <div className="alert error">
              <AlertCircle size={18} />
              <span>{status.message}</span>
            </div>
          )}
          <div className="field">
            <label htmlFor="admin-passcode">Staff Passcode</label>
            <input
              id="admin-passcode"
              type="password"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Enter passcode configured in Netlify"
              autoComplete="current-password"
            />
          </div>
          <button type="submit" className="button primary" disabled={loading}>
            <Lock size={16} /> {loading ? 'Verifying...' : 'Unlock Dashboard'}
          </button>
        </form>
      ) : (
        <div className="form-card">
          <div className="alert success">
            <CheckCircle2 size={18} />
            <span>Authenticated. Last checked: {new Date(session.checkedAt).toLocaleString()}</span>
          </div>

          <div className="contact-item" style={{ borderBottom: '1px solid var(--line)' }}>
            <Server size={22} />
            <div>
              <strong>Google Sheets Webhook</strong>
              <p>
                {session.sheetsWebhookConfigured
                  ? 'Configured securely via Netlify environment variable.'
                  : 'Not set yet. Add GOOGLE_SHEETS_WEBHOOK_URL in Netlify Site configuration.'}
              </p>
            </div>
          </div>

          <div style={{ marginTop: 22 }}>
            <strong style={{ fontSize: 14, color: 'var(--navy)' }}>Pre-Launch Verification Checklist</strong>
            <ul className="admin-checklist">
              {launchChecklist.map((item) => (
                <li key={item}>
                  <ShieldCheck size={16} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  )
}