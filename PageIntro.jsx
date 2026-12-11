import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export function Breadcrumb({ items }) {
  return <nav className="breadcrumbs" aria-label="Localização na navegação"><ol>
    <li><Link to="/">Início</Link></li>
    {items.map((item) => <li key={item.label}><ChevronRight size={12} aria-hidden="true" />{item.to ? <Link to={item.to}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}</li>)}
  </ol></nav>
}

export default function PageIntro({ eyebrow, title, text, children, photo }) {
  return <section className={'page-intro' + (photo ? ' page-intro--photo' : '')}>
    {photo && <img src={photo} alt="" className="page-intro-image" width="1536" height="1024" decoding="async" />}
    <div className="wrap">
      {children}
      <p className="eyebrow section-label"><span aria-hidden="true" />{eyebrow}</p>
      <h1>{title}</h1>
      {text && <p className="page-deck">{text}</p>}
    </div>
    {photo && <span className="page-intro-caption">Imagem ilustrativa</span>}
  </section>
}
