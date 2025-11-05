import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// Phase 5 Animation System CSS imports
import '@/components/animations/skeleton-animations.css'
import '@/components/animations/mvpblocks-enhancements.css'

import App from './App.tsx';

// Phase : Auth
import { ClerkProvider } from '@clerk/clerk-react';
// import getBaseUrl from './lib/config.ts'

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;
// const BASE_URL = getBaseUrl(); //not essential, but good practice

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
      <App />
    </ClerkProvider>
  </StrictMode>,
)
