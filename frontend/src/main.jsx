import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Note: StrictMode disabled to prevent Google OAuth multiple initialization warning
ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
)
