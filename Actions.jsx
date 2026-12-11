import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'

export function Action({ to, href, children, tone = 'primary', magnetic = false, icon: Icon, className = '', ...props }) {
  const content = useRef(null)
  const reduce = useReducedMotion()
  const classNames = 'action action--' + tone + ' ' + className

  function move(event) {
    if (!magnetic || reduce || event.pointerType === 'touch' || !window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left - rect.width / 2) * .13
    const y = (event.clientY - rect.top - rect.height / 2) * .2
    content.current.style.setProperty('--magnet-x', x + 'px')
    content.current.style.setProperty('--magnet-y', y + 'px')
  }

  function reset() {
    content.current.style.removeProperty('--magnet-x')
    content.current.style.removeProperty('--magnet-y')
  }

  const body = <span ref={content} className="action-content">{children}{Icon && <Icon size={17} aria-hidden="true" />}</span>
  const common = { className: classNames, onPointerMove: magnetic ? move : undefined, onPointerLeave: magnetic ? reset : undefined, ...props }
  if (to) return <Link to={to} {...common}>{body}</Link>
  if (href) return <a href={href} target="_blank" rel="noopener noreferrer" {...common}>{body}</a>
  return <motion.button whileTap={reduce ? undefined : { scale: .98 }} {...common}>{body}</motion.button>
}

export function WhatsAppIcon({ size = 23 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M20.6 11.76a8.58 8.58 0 0 1-12.7 7.54L3.5 20.5l1.17-4.28a8.58 8.58 0 1 1 15.93-4.46Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path fill="currentColor" d="M8.37 7.26c.3-.22.75-.23.93.12l1.02 1.82c.1.19.08.39-.05.55l-.56.67c.45 1.14 1.76 2.45 2.91 2.91l.66-.56c.15-.13.36-.15.55-.05l1.82 1.01c.35.2.34.64.12.94-.45.66-1.24 1.11-2.05.99-2.97-.41-5.74-3.17-6.15-6.14-.1-.82.34-1.61 1-2.06Z" />
  </svg>
}
