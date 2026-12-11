import { useParams } from 'react-router-dom'
import { getCategory, products } from '../data/products.js'
import { productQuoteLink } from '../utils/whatsapp.js'
import { Action, WhatsAppIcon } from '../components/ui/Actions.jsx'
import PageIntro, { Breadcrumb } from '../components/layout/PageIntro.jsx'
import { ProductCard } from '../components/products/ProductCard.jsx'
import ProductGallery from '../components/products/ProductGallery.jsx'
import NotFound from './NotFound.jsx'

export default function ProductDetails() {
  const { slug } = useParams()
  const product = products.find((item) => item.slug === slug)
  if (!product) return <NotFound />
  const category = getCategory(product.category)
  const attributes = [['Dimensões', product.dimensions], ['Materiais', product.materials], ['Aplicações', product.applications], ...Object.entries(product.specifications || {}), ['Informações adicionais', product.additional]]
    .filter(([, value]) => (Array.isArray(value) ? value.length : Boolean(value)))
  const related = products.filter((item) => item.slug !== slug && item.category === product.category).slice(0, 3)
  const hasImages = Boolean(product.images?.length)

  return <>
    <PageIntro eyebrow={category?.name || 'Produto'} title={product.name}>
      <Breadcrumb items={[{ label: 'Produtos', to: '/produtos' }, { label: product.name }]} />
    </PageIntro>
    <section className="section product-detail">
      <div className={'wrap product-detail-grid' + (hasImages ? ' has-images' : '')}>
        {hasImages && <ProductGallery key={slug} images={product.images} name={product.name} />}
        <div>
          <h2>Sobre o produto</h2>
          <p>{product.description || product.summary}</p>
          {attributes.length > 0 && <dl>{attributes.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{
            Array.isArray(value) ? <ul>{value.map((item) => <li key={item}>{item}</li>)}</ul> : value
          }</dd></div>)}</dl>}
          <Action href={productQuoteLink(product.name)} icon={WhatsAppIcon}>Solicitar orçamento</Action>
        </div>
      </div>
    </section>
    {related.length > 0 && <section className="section light related"><div className="wrap"><h2 className="section-title">Produtos relacionados</h2><div className="catalog-grid">{related.map((item) => <ProductCard key={item.slug} product={item} />)}</div></div></section>}
  </>
}
