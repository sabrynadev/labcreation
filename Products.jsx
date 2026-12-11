import { useState } from 'react'
import { ChevronDown, Search } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { categories, getCategory, products } from '../data/products.js'
import { categoryQuoteLink, whatsappLink } from '../utils/whatsapp.js'
import PageIntro, { Breadcrumb } from '../components/layout/PageIntro.jsx'
import { Action, WhatsAppIcon } from '../components/ui/Actions.jsx'
import { ProductCard } from '../components/products/ProductCard.jsx'

const normalize = (text) => (text || '').normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().trim()
const hasProducts = products.length > 0
const filterCategories = hasProducts ? categories.filter(({ id }) => products.some(({ category }) => category === id)) : categories

export default function Products() {
  const [params, setParams] = useSearchParams()
  const [query, setQuery] = useState(() => params.get('busca') || '')
  const category = getCategory(params.get('categoria'))?.id || ''
  const selected = getCategory(category)
  const matches = (text) => normalize(query).split(/\s+/).every((term) => normalize(text).includes(term))
  const results = hasProducts
    ? products.filter((item) => (!category || item.category === category) && matches([item.name, item.summary, item.description, getCategory(item.category)?.name].join(' ')))
    : categories.filter((item) => (!category || item.id === category) && matches(item.name + ' ' + item.description))
  const count = results.length + (hasProducts ? results.length === 1 ? ' produto' : ' produtos' : results.length === 1 ? ' linha de soluções' : ' linhas de soluções')

  function selectCategory(value) {
    const next = new URLSearchParams(params)
    if (value) next.set('categoria', value)
    else next.delete('categoria')
    setParams(next)
  }

  function clear() {
    setQuery('')
    setParams({})
  }

  return <>
    <PageIntro eyebrow="Catálogo Lab Creation" title={<>Precisão em <em>cada detalhe.</em></>} text="Explore as linhas de soluções para entomologia e controle biológico.">
      <Breadcrumb items={[{ label: 'Produtos' }]} />
    </PageIntro>
    <section className="section light catalog-section" aria-label="Pesquisar no catálogo">
      <div className="wrap">
        <div className="catalog-controls">
          <div className="field">
            <label htmlFor="catalog-search">Pesquisar no catálogo</label>
            <div className="search-shell"><Search size={19} aria-hidden="true" /><input id="catalog-search" type="search" value={query} maxLength={120} placeholder={hasProducts ? 'Nome, categoria ou aplicação' : 'Gaiolas, insetos ou ácaros'} onChange={(event) => setQuery(event.target.value)} /></div>
          </div>
          <div className="field">
            <label htmlFor="catalog-category">Categoria</label>
            <div className="select-shell"><select id="catalog-category" value={category} onChange={(event) => selectCategory(event.target.value)}>
              <option value="">Todas as categorias</option>
              {selected && !filterCategories.includes(selected) && <option value={selected.id}>{selected.name}</option>}
              {filterCategories.map(({ id, name }) => <option key={id} value={id}>{name}</option>)}
            </select><ChevronDown size={17} aria-hidden="true" /></div>
          </div>
          <button className="catalog-clear text-link" type="button" disabled={!query && !category} onClick={clear}>Limpar filtros</button>
        </div>
        <p className="catalog-count" role="status">{count}</p>
        {!results.length ? <div className="catalog-empty"><h2>Nenhum resultado encontrado.</h2><p>Tente outro termo ou limpe os filtros para ver todas as opções.</p><Action onClick={clear} tone="ink" type="button">Limpar pesquisa</Action></div> :
          <div className="catalog-grid">
            {hasProducts ? results.map((item) => <ProductCard key={item.slug} product={item} />) : results.map((item) => <article className="catalog-category" key={item.id}>
              <h2>{item.name}</h2><p>{item.description}</p>
              <Action to={'/contato?interesse=' + item.id + '#orcamento'} tone="ink">Solicitar orçamento</Action>
            </article>)}
          </div>}
        {!hasProducts && <aside className="catalog-note"><div><h2>Consulte os produtos com nossa equipe.</h2><p>Fale conosco para conhecer as opções da sua linha e solicitar informações técnicas para o seu projeto.</p></div>
          <Action href={selected ? categoryQuoteLink(selected.name) : whatsappLink()} tone="ink" icon={WhatsAppIcon}>Consultar pelo WhatsApp</Action>
        </aside>}
      </div>
    </section>
  </>
}
