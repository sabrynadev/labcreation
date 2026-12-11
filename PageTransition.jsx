import { useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { pageMetadata } from '../../config/company.js'
import { productMetadata, products } from '../../data/products.js'
import { officialOrigin, shareImage } from '../../utils/seo.js'

const positions = new Map()

function setHead(selector, name, value) {
  let el = document.head.querySelector(selector)
  if (!value) return el?.remove()
  if (!el) {
    const [key, attr] = selector.slice(selector.indexOf('[') + 1, -1).split('=')
    el = document.createElement(selector.split('[')[0])
    el.setAttribute(key, attr.replaceAll('"', ''))
    document.head.appendChild(el)
  }
  el.setAttribute(name, value)
}

export function RouteEffects({ ready }) {
  const location = useLocation()
  const action = useNavigationType()
  const previousRoute = useRef(null)

  useLayoutEffect(() => {
    const path = location.pathname.replace(/\/$/, '') || '/'
    const item = path.startsWith('/produtos/') && products.find(({ slug }) => path === '/produtos/' + slug)
    const missing = path === '/404' || (!pageMetadata[path] && !item)
    const meta = item ? productMetadata(item) : pageMetadata[path] || pageMetadata['/404']
    const origin = officialOrigin(import.meta.env)
    const canonical = origin && !missing ? origin + path : ''
    document.title = meta.title
    setHead('meta[name="description"]', 'content', meta.description)
    setHead('meta[name="robots"]', 'content', canonical && import.meta.env.VITE_INDEXABLE === 'true' ? 'index, follow' : 'noindex, nofollow')
    setHead('meta[property="og:title"]', 'content', meta.title)
    setHead('meta[property="og:description"]', 'content', meta.description)
    setHead('meta[property="og:image"]', 'content', (origin || window.location.origin) + shareImage)
    setHead('meta[property="og:url"]', 'content', canonical)
    setHead('link[rel="canonical"]', 'href', canonical)
    const ld = document.head.querySelector('script[type="application/ld+json"]')
    if (path !== '/') ld?.remove()
  }, [location.pathname])

  useLayoutEffect(() => {
    if (!ready) return
    const last = history.scrollRestoration
    history.scrollRestoration = 'manual'
    const updatePosition = () => {
      if (positions.size > 70) positions.delete(positions.keys().next().value)
      positions.set(location.key, window.scrollY)
    }
    let frame = requestAnimationFrame(() => {
      const previous = previousRoute.current
      const changed = !previous || previous.pathname !== location.pathname || previous.hash !== location.hash
      if (changed) {
        const target = location.hash && document.getElementById(location.hash.slice(1))
        const main = document.getElementById('conteudo')
        if (previous || target) (target || main)?.focus({ preventScroll: true })
        if (target) target.scrollIntoView({ behavior: 'instant' })
        else window.scrollTo({ top: action === 'POP' ? (positions.get(location.key) || 0) : 0, behavior: 'instant' })
      } else if (action === 'POP' && positions.has(location.key)) {
        window.scrollTo({ top: positions.get(location.key), behavior: 'instant' })
      }
      previousRoute.current = { pathname: location.pathname, hash: location.hash }
      updatePosition()
      window.addEventListener('scroll', updatePosition, { passive: true })
    })
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', updatePosition)
      history.scrollRestoration = last
    }
  }, [action, location.hash, location.key, location.pathname, ready])
  return null
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const reduced = useReducedMotion()
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 26, mass: .35 })
  return <motion.div className="scroll-progress" aria-hidden="true" style={{ scaleX: reduced ? scrollYProgress : scaleX }} />
}

export function PageTransition({ children }) {
  const reduce = useReducedMotion()
  return <motion.main id="conteudo" tabIndex={-1} className="page-shell"
    initial={reduce ? false : { opacity: .45 }} animate={{ opacity: 1 }} transition={{ duration: reduce ? 0 : .32 }}>
    {children}
  </motion.main>
}
