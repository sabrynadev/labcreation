import { Link } from 'react-router-dom'
import { solutions } from '../data/solutions.js'
import { AnimatedText } from '../components/animations/Reveal.jsx'
import { Action } from '../components/ui/Actions.jsx'

export default function SolutionsSection({ standalone = false }) {
  return <section className="section solutions-section" data-reveal-section aria-labelledby="solutions-title">
    <div className="wrap">
      <div className="section-leading">
        <div>
          <p className="eyebrow section-label"><span aria-hidden="true" />Áreas de atuação</p>
          <div id="solutions-title"><AnimatedText className="section-title">Conectando conhecimento <em>e natureza.</em></AnimatedText></div>
        </div>
        {!standalone && <Action to="/solucoes" tone="outline">Conheça as aplicações</Action>}
      </div>
      <div className="bento">
        {solutions.map(({ id, title, description, icon: Icon, image, alt }) => <article key={id} id={'area-' + id} className={'bento-item bento-' + id} data-beat>
          {image && <img src={image} alt={alt} width="1536" height="1024" loading="lazy" decoding="async" />}
          <div className="bento-content">
            <Icon size={25} strokeWidth={1.45} aria-hidden="true" />
            <div><h3>{title}</h3><p>{description}</p>{standalone && <Link className="text-link" to="/produtos">Ver linhas de soluções</Link>}</div>
          </div>
          {image && <span className="bento-caption">Imagem ilustrativa</span>}
        </article>)}
      </div>
    </div>
  </section>
}
