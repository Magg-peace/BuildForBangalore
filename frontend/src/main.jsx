import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Suppress specific console errors early
if (typeof window !== 'undefined') {
  const originalError = console.error;
  console.error = function(...args) {
    if (args[0] && typeof args[0] === 'string') {
      // Suppress Google and React refresh errors
      if (args[0].includes('Cannot read properties') || 
          args[0].includes('@react-refresh') || 
          args[0].includes('gsi InternalRuntime')) {
        return;
      }
    }
    return originalError.apply(console, args);
  };
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
