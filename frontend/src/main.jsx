import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Suppress specific console errors early
if (typeof window !== 'undefined') {
  const originalError = console.error;
  const originalWarn = console.warn;
  
    console.error = function(...args) {
      try {
        const firstArg = args[0];
        if (firstArg && typeof firstArg === 'string') {
          if (firstArg.includes('Cannot read properties') || 
              firstArg.includes('@react-refresh') || 
              firstArg.includes('gsi InternalRuntime') ||
              firstArg.includes('Cross-Origin-Opener-Policy') ||
              firstArg.includes('Failed to load resource')) {
            return;
          }
        }
      } catch (e) {}
      
      // Safely call original error with stringified symbols or objects
      const safeArgs = args.map(arg => {
        try {
          if (typeof arg === 'symbol') return arg.toString();
          return arg;
        } catch (e) {
          return '[Unstringifiable Object]';
        }
      });
      return originalError.apply(console, safeArgs);
    };

    console.warn = function(...args) {
      try {
        const firstArg = args[0];
        if (firstArg && typeof firstArg === 'string') {
          if (firstArg.includes('GSI') || firstArg.includes('credential_button_library') || firstArg.includes('Future Flag')) {
            return;
          }
        }
      } catch (e) {}
      
      const safeArgs = args.map(arg => {
        try {
          if (typeof arg === 'symbol') return arg.toString();
          return arg;
        } catch (e) {
          return '[Unstringifiable Object]';
        }
      });
      return originalWarn.apply(console, safeArgs);
    };
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
