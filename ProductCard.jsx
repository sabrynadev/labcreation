import { Action, WhatsAppIcon } from '../ui/Actions.jsx'
import { getCategory } from '../../data/products.js'
import { productQuoteLink } from '../../utils/whatsapp.js'

export function ProductCard({ product }) {
  const image = product.images?.[0]
  return <article className="product-card" data-beat>
    {image && <div className="product-card-image"><img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async" /></div>}
    <div className="product-card-content">
      <p className="eyebrow">{getCategory(product.category)?.name}</p>
      <h2>{product.name}</h2>
      <p>{product.summary || product.description}</p>
      <div className="product-actions">
        <Action to={'/produtos/' + product.slug} tone="outline">Ver detalhes</Action>
        <Action href={productQuoteLink(product.name)} icon={WhatsAppIcon}>Solicitar orçamento</Action>
      </div>
    </div>
  </article>
}
