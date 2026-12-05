import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ClickNLaughAnimation from './ClickNLaughAnimation.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ClickNLaughAnimation />
  </StrictMode>
)
