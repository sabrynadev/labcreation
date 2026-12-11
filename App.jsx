import { lazy, Suspense, useLayoutEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home.jsx'
import { Header } from './components/layout/Header.jsx'
import Footer from './components/layout/Footer.jsx'
import { PageTransition, RouteEffects, ScrollProgress } from './components/layout/PageTransition.jsx'
import WhatsAppButton from './components/layout/WhatsAppButton.jsx'
import Preloader from './components/animations/Preloader.jsx'

const About = lazy(() => import('./pages/About.jsx'))
const Products = lazy(() => import('./pages/Products.jsx'))
const ProductDetails = lazy(() => import('./pages/ProductDetails.jsx'))
const Solutions = lazy(() => import('./pages/Solutions.jsx'))
const Contact = lazy(() => import('./pages/Contact.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))

function RoutesReady({ onReady }) {
  const { pathname } = useLocation()
  useLayoutEffect(() => { onReady(pathname) }, [onReady, pathname])
  return null
}

export default function App() {
  const location = useLocation()
  const [readyPath, setReadyPath] = useState('')
  return <>
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <ScrollProgress />
    <Header />
    <RouteEffects ready={readyPath === location.pathname} />
    <Suspense fallback={<div className="route-loading" role="status">Carregando página…</div>}>
      <PageTransition key={location.pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<About />} />
          <Route path="/produtos" element={<Products />} />
          <Route path="/produtos/:slug" element={<ProductDetails />} />
          <Route path="/solucoes" element={<Solutions />} />
          <Route path="/contato" element={<Contact key={location.search} />} />
          <Route path="/404" element={<NotFound />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <RoutesReady onReady={setReadyPath} />
      </PageTransition>
    </Suspense>
    <Footer />
    <WhatsAppButton />
    {location.pathname === '/' && <Preloader />}
  </>
}
