import { useRef } from 'react'
import { AboutSection, CinematicSection, Differentials } from '../sections/Institutional.jsx'
import { FinalCTA } from '../sections/ContactSection.jsx'
import PageIntro, { Breadcrumb } from '../components/layout/PageIntro.jsx'
import { useSectionMotion } from '../hooks/useSectionMotion.js'

export default function About() {
  const root = useRef(null)
  useSectionMotion(root)
  return <div ref={root}>
    <PageIntro eyebrow="Sobre a Lab Creation" title={<>Ciência aplicada <em>à criação.</em></>} text="Desde 2011, desenvolvemos soluções para quem trabalha com insetos e ácaros." photo="/images/wing.webp">
      <Breadcrumb items={[{ label: 'Sobre' }]} />
    </PageIntro>
    <AboutSection standalone />
    <CinematicSection />
    <Differentials />
    <FinalCTA />
  </div>
}
