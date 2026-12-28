import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Layers } from 'lucide-react'
import { units } from '../data/units'
import SectionTitle from '../components/SectionTitle'

const boards = [
  {
    id: 'isc',
    label: 'ISC 2027 (Classes 11–12)',
    summary: 'Flagship programme with deep coverage of Units 1–9, derivations, PYQ numericals, and Super 30 Batch mentorship.',
    classes: 'Classes 11 & 12 · Primary Focus'
  },
  {
    id: 'icse',
    label: 'ICSE (Classes 9–10)',
    summary: 'Strong conceptual foundation in Mechanics, Light, Electricity, Magnetism, and Modern Physics tailored to ICSE exam patterns.',
    classes: 'Classes 9 & 10'
  },
  {
    id: 'cbse',
    label: 'CBSE (Classes 9–12)',
    summary: 'NCERT-aligned concept building, assertion-reasoning practice, case-study questions, and numerical problem sets.',
    classes: 'Classes 9 to 12'
  },
  {
    id: 'state',
    label: 'Kerala State (Classes 9–12)',
    summary: 'Structured board-oriented Physics coaching with clear derivations, chapter summaries, and focused revision.',
    classes: 'Classes 9 to 12'
  }
]

export default function Courses() {
  const [activeBoard, setActiveBoard] = useState('isc')
  const current = boards.find((b) => b.id === activeBoard)

  return (
    <div className="page wrap">
      <div className="page-heading">
        <div>
          <span className="eyebrow">ACADEMIC PROGRAMMES</span>
          <h1>Courses for Classes 9–12</h1>
          <p>Structured Physics coaching tailored to ISC 2027, ICSE, CBSE, and State syllabi. Contact the academy for official batch schedules and fee details.</p>
        </div>
        <Link to="/admissions" className="button primary">
          Admission Enquiry <ArrowRight size={16} />
        </Link>
      </div>

      <div className="syllabus-tabs" role="tablist" aria-label="Select syllabus">
        {boards.map((b) => (
          <button
            key={b.id}
            role="tab"
            aria-selected={activeBoard === b.id}
            className={activeBoard === b.id ? 'tab-btn active' : 'tab-btn'}
            onClick={() => setActiveBoard(b.id)}
          >
            {b.label}
          </button>
        ))}
      </div>

      <div className="about-intro" style={{ gridTemplateColumns: '1fr', marginBottom: '48px', padding: '26px 30px' }}>
        <div>
          <span className="eyebrow">{current.classes}</span>
          <h2>{current.label}</h2>
          <p>{current.summary}</p>
        </div>
      </div>

      <SectionTitle
        eyebrow="ISC 2027 PHYSICS · UNITS 1–9"
        title="Core Curriculum Units"
        description="Every unit connects directly to flashcards, PYQ numericals, and revision tools inside the Physics Superhero Arena."
      />

      <div className="courses-grid">
        {units.map((u) => (
          <article className="course-card" key={u.id}>
            <div className="course-card-top">
              <span className="unit-number">{String(u.id).padStart(2, '0')}</span>
              <BookOpen size={19} />
            </div>
            <h3>{u.title}</h3>
            <p>{u.description}</p>
            <div className="topic-tags">
              {u.topics.map((t) => <span key={t}>{t}</span>)}
            </div>
            <Link to={`/arena?unit=${u.id}`} className="text-link">
              Practise Unit {u.id} in Arena <ArrowRight size={15} />
            </Link>
          </article>
        ))}
      </div>

      <div className="disclaimer">
        <Layers size={17} style={{ flexShrink: 0, marginTop: '2px' }} />
        <span>Batch timings and fee structures are shared directly upon enquiry to ensure accurate, up-to-date information for each class and board.</span>
      </div>
    </div>
  )
}