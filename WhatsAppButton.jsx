import { motion, useReducedMotion } from 'framer-motion'
import { whatsappLink } from '../../utils/whatsapp.js'
import { WhatsAppIcon } from '../ui/Actions.jsx'

export default function WhatsAppButton() {
  const reduce = useReducedMotion()
  return <motion.a className="whatsapp-float" href={whatsappLink()} target="_blank" rel="noopener noreferrer"
    aria-label="Falar com a Lab Creation pelo WhatsApp" initial={reduce ? false : { opacity: 0, scale: .85 }}
    animate={{ opacity: 1, scale: 1 }} transition={{ delay: reduce ? 0 : .55, duration: .32 }}>
    <WhatsAppIcon /><span className="whatsapp-tooltip" aria-hidden="true">Fale pelo WhatsApp</span>
  </motion.a>
}
