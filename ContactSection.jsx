import { Instagram, MapPin, PackageCheck } from 'lucide-react'
import { company } from '../config/company.js'
import { Action, WhatsAppIcon } from '../components/ui/Actions.jsx'
import { AnimatedText } from '../components/animations/Reveal.jsx'
import ScientificBackground from '../components/animations/ScientificBackground.jsx'
import { mapsLink, whatsappLink } from '../utils/whatsapp.js'

export function ContactDetails({ embedded = false }) {
  return <section className={'contact-details' + (embedded ? ' contact-details--embedded' : ' section contact-section')} data-reveal-section aria-labelledby="localizacao">
    <div className={embedded ? '' : 'wrap contact-details-grid'}>
      <div>
        <p className="eyebrow section-label"><span aria-hidden="true" />Contato e localização</p>
        <div id="localizacao"><AnimatedText className="section-title">De Piracicaba <em>para todo o Brasil.</em></AnimatedText></div>
      </div>
      <div className="contact-items">
        <div data-beat><WhatsAppIcon /><div><h3>WhatsApp comercial</h3><a href={whatsappLink()} target="_blank" rel="noopener noreferrer">{company.phone}</a></div></div>
        <div data-beat><Instagram size={22} aria-hidden="true" /><div><h3>Instagram</h3><a href={company.instagram} target="_blank" rel="noopener noreferrer">@labcreation.bio</a></div></div>
        <div data-beat><MapPin size={22} aria-hidden="true" /><div><h3>Endereço</h3><address>{company.street}<br />{company.district}<br />{company.city} — {company.state} · CEP {company.postalCode}</address></div></div>
        <div data-beat><PackageCheck size={22} aria-hidden="true" /><div><h3>Envios nacionais</h3><p>Realizamos envios para todo o Brasil.</p></div></div>
        <div className="contact-actions"><Action href={mapsLink} tone="outline">Como chegar</Action>{!embedded && <Action to="/contato#orcamento">Solicitar orçamento</Action>}</div>
      </div>
    </div>
  </section>
}

export function FinalCTA() {
  return <section className="final-cta" data-reveal-section>
    <ScientificBackground />
    <div className="wrap final-cta-inner">
      <AnimatedText className="section-title">Vamos desenvolver <em>novas possibilidades?</em></AnimatedText>
      <p data-beat>Conheça nossas soluções e encontre o produto adequado às suas necessidades.</p>
      <Action to="/contato#orcamento" magnetic icon={WhatsAppIcon}>Solicitar orçamento</Action>
    </div>
  </section>
}
