import { Calculator, BookMarked } from 'lucide-react'
import { formulas } from '../data/units'
import SectionTitle from '../components/SectionTitle'

export default function Resources() {
  return <div className="page wrap">
    <div className="page-heading"><div><span className="eyebrow">STUDY RESOURCES</span><h1>Formula library</h1><p>A quick-reference space for essential Physics relationships.</p></div></div>
    <SectionTitle eyebrow="REFERENCE" title="Important formulas" description="Review the equation, its meaning and the conditions under which it applies."/>
    <div className="formula-grid">{formulas.map((f,i) => <article className="formula-card" key={f.name}><div className="formula-top"><span className="unit-number">{String(i+1).padStart(2,'0')}</span><Calculator size={19}/></div><h3>{f.name}</h3><div className="equation">{f.formula}</div><p>{f.note}</p></article>)}</div>
    <div className="resource-note"><BookMarked/><div><strong>Study tip</strong><p>Do not memorise an equation in isolation. Learn the meaning of every symbol, its SI unit and the conditions for using the formula.</p></div></div>
  </div>
}