import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Tabs from './components/Tabs.jsx'

createRoot(document.getElementById('root')).render(
  <Tabs>
    <StrictMode>
      <App />
    </StrictMode>
  </Tabs>
)
