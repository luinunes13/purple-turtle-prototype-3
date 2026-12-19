import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { PotProvider } from './potStore.jsx'

// The claude.ai published page can't use URL paths, so that build keeps the
// current screen in memory; the in-app buttons, tabs and Back links all still work.
const Router = import.meta.env.MODE === 'artifact' ? MemoryRouter : BrowserRouter

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <PotProvider>
        <App />
      </PotProvider>
    </Router>
  </StrictMode>,
)
