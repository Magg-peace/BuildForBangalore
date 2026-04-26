import React from 'react';
import { useLanguage } from './LanguageContext';

export default function LanguageToggle() {
  const { language, changeLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-2 bg-white rounded-full shadow-lg px-2 py-1 border-2 border-gray-200 hover:border-blue-400 transition-all">
      <button
        onClick={() => changeLanguage('en')}
        className={`px-3 py-2 rounded-full font-semibold transition-all ${
          language === 'en'
            ? 'bg-blue-500 text-white shadow-lg'
            : 'text-gray-600 hover:text-blue-500'
        }`}
      >
        EN
      </button>
      <div className="text-gray-300">|</div>
      <button
        onClick={() => changeLanguage('kn')}
        className={`px-3 py-2 rounded-full font-semibold transition-all ${
          language === 'kn'
            ? 'bg-blue-500 text-white shadow-lg'
            : 'text-gray-600 hover:text-blue-500'
        }`}
      >
        ಕ
      </button>
    </div>
  );
}
