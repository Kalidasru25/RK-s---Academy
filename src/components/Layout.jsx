import { NavLink, Outlet } from 'react-router-dom'
import { Atom, Menu, X, GraduationCap, Shield } from 'lucide-react'
import { useState } from 'react'

const links = [
  ['Home', '/'],
  ['About', '/about'],
  ['Courses', '/courses'],
  ['Physics Arena', '/arena'],
  ['Contact', '/contact']
]

export default function Layout() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <header className="site-header">
        <NavLink to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark"><Atom size={23} /></span>
          <span>
            <strong>RK&apos;s ACADEMY</strong>
            <small>RIGHT KEY TO EASY PHYSICS</small>
          </span>
        </NavLink>

        <button
          className="mobile-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>

        <nav className={open ? 'nav open' : 'nav'}>
          {links.map(([label, path]) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              onClick={() => setOpen(false)}
            >
              {label}
            </NavLink>
          ))}
          <NavLink
            className="nav-cta"
            to="/admissions"
            onClick={() => setOpen(false)}
          >
            Super 30 Admissions
          </NavLink>
        </nav>
      </header>

      <main><Outlet /></main>

      <footer className="footer">
        <div className="footer-brand">
          <GraduationCap size={22} />
          <strong>RK&apos;s Academy</strong>
        </div>
        <p>Right Key to Easy Physics · Changankulangara, Kerala</p>
        <span>
          © {new Date().getFullYear()} RK&apos;s Academy. All rights reserved. ·{' '}
          <NavLink to="/admin" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            <Shield size={11} /> Staff
          </NavLink>
        </span>
      </footer>
    </>
  )
}