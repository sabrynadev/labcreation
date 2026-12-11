import PageIntro from '../components/layout/PageIntro.jsx'
import { Action } from '../components/ui/Actions.jsx'

export default function NotFound() {
  return <div className="not-found">
    <PageIntro eyebrow="Erro 404" title={<>Página <em>não encontrada.</em></>} text="Confira o endereço ou continue explorando as soluções da Lab Creation." />
    <div className="wrap not-found-actions"><Action to="/">Voltar ao início</Action><Action to="/produtos" tone="outline">Explorar catálogo</Action></div>
  </div>
}
