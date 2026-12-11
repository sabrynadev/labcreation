import { Atom, Bug, CalendarDays, FlaskConical, PackageCheck } from 'lucide-react'
import { AnimatedText, RevealImage } from '../components/animations/Reveal.jsx'
import { Action } from '../components/ui/Actions.jsx'
import { biologicalControlSource } from '../config/company.js'
import { differentials } from '../data/solutions.js'

const strip = [
  [CalendarDays, 'Desde 2011'], [Bug, 'Entomologia'], [Atom, 'Controle biológico'],
  [FlaskConical, 'Pesquisa científica'], [PackageCheck, 'Envios nacionais'],
]

export function InstitutionalStrip() {
  return <div className="institutional-strip"><ul className="wrap">
    {strip.map(([Icon, text]) => <li key={text}><Icon size={16} aria-hidden="true" />{text}</li>)}
  </ul></div>
}

export function AboutSection({ standalone = false }) {
  return <section id="conheca" className="section about-section" data-reveal-section aria-labelledby={standalone ? 'historia' : 'sobre-titulo'}>
    <div className="wrap about-grid">
      <div className="about-copy">
        <p className="eyebrow section-label"><span aria-hidden="true" />Sobre a Lab Creation</p>
        <div id={standalone ? 'historia' : 'sobre-titulo'}><AnimatedText className="section-title">Onde a ciência encontra <em>novas possibilidades.</em></AnimatedText></div>
        <div className="about-text" data-beat>
          <p>Desde 2011, a Lab Creation desenvolve e fabrica gaiolas entomológicas e soluções para criação de insetos e ácaros destinados ao controle biológico.</p>
          <p>Com foco em qualidade, inovação e precisão, buscamos apoiar o desenvolvimento da pesquisa científica e contribuir para uma agricultura mais sustentável.</p>
          <p>Localizada em Piracicaba, interior de São Paulo, a Lab Creation realiza envios para todo o Brasil.</p>
        </div>
        {!standalone && <Action to="/sobre" tone="outline">Conheça nossa história</Action>}
      </div>
      <div className="about-visual">
        <RevealImage src="/images/wing.webp" alt="Composição macro de nervuras de uma asa translúcida" caption="Estudo visual de uma asa · imagem ilustrativa" />
        <span className="year-stamp" data-beat><span>Desde</span><strong>2011</strong></span>
        <span className="figure-line" data-rule aria-hidden="true" />
      </div>
    </div>
  </section>
}

export function CinematicSection() {
  return <section className="cinematic" data-reveal-section aria-label="A natureza inspira. A ciência transforma.">
    <img src="/images/forest.webp" alt="" width="1536" height="1024" loading="lazy" decoding="async" data-parallax />
    <div className="cinematic-overlay" aria-hidden="true" />
    <div className="wrap cinematic-copy">
      <AnimatedText className="cinematic-title">A natureza inspira.<br /><em>A ciência transforma.</em></AnimatedText>
      <span className="cinematic-caption">Imagem ilustrativa</span>
    </div>
  </section>
}

export function BiologicalControl() {
  return <section id="controle-biologico" className="section biology-section" data-reveal-section>
    <div className="wrap biology-grid">
      <div>
        <p className="eyebrow section-label"><span aria-hidden="true" />Controle biológico</p>
        <AnimatedText className="section-title">Tecnologia a favor do <em>equilíbrio natural.</em></AnimatedText>
      </div>
      <div className="biology-copy" data-beat>
        <p>O controle biológico usa inimigos naturais de pragas, como insetos benéficos e ácaros predadores, para ajudar a manejar suas populações.</p>
        <p>As estruturas de criação dão suporte ao trabalho de quem pesquisa e cria os insetos e ácaros usados nesse contexto. É nessa etapa que se inserem as soluções da Lab Creation.</p>
        <a className="text-link" href={biologicalControlSource} target="_blank" rel="noopener noreferrer">Saiba mais sobre controle biológico na Embrapa</a>
      </div>
    </div>
  </section>
}

export function Differentials() {
  return <section className="section differentials" data-reveal-section aria-labelledby="diferenciais">
    <div className="wrap differentials-grid">
      <div>
        <p className="eyebrow section-label"><span aria-hidden="true" />Diferenciais</p>
        <h2 className="section-title" id="diferenciais">Experiência em <em>entomologia.</em></h2>
      </div>
      <ol>{differentials.map(([name, description], index) => <li key={name} data-beat>
        <span className="differential-line" data-rule aria-hidden="true" />
        <span className="mono" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
        <div><h3>{name}</h3><p>{description}</p></div>
      </li>)}</ol>
    </div>
  </section>
}
