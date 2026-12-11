import { useLayoutEffect, useRef } from 'react'
import { ArrowDown, Crosshair, MapPin, PackageCheck, ScanLine } from 'lucide-react'
import { gsap } from 'gsap'
import ScientificBackground from '../components/animations/ScientificBackground.jsx'
import { AnimatedText } from '../components/animations/Reveal.jsx'
import { Action, WhatsAppIcon } from '../components/ui/Actions.jsx'

export default function Hero() {
  const root = useRef(null)
  useLayoutEffect(() => {
    const el = root.current
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ defaults: { ease: 'power3.out', duration: .78, clearProps: 'all' } })
        .from('.hero-picture img', { opacity: .58, scale: 1.045, duration: 1.55 }, 0)
        .from('.hero-instrument', { opacity: 0, scale: .92, duration: 1.1 }, .09)
        .from('.hero-kicker', { opacity: 0, x: -20, duration: .55 }, .10)
        .from('.hero-word', { yPercent: 108, rotate: 3, stagger: .048 }, .17)
        .from('.hero-reveal', { opacity: 0, y: 14, stagger: .11 }, .48)
        .from('.hero-foot', { opacity: 0, y: 11 }, .79)
    }, el)
    media.add('(min-width: 901px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const visual = el.querySelector('.hero-picture')
      const instrument = el.querySelector('.hero-instrument-motion')
      const x = gsap.quickTo(visual, 'x', { duration: .85 })
      const y = gsap.quickTo(visual, 'y', { duration: .85 })
      const ix = gsap.quickTo(instrument, 'x', { duration: .65 })
      const iy = gsap.quickTo(instrument, 'y', { duration: .65 })
      const track = (event) => {
        const rect = el.getBoundingClientRect()
        const px = (event.clientX - rect.left) / rect.width - .5
        const py = (event.clientY - rect.top) / rect.height - .5
        x(px * -13); y(py * -10); ix(px * 21); iy(py * 18)
        el.style.setProperty('--pointer-x', ((px + .5) * 100) + '%')
        el.style.setProperty('--pointer-y', ((py + .5) * 100) + '%')
      }
      const reset = () => { x(0); y(0); ix(0); iy(0); el.style.removeProperty('--pointer-x'); el.style.removeProperty('--pointer-y') }
      el.addEventListener('pointermove', track, { passive: true })
      el.addEventListener('pointerleave', reset)
      return () => {
        el.removeEventListener('pointermove', track)
        el.removeEventListener('pointerleave', reset)
      }
    }, el)
    return () => media.revert()
  }, [])

  return <section className="hero" ref={root} aria-labelledby="hero-title">
    <picture className="hero-picture">
      <source media="(max-width: 700px)" srcSet="/images/hero-small.webp" />
      <img src="/images/hero.webp" width="1536" height="1024" fetchPriority="high" alt="Ilustração macro de uma crisopa verde pousada sobre uma folha" />
    </picture>
    <div className="hero-shade" aria-hidden="true" />
    <div className="hero-spotlight" aria-hidden="true" />
    <ScientificBackground interactive />
    <div className="hero-instrument-motion" aria-hidden="true">
      <svg className="hero-instrument" viewBox="0 0 590 480" fill="none">
        <ellipse cx="312" cy="241" rx="219" ry="152" transform="rotate(-23 312 241)" />
        <ellipse cx="312" cy="241" rx="258" ry="190" transform="rotate(-23 312 241)" strokeDasharray="2 7" />
        <path className="instrument-trace" d="M91 314h107l45-44h49 M455 141l45-36h50 M375 375h37l28 24h59" />
        <circle cx="292" cy="270" r="5" /><circle cx="292" cy="270" r="2" className="instrument-dot" />
        <circle cx="455" cy="142" r="3" className="instrument-dot" /><circle cx="375" cy="375" r="3" className="instrument-dot" />
        <path d="M80 309v10m-5-5h10m462-214v10m-5-5h10m-53 289v10m-5-5h10" />
      </svg>
    </div>
    <div className="wrap hero-inner">
      <div className="hero-copy">
        <p className="eyebrow hero-kicker"><span className="signal-dot" aria-hidden="true" />Entomologia <b>·</b> Tecnologia <b>·</b> Inovação</p>
        <div id="hero-title"><AnimatedText className="hero-title" as="h1" mode="word">{['Pequenas formas de vida.', 'Grandes transformações.']}</AnimatedText></div>
        <p className="hero-deck hero-reveal">Soluções que conectam ciência, natureza e o futuro do controle biológico.</p>
        <p className="hero-description hero-reveal">Desenvolvemos e fabricamos gaiolas entomológicas e soluções para criação de insetos e ácaros, apoiando a pesquisa científica e o controle biológico.</p>
        <div className="hero-actions hero-reveal">
          <Action to="/solucoes" magnetic>Explore nossas soluções</Action>
          <Action to="/contato#orcamento" tone="ghost" icon={WhatsAppIcon}>Solicitar orçamento</Action>
        </div>
      </div>
      <div className="hero-foot">
        <a className="scroll-cue" href="#conheca"><span><ArrowDown size={15} aria-hidden="true" /></span>Role para explorar</a>
        <ul className="hero-facts">
          <li><ScanLine />Desde 2011</li><li><MapPin />Piracicaba — SP</li><li><PackageCheck />Envios para todo o Brasil</li>
        </ul>
        <span className="hero-caption"><Crosshair size={14} />Estudo macro ilustrativo</span>
      </div>
    </div>
  </section>
}
