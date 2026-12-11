import { useLayoutEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useSectionMotion(ref) {
  useLayoutEffect(() => {
    if (!ref.current) return
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const scope = ref.current
      const entries = scope.querySelectorAll('[data-reveal-section]')
      for (const section of entries) {
        const line = section.querySelectorAll('[data-line] > span')
        const image = section.querySelectorAll('[data-clip]')
        const beats = section.querySelectorAll('[data-beat]')
        const rules = section.querySelectorAll('[data-rule]')
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: section, start: 'top 91%', once: true },
          defaults: { duration: .85, ease: 'power3.out', clearProps: 'all' },
        })
        if (line.length) timeline.from(line, { yPercent: 110, rotate: 2, transformOrigin: 'left center' }, 0)
        if (image.length) timeline.from(image, { clipPath: 'inset(0 0 19% 0 round 2px)', opacity: .62, stagger: .12 }, 0)
        if (rules.length) timeline.from(rules, { scaleX: .06, transformOrigin: 'left center', stagger: .075 }, .12)
        if (beats.length) timeline.from(beats, { y: 19, opacity: .6, stagger: .075 }, .13)
      }
    }, ref)
    media.add('(min-width: 901px) and (prefers-reduced-motion: no-preference)', () => {
      const targets = ref.current.querySelectorAll('[data-parallax]')
      for (const target of targets) {
        gsap.fromTo(target, { yPercent: -5 }, {
          yPercent: 5, ease: 'none',
          scrollTrigger: { trigger: target.parentElement, start: 'top bottom', end: 'bottom top', scrub: .8 },
        })
      }
    }, ref)
    return () => media.revert()
  }, [ref])
}
