import { useEffect, useRef } from 'react'

export default function ScientificBackground({ className = '', interactive = false }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const parent = canvas.parentElement
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const fine = matchMedia('(hover: hover) and (pointer: fine)')
    const point = { x: 0, y: 0, active: false }
    const dots = Array.from({ length: 34 }, (_, i) => ({
      x: (i * .61803399 + .11) % 1, y: (i * .41421356 + .16) % 1,
      seed: i * 1.42, depth: .3 + (i % 4) * .21,
    }))
    let width = 0
    let height = 0
    let frame = 0
    let visible = false

    function draw(time = 0) {
      ctx.clearRect(0, 0, width, height)
      const count = width < 650 ? 16 : dots.length
      const points = dots.slice(0, count).map((dot) => {
        const x = dot.x * width + Math.sin(time * .00024 + dot.seed) * 14 * dot.depth
        const y = dot.y * height + Math.cos(time * .00029 + dot.seed) * 13 * dot.depth
        const distance = Math.hypot(x - point.x, y - point.y)
        const influence = point.active && distance < 160 ? (1 - distance / 160) * .11 * dot.depth : 0
        return { x: x + (point.x - x) * influence, y: y + (point.y - y) * influence, depth: dot.depth }
      })
      for (const [i, a] of points.entries()) {
        ctx.beginPath()
        ctx.arc(a.x, a.y, 1 + a.depth * .6, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(184, 227, 141,' + a.depth * .5 + ')'
        ctx.fill()
        for (const b of points.slice(i + 1)) {
          const distance = Math.hypot(a.x - b.x, a.y - b.y)
          if (distance > 122) continue
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.strokeStyle = 'rgba(171, 222, 134,' + (1 - distance / 122) * .22 + ')'
          ctx.stroke()
        }
      }
    }

    function animate(time) {
      draw(time)
      frame = requestAnimationFrame(animate)
    }

    function sync() {
      cancelAnimationFrame(frame)
      if (visible && !reduced.matches && !document.hidden) frame = requestAnimationFrame(animate)
      else if (visible) draw()
    }

    function measure() {
      const rect = canvas.getBoundingClientRect()
      const ratio = Math.min(devicePixelRatio || 1, 1.5)
      width = rect.width
      height = rect.height
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      if (visible || reduced.matches) draw()
    }

    function track(event) {
      if (!fine.matches || reduced.matches || event.pointerType === 'touch') return
      const rect = canvas.getBoundingClientRect()
      point.x = event.clientX - rect.left
      point.y = event.clientY - rect.top
      point.active = true
    }

    function leave() { point.active = false }
    const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
    const size = new ResizeObserver(measure)
    size.observe(canvas)
    intersection.observe(canvas)
    reduced.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)
    if (interactive) {
      parent.addEventListener('pointermove', track, { passive: true })
      parent.addEventListener('pointerleave', leave)
    }
    return () => {
      size.disconnect()
      intersection.disconnect()
      cancelAnimationFrame(frame)
      reduced.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
      parent.removeEventListener('pointermove', track)
      parent.removeEventListener('pointerleave', leave)
    }
  }, [interactive])

  return <canvas ref={ref} className={'scientific-background ' + className} aria-hidden="true" />
}
