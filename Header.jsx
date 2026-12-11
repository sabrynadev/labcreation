import { useEffect, useRef, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { company, navigation } from '../../config/company.js'
import { Action, WhatsAppIcon } from '../ui/Actions.jsx'

export function Wordmark() {
  return <Link to="/" className="wordmark" aria-label="Lab Creation, início">
    {company.logo ? <img src={company.logo} alt="Lab Creation" /> : <span><strong>LAB</strong> CREATION<span className="wordmark-point">.</span></span>}
  </Link>
}

function MenuLinks({ mobile = false, onNavigate }) {
  const reduced = useReducedMotion()
  return navigation.map(({ path, label }, index) => (
    <motion.div key={path} initial={mobile && !reduced ? { opacity: 0, x: 14 } : false} animate={{ opacity: 1, x: 0 }} transition={{ duration: .25, delay: mobile && !reduced ? index * .043 : 0 }}>
      <NavLink to={path} end={path === '/'} onClick={onNavigate} className="nav-link">
        {({ isActive }) => <>{label}{isActive && !mobile && <motion.span layoutId="active-link" className="nav-active" transition={{ duration: reduced ? 0 : .28 }} />}</>}
      </NavLink>
    </motion.div>
  ))
}

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const dialog = useRef(null)
  const opener = useRef(null)
  const dismiss = useRef(null)
  const location = useLocation()
  const reduced = useReducedMotion()

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 35)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const element = dialog.current
    if (!open) return
    const trigger = opener.current
    element.showModal()
    dismiss.current?.focus()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const desktop = window.matchMedia('(min-width: 901px)')
    const resize = (event) => { if (event.matches) setOpen(false) }
    desktop.addEventListener('change', resize)
    return () => {
      desktop.removeEventListener('change', resize)
      element.close()
      document.body.style.overflow = previous

      if (trigger?.getClientRects().length && location.pathname === window.location.pathname) trigger.focus({ preventScroll: true })
    }
  }, [open, location.pathname])

  return <>
    <header className={'site-header' + (scrolled ? ' is-scrolled' : '')}>
      <div className="header-inner">
        <Wordmark />
        <nav className="desktop-nav" aria-label="Navegação principal"><MenuLinks /></nav>
        <Action to="/contato#orcamento" tone="header" className="header-quote" icon={WhatsAppIcon}>Solicitar orçamento</Action>
        <button ref={opener} aria-expanded={open} aria-controls="site-menu" aria-label="Abrir menu" className="menu-toggle" onClick={() => setOpen(true)}>
          <motion.span initial={false} animate={{ rotate: open ? 90 : 0 }} transition={{ duration: reduced ? 0 : .22 }}><Menu size={23} /></motion.span>
        </button>
      </div>
    </header>
    <dialog ref={dialog} id="site-menu" className="menu-dialog" aria-label="Menu principal" onCancel={(event) => { event.preventDefault(); setOpen(false) }} onClick={(event) => { if (event.target === dialog.current) setOpen(false) }}>
      {open && <motion.div className="menu-panel" initial={reduced ? false : { opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .25 }}>
        <div className="menu-panel-top"><Wordmark /><button ref={dismiss} className="menu-toggle" onClick={() => setOpen(false)} aria-label="Fechar menu"><X size={23} /></button></div>
        <nav aria-label="Navegação principal"><MenuLinks mobile onNavigate={() => setOpen(false)} /></nav>
        <Action to="/contato#orcamento" onClick={() => setOpen(false)} icon={WhatsAppIcon}>Solicitar orçamento</Action>
      </motion.div>}
    </dialog>
  </>
}
