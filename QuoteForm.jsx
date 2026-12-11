import { useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { categories, products } from '../../data/products.js'
import { quoteMessage, whatsappLink } from '../../utils/whatsapp.js'
import { Action, WhatsAppIcon } from '../ui/Actions.jsx'

const states = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 'PA',
  'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO',
]
const requiredFields = {
  name: 'Informe seu nome.',
  product: 'Selecione a linha ou o produto de interesse.',
  city: 'Informe sua cidade.',
  state: 'Selecione seu estado.',
  message: 'Conte um pouco sobre a sua necessidade.',
}

function Field({ name, label, error, className = '', options, multiline, ...props }) {
  const id = 'quote-' + name
  const common = {
    id, name, 'aria-invalid': Boolean(error), 'aria-describedby': error ? id + '-error' : undefined,
    required: Boolean(requiredFields[name]), ...props,
  }
  return <div className={'field ' + className}>
    <label htmlFor={id}>{label}{!requiredFields[name] && <span> opcional</span>}</label>
    {options ? <div className="select-shell"><select {...common}>{options}</select><ChevronDown size={16} aria-hidden="true" /></div>
      : multiline ? <textarea rows={4} {...common} /> : <input {...common} />}
    {error && <p className="field-error" id={id + '-error'}>{error}</p>}
  </div>
}

export default function QuoteForm() {
  const [search] = useSearchParams()
  const [errors, setErrors] = useState({})
  const [redirectLink, setRedirectLink] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const form = useRef(null)
  const selected = categories.find((category) => category.id === search.get('interesse'))?.name || ''

  function validate(input) {
    const values = Object.fromEntries(Array.from(new FormData(input), ([key, value]) => [key, value.trim()]))
    const issues = Object.fromEntries(Object.entries(requiredFields).filter(([key]) => !values[key]))
    if (input.elements.quantity.validity.badInput || (values.quantity && (!Number.isSafeInteger(Number(values.quantity)) || Number(values.quantity) < 1))) {
      issues.quantity = 'Use um número inteiro maior que zero.'
    }
    return { values, issues }
  }

  function submit(event) {
    event.preventDefault()
    const { values, issues } = validate(form.current)
    setSubmitted(true)
    setErrors(issues)
    const first = Object.keys(issues)[0]
    if (first) {
      setRedirectLink('')
      form.current.elements[first]?.focus()
      return
    }
    const href = whatsappLink(quoteMessage(values))
    setRedirectLink(href)
    window.open(href, '_blank', 'noopener,noreferrer')
  }

  function updateErrors() {
    if (submitted) setErrors(validate(form.current).issues)
    if (redirectLink) setRedirectLink('')
  }

  return <form className="quote-form" aria-label="Solicitação de orçamento" ref={form} onSubmit={submit} onChange={updateErrors} noValidate>
    <div className="form-heading"><h2>Solicitar orçamento</h2><p>Preencha os dados abaixo para preparar sua mensagem. Você vai concluir o contato pelo WhatsApp.</p></div>
    <div className="form-grid">
      <Field name="name" label="Nome" autoComplete="name" maxLength={100} error={errors.name} />
      <Field name="organization" label="Empresa ou instituição" autoComplete="organization" maxLength={120} />
      <Field name="product" label="Produto de interesse" defaultValue={selected} error={errors.product} options={<>
        <option value="">Selecione uma opção</option>
        <optgroup label="Linhas de soluções">{categories.map(({ id, name }) => <option value={name} key={id}>{name}</option>)}</optgroup>
        {products.length > 0 && <optgroup label="Produtos">{products.map(({ slug, name }) => <option value={name} key={slug}>{name}</option>)}</optgroup>}
        <option value="Quero ajuda para escolher">Quero ajuda para escolher</option>
      </>} />
      <Field name="quantity" label="Quantidade" type="number" min="1" step="1" inputMode="numeric" error={errors.quantity} />
      <Field name="city" label="Cidade" autoComplete="address-level2" maxLength={100} error={errors.city} />
      <Field name="state" label="Estado" autoComplete="address-level1" error={errors.state} options={<>
        <option value="">Selecione o estado</option>{states.map((state) => <option value={state} key={state}>{state}</option>)}
      </>} />
      <Field name="message" label="Mensagem" multiline className="field-wide" maxLength={1500} error={errors.message} />
    </div>
    <div className="form-actions">
      <Action type="submit" icon={WhatsAppIcon}>Solicitar orçamento pelo WhatsApp</Action>
      <div className="form-feedback" role="status">
        {redirectLink && <>Mensagem preparada. Para concluir, envie pelo WhatsApp. <a href={redirectLink} target="_blank" rel="noopener noreferrer">Abrir WhatsApp</a></>}
        {Object.keys(errors).length > 0 && 'Revise os campos indicados.'}
      </div>
    </div>
  </form>
}
