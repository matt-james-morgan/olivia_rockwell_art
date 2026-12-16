import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { getWebInstrumentations, initializeFaro } from '@grafana/faro-web-sdk'
import './index.css'
import App from './App.tsx'

// Grafana Frontend Observability: reports JS errors and page speed from real visitors.
// Live domain only, so local dev and Vercel previews don't add noise.
if (location.hostname.endsWith('orockwell-fineart.com')) {
  initializeFaro({
    url: 'https://faro-collector-prod-ca-east-0.grafana.net/collect/9deaf039bff471f2f95a55d2ec27df28',
    app: { name: 'olivia-rockwell-art', environment: 'production' },
    instrumentations: [...getWebInstrumentations()],
  })
}

// Built pages arrive with their HTML already in place, so React attaches to it. The dev server and
// the "not found" page start empty.
const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
