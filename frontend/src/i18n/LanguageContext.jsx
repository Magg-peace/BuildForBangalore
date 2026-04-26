import React, { createContext, useContext, useState, useEffect } from 'react';
import { translations } from './translations';

// Create language context
const LanguageContext = createContext();

// Language Provider Component
export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(() => {
    // Get language from localStorage or default to 'en'
    return localStorage.getItem('medinest_language') || 'en';
  });

  // Save language preference to localStorage
  useEffect(() => {
    localStorage.setItem('medinest_language', language);
  }, [language]);

  const changeLanguage = (lang) => {
    if (translations[lang]) {
      setLanguage(lang);
    }
  };

  const t = (key) => {
    try {
      if (!key || typeof key !== 'string') return String(key || '');
      const keys = key.split('.');
      let value = translations[language];
      
      for (let k of keys) {
        if (value && typeof value === 'object') {
          value = value[k];
        } else {
          return key;
        }
      }
      
      // Safety check: allow arrays (for .map()), otherwise return strings to prevent React errors
      if (typeof value === 'string') return value;
      if (typeof value === 'number') return String(value);
      if (Array.isArray(value)) return value;
      return key;
    } catch (err) {
      return String(key || '');
    }
  };

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

// Custom hook to use language context
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
