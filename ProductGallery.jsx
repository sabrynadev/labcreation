import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react'

export default function ProductGallery({ images, name }) {
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const dialog = useRef(null)
  const trigger = useRef(null)
  const close = useRef(null)
  const reduced = useReducedMotion()
  const image = images[index]

  function step(by) {
    setIndex((previous) => (previous + by + images.length) % images.length)
  }

  useEffect(() => {
    if (!open) return
    const element = dialog.current
    const opener = trigger.current
    element.showModal()
    close.current?.focus()
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = overflow
      element.close()
      opener?.focus()
    }
  }, [open])

  if (!image) return null

  return <div className="gallery">
    <button type="button" ref={trigger} className="gallery-main" onClick={() => setOpen(true)} aria-label={'Ampliar foto ' + (index + 1) + ' de ' + name}>
      <img src={image.src} alt={image.alt} width={image.width} height={image.height} decoding="async" />
      <span><ZoomIn size={20} />Ampliar imagem</span>
    </button>
    {images.length > 1 && <div className="gallery-thumbnails" aria-label="Fotos do produto">
      {images.map((entry, i) => <button key={entry.src} type="button" aria-pressed={index === i} onClick={() => setIndex(i)} aria-label={'Selecionar foto ' + (i + 1)}>
        <img src={entry.src} alt={entry.alt} width={entry.width} height={entry.height} loading="lazy" />
      </button>)}
    </div>}
    <dialog ref={dialog} className="gallery-dialog" aria-label={'Imagens de ' + name} onCancel={(event) => { event.preventDefault(); setOpen(false) }}
      onClick={(event) => { if (event.target === dialog.current) setOpen(false) }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') step(-1)
        if (event.key === 'ArrowRight') step(1)
      }}>
      {open && <motion.div className="gallery-modal" initial={reduced ? false : { opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .26 }}>
        <button type="button" className="gallery-close icon-control" ref={close} onClick={() => setOpen(false)} aria-label="Fechar ampliação"><X /></button>
        <img src={image.src} alt={image.alt} width={image.width} height={image.height} />
        {images.length > 1 && <div className="gallery-controls">
          <button type="button" className="icon-control" onClick={() => step(-1)} aria-label="Foto anterior"><ChevronLeft /></button>
          <span aria-live="polite">{index + 1} / {images.length}</span>
          <button type="button" className="icon-control" onClick={() => step(1)} aria-label="Próxima foto"><ChevronRight /></button>
        </div>}
      </motion.div>}
    </dialog>
  </div>
}
