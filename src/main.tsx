import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// Phase 5 Animation System CSS imports
import '@/components/animations/skeleton-animations.css'
import '@/components/animations/mvpblocks-enhancements.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
