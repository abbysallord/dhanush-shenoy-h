import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { HelmetProvider } from 'react-helmet-async'
import App from './App.jsx'
import './index.css'

const root = document.getElementById('root')
const path = window.location.pathname.replace(/\/$/, '') || '/'
const app = (
  <React.StrictMode>
    <HelmetProvider>
      <App path={path} />
    </HelmetProvider>
  </React.StrictMode>
)

if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
