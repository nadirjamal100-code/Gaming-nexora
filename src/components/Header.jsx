import { useEffect, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import '../styles/robot.css'

const links = [['/', 'Home'], ['/games', 'Games'], ['/categories', 'Categories']]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const f = () => setSolid(scrollY > 40)
    f(); addEventListener('scroll', f, { passive: true })
    return () => removeEventListener('scroll', f)
  }, [])
  const close = () => setOpen(false)
  const items = links.map(([to, l]) =>
    <NavLink key={to} to={to} end={to === '/'} onClick={close}>{l}</NavLink>)

  return <header className={'rbh' + (solid || open ? ' solid' : '')}>
    <div className="rbh-bar">
      <div className="rbh-side">
        <button className="rbh-burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className="rbh-nav" aria-label="Primary">{items}</nav>
      </div>

      <Link to="/" className="rbh-logo" aria-label="NEXORA home" onClick={close}>
        <svg viewBox="0 0 48 42" width="46" height="40" aria-hidden="true">
          <path d="M3 3h31l11 8-15 6H15z" fill="#ffae24" />
          <path d="M8 23h27l-9 15H13z" fill="#ffae24" opacity=".85" />
          <path d="M3 3l12 14M8 23l5 15" stroke="#1c1f24" strokeWidth="2" />
        </svg>
      </Link>

      <div className="rbh-side r">
        <span className="rbh-status"><i /> SYS ONLINE</span>
        <Link to="/games" className="rbh-join" onClick={close}>Join Now</Link>
      </div>
    </div>
    <nav className={'rbh-menu' + (open ? ' open' : '')} aria-label="Mobile">{items}</nav>
  </header>
}
