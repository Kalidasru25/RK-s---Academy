import { Award, GraduationCap, Lightbulb, ShieldCheck, Target } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'

export default function About() {
  return (
    <div className="page wrap">
      <div className="page-heading">
        <div>
          <span className="eyebrow">ABOUT THE ACADEMY</span>
          <h1>Learning with clarity and purpose.</h1>
          <p>RK&apos;s Academy in Changankulangara, Kerala is dedicated to making Physics intuitive, structured, and approachable for Classes 9–12.</p>
        </div>
        <span className="status-pill">Changankulangara, Kerala</span>
      </div>

      <div className="about-intro">
        <div className="about-monogram">RK</div>
        <div>
          <span className="eyebrow">FOUNDER &amp; MENTOR · RK SIR</span>
          <h2>Right Key to Easy Physics</h2>
          <p style={{ fontWeight: 600, color: 'var(--navy)', marginBottom: 10 }}>
            INT MSc Physics and Mathematics | BEd Mathematics · 16+ Years of Teaching Experience
          </p>
          <p>
            RK&apos;s Academy focuses on conceptual clarity, systematic numerical problem-solving, and regular revision. Students are guided to understand the physical reasoning behind every law and derivation rather than relying on rote memorisation.
          </p>
        </div>
      </div>

      <SectionTitle
        eyebrow="TEACHING PHILOSOPHY"
        title="Three pillars of our classroom"
        description="A calm, structured environment that supports both board examination performance and genuine scientific curiosity."
      />
      <div className="feature-grid three">
        <article className="feature-card">
          <div className="icon-box"><Lightbulb size={22} /></div>
          <h3>Concept First</h3>
          <p>Every topic starts from first principles so students see how equations connect to real physical phenomena.</p>
        </article>
        <article className="feature-card">
          <div className="icon-box"><Target size={22} /></div>
          <h3>Structured Practice</h3>
          <p>Topic-wise PYQ numericals, flashcards, and checkpoints turn understanding into exam-hall speed and accuracy.</p>
        </article>
        <article className="feature-card">
          <div className="icon-box"><GraduationCap size={22} /></div>
          <h3>Independent Confidence</h3>
          <p>Regular feedback and self-assessment tools help students revise independently and track weak areas early.</p>
        </article>
      </div>

      <div className="section" style={{ paddingBottom: 0 }}>
        <SectionTitle
          eyebrow="VERIFIED CREDENTIALS"
          title="Qualifications &amp; Experience"
          description="Official academic background and teaching experience of RK Sir at RK&apos;s Academy."
        />
        <div className="feature-grid three">
          <article className="feature-card">
            <div className="icon-box"><Award size={22} /></div>
            <h3>Qualifications</h3>
            <p>INT MSc Physics and Mathematics | BEd Mathematics</p>
          </article>
          <article className="feature-card">
            <div className="icon-box"><ShieldCheck size={22} /></div>
            <h3>Teaching Experience</h3>
            <p>16+ years of teaching experience, building strong fundamentals and structured problem-solving habits.</p>
          </article>
          <article className="feature-card">
            <div className="icon-box"><GraduationCap size={22} /></div>
            <h3>Verified Achievements</h3>
            <p>Published strictly from verified academy records—no unverified claims or fabricated statistics.</p>
          </article>
        </div>
      </div>
    </div>
  )
}