import { Box, Bug, ScanLine } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Action } from '../components/ui/Actions.jsx'
import { AnimatedText } from '../components/animations/Reveal.jsx'
import { categories, products } from '../data/products.js'
import { ProductCard } from '../components/products/ProductCard.jsx'

const icons = { box: Box, bug: Bug, scan: ScanLine }

export function CategoryList({ quote = false }) {
  return <ol className="category-list">
    {categories.map(({ id, name, description, icon }, index) => {
      const Icon = icons[icon]
      const target = quote ? '/contato?interesse=' + id + '#orcamento' : '/produtos?categoria=' + id
      return <li key={id} data-beat>
        <Link to={target} state={quote ? undefined : { showCategory: true }} className="category-row">
          <span className="category-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <Icon size={28} aria-hidden="true" strokeWidth={1.35} />
          <span><strong>{name}</strong><span>{description}</span></span>
          <span className="category-action">{quote ? 'Consultar esta linha' : 'Explorar linha'}</span>
        </Link>
      </li>
    })}
  </ol>
}

export default function ProductsSection() {
  const featured = products.filter((product) => product.featured).slice(0, 4)
  return <section className="section product-section light" data-reveal-section aria-labelledby="produtos-titulo">
    <div className={'wrap product-layout' + (featured.length > 2 ? ' product-layout--featured' : '')}>
      <div className="product-intro">
        <p className="eyebrow section-label"><span aria-hidden="true" />Catálogo Lab Creation</p>
        <div id="produtos-titulo"><AnimatedText className="section-title">Precisão em <em>cada detalhe.</em></AnimatedText></div>
        <p>Soluções desenvolvidas para o universo da entomologia e do controle biológico.</p>
        <Action to="/produtos" tone="ink" magnetic>Explorar catálogo</Action>
      </div>
      {featured.length ? <div className="featured-list">{featured.map((product) => <ProductCard key={product.slug} product={product} />)}</div> : <CategoryList />}
    </div>
  </section>
}
