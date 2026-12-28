import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Brain, CheckCircle2, ClipboardList, FlaskConical, Target } from 'lucide-react'
import { units } from '../data/units'

const tools = [
  { icon: BookOpen, title: 'Flashcards', text: 'Recall important concepts', to: '/practice' },
  { icon: ClipboardList, title: 'Topic assessments', text: 'Check your understanding', to: '/practice' },
  { icon: Brain, title: 'Concept revision', text: 'Connect related ideas', to: '/resources' },
  { icon: FlaskConical, title: 'Formula library', text: 'Review equations and units', to: '/resources' }
]

export default function Dashboard() {
  return <div className="page wrap">
    <div className="page-heading"><div><span className="eyebrow">STUDENT PORTAL</span><h1>Your learning dashboard</h1><p>A clear view of your Physics learning journey.</p></div><span className="status-pill">ISC Physics · 2027</span></div>
    <section className="welcome-card"><div><span className="eyebrow light">WELCOME BACK</span><h2>Keep building your understanding.</h2><p>Choose a unit or continue with a revision activity.</p></div><BookOpen size={54} strokeWidth={1.2}/></section>
    <div className="dashboard-stats">
      <article><span>Course units</span><strong>09</strong><small>Organised for revision</small></article>
      <article><span>Learning activities</span><strong>04</strong><small>Available in this starter</small></article>
      <article><span>Progress tracking</span><strong>—</strong><small>Connect student accounts to enable</small></article>
    </div>
    <div className="section-title compact"><span className="eyebrow">QUICK ACCESS</span><h2>Learning tools</h2></div>
    <div className="tool-grid">{tools.map(({icon: Icon, title, text, to}) => <Link to={to} className="tool-card" key={title}><div className="icon-box"><Icon/></div><h3>{title}</h3><p>{text}</p><ArrowRight className="tool-arrow" size={18}/></Link>)}</div>
    <div className="section-title compact"><span className="eyebrow">YOUR COURSE</span><h2>Physics units</h2></div>
    <div className="unit-list">{units.map(unit => <Link className="unit-row" to="/courses" key={unit.id}><span className="unit-number">{String(unit.id).padStart(2,'0')}</span><div><strong>{unit.title}</strong><small>{unit.description}</small></div><ArrowRight size={18}/></Link>)}</div>
    <p className="disclaimer"><CheckCircle2 size={16}/> Sample dashboard. Individual progress will be enabled after secure student accounts and a database are connected.</p>
  </div>
}