import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// Suppress specific console errors early
if (typeof window !== 'undefined') {
  const originalError = console.error;
  const originalWarn = console.warn;
  
    const suppressedMessages = [
      'Cannot read properties',
      '@react-refresh',
      'gsi InternalRuntime',
      'Cross-Origin-Opener-Policy',
      'Failed to load resource',
      'chat widget'
    ];

    console.error = function(...args) {
      try {
        const checkArg = (arg) => {
          if (!arg) return false;
          const msg = typeof arg === 'string' ? arg : (arg.message || String(arg));
          return suppressedMessages.some(m => msg.includes(m));
        };
        
        if (checkArg(args[0]) || (args[1] && checkArg(args[1]))) {
          return;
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
