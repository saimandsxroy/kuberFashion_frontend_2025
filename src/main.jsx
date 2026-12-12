import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './Appp.jsx'
import './styles/globals.css'
import { BrowserRouter } from 'react-router-dom'

ReactDOM.createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
