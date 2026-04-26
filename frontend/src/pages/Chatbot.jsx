import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import { useLanguage } from '../i18n/LanguageContext';

export default function Chatbot() {
  const { t, language } = useLanguage();
  const [messages, setMessages] = useState([
    { id: 1, text: `${t('hi')} 👋 ${t('assistantGreeting')}`, sender: 'bot', timestamp: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState('all');
  const chatEndRef = useRef(null);

  // Question suggestions by category
  const questionsByCategory = {
    all: [
      { text: t('qDiet'), category: 'nutrition' },
      { text: t('qMorningSickness'), category: 'pregnancy' },
      { text: t('qExercise'), category: 'pregnancy' },
      { text: t('qVitamins'), category: 'nutrition' },
      { text: t('qStress'), category: 'wellness' },
      { text: t('qFever'), category: 'childhealth' }
    ],
    pregnancy: [
      { text: t('qWeightGain') },
      { text: t('qMorningSickness') },
      { text: t('qExercise') },
      { text: t('qSleep') },
      { text: t('qPelvicPain') }
    ],
    nutrition: [
      { text: t('qFolicAcid') },
      { text: t('qProtein') },
      { text: t('qCalcium') },
      { text: t('qCaffeine') },
      { text: t('qFoodSafety') }
    ],
    childhealth: [
      { text: t('qFever') },
      { text: t('qSeriousCough') },
      { text: t('qDiaperRash') },
      { text: t('qTeething') },
      { text: t('qVaccination') }
    ],
    wellness: [
      { text: t('qStress') },
      { text: t('qPostpartum') },
      { text: t('qMentalHealthImportance') },
      { text: t('qPosture') },
      { text: t('qPartnerSupport') }
    ]
  };

  // Scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  // Handle sending message with Gemini AI integration
  const sendMessage = async (e) => {
    if (e) e.preventDefault();
    
    if (!input.trim()) return;

    const userMessage = { 
      id: messages.length + 1, 
      text: input, 
      sender: 'user',
      timestamp: new Date()
    };
    
    const messagesCopy = [...messages, userMessage];
    setMessages(messagesCopy);
    const userQuery = input;
    setInput('');
    setLoading(true);

    try {
      // Use Google Gemini API for real-time response
      const geminiApiKey = import.meta.env.VITE_GEMINI_API_KEY;
      
      if (!geminiApiKey) {
        throw new Error('Gemini API key not configured');
      }

      const response = await axios.post(
        'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent',
        {
          contents: [{
            parts: [{
              text: `You are a friendly healthcare assistant for MediNest. Provide helpful, accurate information about pregnancy, child health, nutrition, and wellness. Keep responses concise and practical. Always encourage consulting healthcare professionals for serious concerns. If the user asks in Kannada, respond in Kannada.\n\nUser question: ${userQuery}`
            }]
          }]
        },
        {
          params: { key: geminiApiKey },
          timeout: 15000
        }
      );

      let responseText = language === 'kn' ? 'ನನ್ನಿಂದ ಪ್ರತಿಕ್ರಿಯೆ ನೀಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.' : 'I could not generate a response. Please try again.';
      
      if (response.data && response.data.candidates && response.data.candidates[0]) {
        const candidate = response.data.candidates[0];
        if (candidate.content && candidate.content.parts && candidate.content.parts[0]) {
          responseText = candidate.content.parts[0].text;
        }
      }

      const botMessage = {
        id: messagesCopy.length + 1,
        text: responseText,
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage = {
        id: messagesCopy.length + 1,
        text: language === 'kn' ? 'ಕ್ಷಮಿಸಿ, ಈ ಸಮಯದಲ್ಲಿ ನನಗೆ ಉತ್ತರಿಸಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ. ದಯವಿಟ್ಟು ನಂತರ ಪ್ರಯತ್ನಿಸಿ.' : 'I\'m having trouble responding right now. Please try again later. For emergencies, call your healthcare provider.',
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    }
    setLoading(false);
  };

  // Handle question click
  const handleQuestionClick = (q) => {
    setInput(q);
    // Auto-send for quick actions
    setTimeout(() => {
      const inputField = document.querySelector('input[type="text"]');
      if (inputField) {
        // Trigger manual submission logic
        const event = new Event('submit', { cancelable: true, bubbles: true });
        inputField.closest('form').dispatchEvent(event);
      }
    }, 100);
  };

  const relevantQuestions = questionsByCategory[category] || questionsByCategory.all;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 h-[calc(100vh-120px)] flex flex-col">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">🤖 {t('healthAssistant')}</h1>
        <p className="text-gray-600">{t('chatbotSubtitle')}</p>
      </div>

      {/* Category Filter */}
      <div className="mb-4 flex gap-2 flex-wrap">
        {['all', 'pregnancy', 'nutrition', 'childhealth', 'wellness'].map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-3 py-1 rounded-full text-sm transition font-medium ${
              category === cat
                ? 'bg-blue-500 text-white shadow-md'
                : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            {t(`cat${cat.charAt(0).toUpperCase() + cat.slice(1)}`)}
          </button>
        ))}
      </div>

      {/* Quick Action Buttons (shows only at start) */}
      {messages.length === 1 && (
        <div className="mb-6 grid grid-cols-2 md:grid-cols-4 gap-3 animate-fade-in">
          <button
            onClick={() => handleQuestionClick(t('qDiet'))}
            className="bg-white border border-green-100 p-4 rounded-xl hover:shadow-md transition text-center group"
          >
            <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">🥗</div>
            <div className="text-xs font-bold text-green-700">{t('pregnancyDiet')}</div>
          </button>
          <button
            onClick={() => handleQuestionClick(t('qExercise'))}
            className="bg-white border border-purple-100 p-4 rounded-xl hover:shadow-md transition text-center group"
          >
            <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">🏃</div>
            <div className="text-xs font-bold text-purple-700">{t('safeExercise')}</div>
          </button>
          <button
            onClick={() => handleQuestionClick(t('qMorningSickness'))}
            className="bg-white border border-yellow-100 p-4 rounded-xl hover:shadow-md transition text-center group"
          >
            <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">🤢</div>
            <div className="text-xs font-bold text-yellow-700">{t('morningSickness')}</div>
          </button>
          <button
            onClick={() => handleQuestionClick(t('qFever'))}
            className="bg-white border border-red-100 p-4 rounded-xl hover:shadow-md transition text-center group"
          >
            <div className="text-2xl mb-2 group-hover:scale-110 transition-transform">🚨</div>
            <div className="text-xs font-bold text-red-700">{t('emergencySigns')}</div>
          </button>
        </div>
      )}

      {/* Chat Container */}
      <div className="flex-1 bg-white rounded-2xl shadow-inner border border-gray-100 p-6 overflow-y-auto mb-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] px-4 py-3 rounded-2xl shadow-sm ${
                msg.sender === 'user'
                  ? 'bg-gradient-to-br from-blue-500 to-indigo-600 text-white rounded-br-none'
                  : 'bg-gray-100 text-gray-800 rounded-bl-none'
              }`}
            >
              <p className="text-sm md:text-base leading-relaxed whitespace-pre-wrap">{msg.text}</p>
              <p className={`text-[10px] mt-1 font-medium ${msg.sender === 'user' ? 'text-blue-100' : 'text-gray-400'}`}>
                {msg.timestamp?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 px-4 py-4 rounded-2xl rounded-bl-none">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Suggested Questions */}
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm font-bold text-gray-700">{t('suggestedQuestionsLabel')}</span>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
          {relevantQuestions.slice(0, 5).map((q, i) => (
            <button
              key={i}
              onClick={() => handleQuestionClick(q.text || q)}
              className="whitespace-nowrap px-4 py-2 bg-white border border-blue-200 text-blue-700 rounded-full hover:bg-blue-50 transition text-sm font-medium shadow-sm"
            >
              {q.text || q}
            </button>
          ))}
        </div>
      </div>

      {/* Input Form */}
      <form onSubmit={sendMessage} className="flex gap-2 bg-white p-2 rounded-2xl shadow-lg border border-gray-100">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t('askHealthQuestion')}
          className="flex-1 px-4 py-3 focus:outline-none text-gray-700"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:shadow-lg disabled:opacity-50 transition-all font-bold flex items-center justify-center"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <span>{t('send')}</span>
          )}
        </button>
      </form>

      {/* Footer Note */}
      <p className="text-[10px] text-gray-400 mt-4 text-center px-4 leading-tight">
        {t('chatbotDisclaimer')}
      </p>
    </div>
  );
}
