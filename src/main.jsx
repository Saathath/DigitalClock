import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Clock from './clock.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
  <Clock/>
  {/*<App /> */}
  </StrictMode>,
)
