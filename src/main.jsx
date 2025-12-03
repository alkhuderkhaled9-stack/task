import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import RegistertionForm from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RegistertionForm />
  </StrictMode>,
)
