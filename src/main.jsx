import React from 'react'
import ReactDOM from 'react-dom/client'
import { HashRouter } from 'react-router-dom'
import App from './App'
import { PreferenciasProvider } from './hooks/usePreferencias'
import './styles/index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <PreferenciasProvider>
      {/* rotas com # por causa do GitHub Pages */}
      <HashRouter>
        <App />
      </HashRouter>
    </PreferenciasProvider>
  </React.StrictMode>,
)
