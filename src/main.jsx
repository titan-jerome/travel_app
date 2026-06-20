import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Ramblin from './Ramblin.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Ramblin />
  </StrictMode>,
)
