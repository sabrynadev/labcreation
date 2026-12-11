import { useRef } from 'react'
import PageIntro, { Breadcrumb } from '../components/layout/PageIntro.jsx'
import { FinalCTA } from '../sections/ContactSection.jsx'
import SolutionsSection from '../sections/SolutionsSection.jsx'
import { BiologicalControl } from '../sections/Institutional.jsx'
import { useSectionMotion } from '../hooks/useSectionMotion.js'

export default function Solutions() {
  const root = useRef(null)
  useSectionMotion(root)
  return <div ref={root}>
    <PageIntro eyebrow="Soluções" title={<>Da entomologia <em>ao campo.</em></>} text="Conheça os contextos de aplicação das estruturas de criação desenvolvidas pela Lab Creation." photo="/images/ferns.webp">
      <Breadcrumb items={[{ label: 'Soluções' }]} />
    </PageIntro>
    <SolutionsSection standalone />
    <BiologicalControl />
    <FinalCTA />
  </div>
}
