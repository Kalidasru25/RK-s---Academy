import { useState } from 'react'
import { CheckCircle2, AlertCircle, MessageCircle, ShieldCheck, Send } from 'lucide-react'

const WHATSAPP_NUMBER = '919947734297'

const initialForm = {
  studentName: '',
  parentName: '',
  phone: '',
  studentClass: 'Class 12',
  board: 'ISC 2027',
  batch: 'Super 30 Batch 2027',
  school: '',
  notes: '',
  consent: false
}

export default function Admissions() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState({ type: '', message: '' })
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
  }

  const validate = () => {
    if (form.studentName.trim().length < 2) return 'Please enter the student’s full name.'
    if (form.parentName.trim().length < 2) return 'Please enter the parent/guardian name.'
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\D/g, '').slice(-10))) {
      return 'Please enter a valid 10-digit Indian mobile number.'
    }
    if (!form.consent) return 'Parent/student privacy consent is required before submitting.'
    return null
  }

  const buildWhatsAppUrl = () => {
    if (!WHATSAPP_NUMBER) return null
    const text = [
      "Hello RK's Academy,",
      `Admission Enquiry — ${form.batch}`,
      `Student: ${form.studentName}`,
      `Parent: ${form.parentName}`,
      `Class & Board: ${form.studentClass} (${form.board})`,
      `Phone: ${form.phone}`,
      form.school ? `School: ${form.school}` : ''
    ].filter(Boolean).join('\n')
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const error = validate()
    if (error) {
      setStatus({ type: 'error', message: error })
      return
    }

    setSubmitting(true)
    setStatus({ type: '', message: '' })

    try {
      const res = await fetch('/.netlify/functions/submit-admission', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          submittedAt: new Date().toISOString()
        })
      })

      if (!res.ok) throw new Error('Submission failed')

      setStatus({
        type: 'success',
        message: 'Enquiry recorded successfully. RK’s Academy will contact you shortly.'
      })
      setForm(initialForm)
    } catch {
      setStatus({
        type: 'error',
        message: 'Could not reach the admissions server. You can send your enquiry directly via WhatsApp below.'
      })
    } finally {
      setSubmitting(false)
    }
  }

  const whatsappUrl = buildWhatsAppUrl()

  return (
    <div className="page wrap narrow">
      <div className="page-heading">
        <div>
          <span className="eyebrow">ADMISSIONS · SUPER 30 BATCH 2027</span>
          <h1>Admission Enquiry</h1>
          <p>
            Register your interest for the Super 30 Batch 2027 (ISC Physics) or Classes 9–12 programmes across ICSE, CBSE, and State boards.
          </p>
        </div>
        <span className="status-pill">Classes 9–12</span>
      </div>

      <form className="form-card" onSubmit={handleSubmit} noValidate>
        {status.message && (
          <div className={`alert ${status.type}`}>
            {status.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
            <span>{status.message}</span>
          </div>
        )}

        <div className="form-grid">
          <div className="field">
            <label htmlFor="studentName">Student Full Name *</label>
            <input
              id="studentName"
              name="studentName"
              type="text"
              required
              value={form.studentName}
              onChange={handleChange}
              placeholder="Enter student name"
            />
          </div>

          <div className="field">
            <label htmlFor="parentName">Parent / Guardian Name *</label>
            <input
              id="parentName"
              name="parentName"
              type="text"
              required
              value={form.parentName}
              onChange={handleChange}
              placeholder="Enter parent or guardian name"
            />
          </div>

          <div className="field">
            <label htmlFor="phone">Mobile / WhatsApp Number *</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              value={form.phone}
              onChange={handleChange}
              placeholder="10-digit mobile number"
            />
          </div>

          <div className="field">
            <label htmlFor="school">School Name (Optional)</label>
            <input
              id="school"
              name="school"
              type="text"
              value={form.school}
              onChange={handleChange}
              placeholder="Current school"
            />
          </div>

          <div className="field">
            <label htmlFor="studentClass">Class *</label>
            <select id="studentClass" name="studentClass" value={form.studentClass} onChange={handleChange}>
              <option value="Class 9">Class 9</option>
              <option value="Class 10">Class 10</option>
              <option value="Class 11">Class 11</option>
              <option value="Class 12">Class 12</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="board">Syllabus / Board *</label>
            <select id="board" name="board" value={form.board} onChange={handleChange}>
              <option value="ISC 2027">ISC 2027</option>
              <option value="ICSE">ICSE</option>
              <option value="CBSE">CBSE</option>
              <option value="Kerala State">Kerala State</option>
            </select>
          </div>
        </div>

        <div className="field">
          <label htmlFor="batch">Programme *</label>
          <select id="batch" name="batch" value={form.batch} onChange={handleChange}>
            <option value="Super 30 Batch 2027">Super 30 Batch 2027 (ISC Physics)</option>
            <option value="Regular Physics Batch">Regular Physics Batch (Classes 9–12)</option>
            <option value="Revision & PYQ Batch">Revision &amp; PYQ Numericals Batch</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="notes">Questions or Preferred Timings (Optional)</label>
          <textarea
            id="notes"
            name="notes"
            rows="3"
            value={form.notes}
            onChange={handleChange}
            placeholder="Share any specific questions about the batch or schedule"
          />
        </div>

        <label className="consent-row">
          <input
            type="checkbox"
            name="consent"
            checked={form.consent}
            onChange={handleChange}
          />
          <span>
            I confirm that I am a parent/guardian (or submitting with parent/guardian permission) and consent to RK&apos;s Academy using these details strictly for academic admission communication. Student data is never shared with third parties.
          </span>
        </label>

        <div className="button-row" style={{ marginTop: 0 }}>
          <button type="submit" className="button primary" disabled={submitting}>
            <Send size={16} /> {submitting ? 'Submitting...' : 'Submit Admission Enquiry'}
          </button>

          {whatsappUrl && (
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="button secondary">
              <MessageCircle size={16} /> Enquire via WhatsApp
            </a>
          )}
        </div>
      </form>

      <div className="disclaimer">
        <ShieldCheck size={17} style={{ flexShrink: 0, marginTop: '2px' }} />
        <span>
          Privacy &amp; Security: Form submissions are processed through a protected server endpoint. No webhook URLs or administrative keys are exposed in browser code.
        </span>
      </div>
    </div>
  )
}