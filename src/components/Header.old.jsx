import { useEffect, useState } from 'react'; import { NavLink, Link } from 'react-router-dom'; import { Menu, X } from 'lucide-react'
const links=[['/','Home'],['/games','Games'],['/categories','Categories']]
export default function Header(){ const [solid,setSolid]=useState(false), [open,setOpen]=useState(false)
  useEffect(()=>{ const f=()=>setSolid(scrollY>40); f(); addEventListener('scroll',f,{passive:true}); return ()=>removeEventListener('scroll',f) },[])
  return <header className={'hdr'+(solid||open?' solid':'')}><div className="wrap hdr-in"><Link to="/" className="logo" onClick={()=>setOpen(false)}>NEXORA</Link>
    <nav className={'nav'+(open?' open':'')} aria-label="Primary">{links.map(([to,l])=><NavLink key={to} to={to} end={to==='/'} onClick={()=>setOpen(false)}>{l}</NavLink>)}
    <Link to="/games" className="btn sm" onClick={()=>setOpen(false)}>Join Now</Link></nav>
    <button className="burger" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div></header> }
