import { Instagram } from 'lucide-react'
import { company } from '../../config/company.js'
import { whatsappLink } from '../../utils/whatsapp.js'
import { WhatsAppIcon } from '../ui/Actions.jsx'
import { Wordmark } from './Header.jsx'

export default function Footer() {
  return <footer className="site-footer">
    <div className="wrap footer-inner">
      <Wordmark />
      <p>© {new Date().getFullYear()} Lab Creation. Todos os direitos reservados.</p>
      {import.meta.env.VITE_STUDIO_CREDIT === 'true' && <a href={company.studio} target="_blank" rel="noopener noreferrer">Desenvolvido por Nyx Studio</a>}
      <div className="footer-social">
        <a href={company.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram da Lab Creation"><Instagram size={18} /></a>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp da Lab Creation"><WhatsAppIcon size={20} /></a>
      </div>
    </div>
  </footer>
}
