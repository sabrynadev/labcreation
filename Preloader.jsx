import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function Preloader() {
  const [visible, setVisible] = useState(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    try { return !sessionStorage.getItem('lab-entered') } catch { return false }
  })
  useEffect(() => {
    if (!visible) return
    const started = performance.now()
    const done = () => {
      const wait = Math.max(0, 260 - (performance.now() - started))
      timer = window.setTimeout(() => {
        try { sessionStorage.setItem('lab-entered', 'true') } catch { /* Navegação permanece disponível. */ }
        setVisible(false)
      }, wait)
    }
    let timer
    const cap = window.setTimeout(done, 550)
    document.fonts.ready.then(() => {
      if (!timer) done()
    })
    return () => {
      window.clearTimeout(cap)
      window.clearTimeout(timer)
      timer = -1
    }
  }, [visible])
  return <AnimatePresence>
    {visible && <motion.div className="preloader" aria-hidden="true" exit={{ clipPath: 'inset(0 0 100% 0)' }} transition={{ duration: .4, ease: [.7, 0, .3, 1] }}>
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none"><path d="m24 4 17 10v20L24 44 7 34V14Z M7 14l17 10 17-10 M24 24v20" stroke="currentColor" /></svg>
      <span>LAB CREATION</span><i />
    </motion.div>}
  </AnimatePresence>
}
