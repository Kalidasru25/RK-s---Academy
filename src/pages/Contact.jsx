import { MapPin, MessageCircle, Phone, Clock, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'

const ACADEMY_CONTACT = {
  location: 'Changankulangara, Kerala, India',
  phoneDisplay: '+91 99477 34287',
  phoneHref: 'tel:+919947734287',
  whatsappNumber: '919947734287',
  hours: 'Call or WhatsApp to confirm class & enquiry timings'
}

export default function Contact() {
  const whatsappHref = `https://wa.me/${ACADEMY_CONTACT.whatsappNumber}?text=${encodeURIComponent("Hello RK's Academy, I would like to enquire about Physics classes.")}`

  return (
    <div className="page wrap">
      <div className="page-heading">
        <div>
          <span className="eyebrow">CONTACT US</span>
          <h1>Connect with RK&apos;s Academy</h1>
          <p>Reach out for Classes 9–12 course information, Super 30 Batch 2027 admissions, or parent consultations.</p>
        </div>
        <Link to="/admissions" className="button primary">
          Go to Admissions Form
        </Link>
      </div>

      <div className="contact-grid">
        <div className="contact-card">
          <div className="contact-item">
            <MapPin size={22} />
            <div>
              <strong>Academy Location</strong>
              <p>{ACADEMY_CONTACT.location}</p>
            </div>
          </div>
          <div className="contact-item">
            <Phone size={22} />
            <div>
              <strong>Phone</strong>
              <p>
                <a href={ACADEMY_CONTACT.phoneHref} className="text-link">
                  {ACADEMY_CONTACT.phoneDisplay}
                </a>
              </p>
            </div>
          </div>
          <div className="contact-item">
            <MessageCircle size={22} />
            <div>
              <strong>WhatsApp Enquiry</strong>
              <p>
                <a href={whatsappHref} target="_blank" rel="noreferrer" className="text-link">
                  Chat on WhatsApp ({ACADEMY_CONTACT.phoneDisplay})
                </a>
              </p>
            </div>
          </div>
          <div className="contact-item">
            <Clock size={22} />
            <div>
              <strong>Enquiry Hours</strong>
              <p>{ACADEMY_CONTACT.hours}</p>
            </div>
          </div>
        </div>

        <div className="map-box">
          <iframe
            title="RK's Academy — Changankulangara, Kerala"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps?q=Changankulangara,Kerala&output=embed"
          />
        </div>
      </div>

      <div className="disclaimer">
        <ShieldCheck size={17} style={{ flexShrink: 0, marginTop: '2px' }} />
        <span>All contact details listed above are verified academy details. Reach out directly by phone or WhatsApp for batch schedules and fee information.</span>
      </div>
    </div>
  )
}