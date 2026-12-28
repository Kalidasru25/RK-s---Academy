import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, BrainCircuit, FlaskConical, GraduationCap, ShieldCheck, Target, Zap } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'

const benefits = [
  { icon: GraduationCap, title: 'Structured Syllabus Coverage', text: 'Dedicated tracks for ISC 2027 Physics alongside ICSE, CBSE, and State boards for Classes 9–12.' },
  { icon: Target, title: 'Exam-Focused Numericals', text: 'Step-by-step practice on previous-year questions, derivations, and conceptual reasoning.' },
  { icon: BrainCircuit, title: 'Active Recall & Revision', text: 'Flashcards, interactive memory maps, and unit-wise assessments built for long-term retention.' },
  { icon: FlaskConical, title: 'Interactive Formula Lab', text: 'Visualise equations, SI units, and physical relationships inside the Physics Superhero Arena.' }
]

export default function Home() {
  return (
    <div>
      <section className="hero wrap">
        <div className="hero-copy">
          <span className="eyebrow">RK&apos;s Academy · Changankulangara, Kerala</span>
          <h1>Right Key to<br /><em>Easy Physics.</em></h1>
          <p>
            Focused, concept-first Physics education for Classes 9–12 across ISC 2027, ICSE, CBSE, and State syllabi—combining structured classroom mentorship with an interactive digital learning arena.
          </p>
          <div className="button-row">
            <Link className="button primary" to="/admissions">
              Super 30 Batch 2027 <ArrowRight size={17} />
            </Link>
            <Link className="button secondary" to="/courses">
              Explore Courses
            </Link>
          </div>
          <div className="hero-note">
            <span className="note-dot" />
            Classes 9–12 · ISC 2027 Focus · Interactive Physics Arena
          </div>
        </div>

        <div className="hero-panel">
          <div className="panel-top">
            <span>CONCEPTUAL MASTERY</span>
            <BookOpen size={18} />
          </div>
          <div className="orbit">
            <div className="orbit-core">
              <span>PHY</span>
              <small>ISC 2027</small>
            </div>
            <i className="orbit-dot dot-one" />
            <i className="orbit-dot dot-two" />
            <i className="orbit-dot dot-three" />
          </div>
          <div className="panel-bottom">
            <strong>Learn with clarity. Practise with purpose.</strong>
            <span>Built for students and trusted by parents in Changankulangara.</span>
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="wrap">
          <SectionTitle
            eyebrow="WHY RK'S ACADEMY"
            title="A disciplined foundation in Physics"
            description="Designed to replace rote memorisation with clear physical intuition, consistent practice, and measurable exam readiness."
          />
          <div className="feature-grid">
            {benefits.map(({ icon: Icon, title, text }) => (
              <article className="feature-card" key={title}>
                <div className="icon-box"><Icon size={22} /></div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap">
        <SectionTitle
          eyebrow="LEARNING ECOSYSTEM"
          title="Everything students need to progress"
          description="Public academic clarity for parents, paired with an engaging gamified study workspace for students."
        />
        <div className="portal-grid">
          <Link to="/courses" className="portal-card">
            <span>01</span>
            <BookOpen size={24} />
            <h3>Courses (Classes 9–12)</h3>
            <p>Explore ISC 2027 Physics units alongside ICSE, CBSE, and State syllabus tracks.</p>
            <ArrowRight size={18} />
          </Link>
          <Link to="/arena" className="portal-card">
            <span>02</span>
            <Zap size={24} />
            <h3>Physics Superhero Arena</h3>
            <p>Enter the interactive hub for Hero ID, XP, Flashcards, PYQs, Boss Quiz, and Formula Lab.</p>
            <ArrowRight size={18} />
          </Link>
          <Link to="/admissions" className="portal-card">
            <span>03</span>
            <ShieldCheck size={24} />
            <h3>Super 30 Batch 2027</h3>
            <p>Submit an admission enquiry for focused batch mentorship and direct WhatsApp assistance.</p>
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="cta-band">
        <div className="wrap cta-inner">
          <div>
            <span className="eyebrow light">ADMISSIONS OPEN</span>
            <h2>Enquire for Super 30 Batch 2027.</h2>
            <p>Limited-size batches focused on individual attention and ISC 2027 Physics mastery.</p>
          </div>
          <Link to="/admissions" className="button gold">
            Apply / Enquire Now <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </div>
  )
}