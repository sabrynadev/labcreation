import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import '@fontsource-variable/space-grotesk/wght.css'
import '@fontsource-variable/manrope/wght.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import './styles/variables.css'
import './styles/globals.css'
import './styles/home.css'
import './styles/pages.css'
import './styles/animations.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </BrowserRouter>
  </StrictMode>,
)
