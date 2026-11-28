import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import App from './App'
import { initPwaUpdates } from './lib/pwa-update'
createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>)
initPwaUpdates()
