import { useRef } from 'react'
import Hero from '../sections/Hero.jsx'
import { AboutSection, BiologicalControl, CinematicSection, Differentials, InstitutionalStrip } from '../sections/Institutional.jsx'
import ProductsSection from '../sections/ProductsSection.jsx'
import SolutionsSection from '../sections/SolutionsSection.jsx'
import { ContactDetails, FinalCTA } from '../sections/ContactSection.jsx'
import { useSectionMotion } from '../hooks/useSectionMotion.js'

export default function Home() {
  const root = useRef(null)
  useSectionMotion(root)
  return <div ref={root}>
    <Hero />
    <InstitutionalStrip />
    <AboutSection />
    <ProductsSection />
    <SolutionsSection />
    <CinematicSection />
    <BiologicalControl />
    <Differentials />
    <ContactDetails />
    <FinalCTA />
  </div>
}
