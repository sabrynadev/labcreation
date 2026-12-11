import { useRef } from 'react'
import PageIntro, { Breadcrumb } from '../components/layout/PageIntro.jsx'
import { ContactDetails } from '../sections/ContactSection.jsx'
import QuoteForm from '../components/forms/QuoteForm.jsx'
import { useSectionMotion } from '../hooks/useSectionMotion.js'

export default function Contact() {
  const root = useRef(null)
  useSectionMotion(root)
  return <div ref={root}>
    <PageIntro eyebrow="Contato e orçamento" title={<>Fale com a <em>Lab Creation.</em></>} text="Conte sobre a sua necessidade ou converse diretamente com a nossa equipe pelo WhatsApp.">
      <Breadcrumb items={[{ label: 'Contato' }]} />
    </PageIntro>
    <div className="section contact-page">
      <div className="wrap contact-page-grid">
        <section id="orcamento" aria-label="Orçamento pelo WhatsApp" tabIndex={-1}><QuoteForm /></section>
        <ContactDetails embedded />
      </div>
    </div>
  </div>
}
