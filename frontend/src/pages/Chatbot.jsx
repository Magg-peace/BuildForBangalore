import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';

export default function Chatbot() {
  const [messages, setMessages] = useState([
    { id: 1, text: 'Hi! 👋 I\'m MediNest AI Assistant. I can help answer questions about pregnancy, child health, nutrition, and general wellness. What would you like to know?', sender: 'bot', timestamp: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState('all');
  const chatEndRef = useRef(null);

  // Knowledge base for offline responses
  const knowledgeBase = {
    pregnancy: {
      'weight gain': 'Healthy weight gain during pregnancy varies: typically 11-40 lbs total (depending on pre-pregnancy BMI). First trimester: 1-5 lbs, Second & third: about 1 lb per week. Consult your doctor for personalized guidance.',
      'morning sickness': 'Morning sickness is common in 1st trimester. Try: small frequent meals, ginger tea, vitamin B6 (25mg x3 daily), staying hydrated. Contact doctor if you can\'t keep food down.',
      'exercise': 'Moderate exercise (30 min daily) is safe during pregnancy if cleared by doctor. Good options: walking, swimming, prenatal yoga, stationary cycling. Avoid contact sports and high-impact activities.',
      'sleep': 'Sleep problems are common. Tips: left-side sleeping improves blood flow, use pregnancy pillows, avoid caffeine after 2pm, keep room cool. Aim for 8-10 hours nightly.',
      'travel': 'Safe to fly until 36 weeks (some airlines restrict after 28-32 weeks). Take walks every 2-3 hours, wear compression socks, stay hydrated. Carry copies of medical records.',
      'pelvic pain': 'Ligament stretching is normal. Relief: pelvic support belt, warm bath, prenatal massage. See doctor if sharp, constant, or one-sided pain.',
      'swelling': 'Edema common in 3rd trimester. Manage: elevate legs, reduce salt, wear supportive shoes, stay hydrated. Excessive swelling needs medical evaluation.',
      'heartburn': 'Common due to hormones and enlarged uterus. Relief: small meals, milk, ginger, avoid trigger foods, sleep elevated. Ask doctor about safe antacids.'
    },
    nutrition: {
      'folic acid': 'Need 400-800 mcg daily, essential for neural tube development. Get it from leafy greens, fortified grains, prenatal vitamins. Critical in 1st trimester.',
      'iron': 'Need 27 mg daily to prevent anemia. Sources: red meat, fortified cereals, legumes. Take with vitamin C for better absorption. May cause constipation.',
      'calcium': 'Need 1000 mg daily for fetal bone development and maternal health. Sources: milk, yogurt, cheese, leafy greens, fortified products. Separate from iron by 2 hours.',
      'protein': 'Need 70-100g daily for fetal development. Sources: meat, eggs, dairy, legumes, nuts. Distribute protein throughout the day.',
      'vitamins': 'Prenatal vitamins contain essential nutrients. Important: vitamins A, C, D, E, B vitamins, DHA, choline. Take daily without skipping.',
      'food safety': 'Avoid: raw/undercooked meat, unpasteurized dairy, raw eggs, unwashed produce, high-mercury fish. Listeria risk: cured meats, deli meat, soft cheeses.',
      'caffeine': 'Limit to 200 mg daily (one 12-oz cup of coffee or less). Too much linked to miscarriage. Sources: coffee, tea, chocolate, some sodas.',
      'hydration': 'Drink 8-10 glasses (64-80 oz) of water daily. More in hot weather or when exercising. Proper hydration aids digestion and prevents UTIs.'
    },
    childhealth: {
      'fever': 'Fever in children: use acetaminophen (by age/weight) or ibuprofen. Dress lightly, encourage fluid intake. Seek medical care if under 3 months old, fever >104°F, or lasts 3+ days.',
      'cough': 'Viral coughs usually resolve in 1-2 weeks. Honey (age 1+), humidifier, fluids help. Avoid cough syrups under age 4. Doctor visit if difficulty breathing.',
      'rashes': 'Many rashes are viral and harmless. Monitor for fever, spreading, or discomfort. Contact doctor if: painful, blistering, covers large area, or accompanied by fever.',
      'teething': 'Symptoms start 3-4 months before first tooth appears. Relief: cold (not frozen) teething ring, rubbing gums, pain meds (acetaminophen). Fever >101°F needs medical eval.',
      'sleep': 'Newborns: 16-17 hours daily. Infants: 12-15 hours. Creating routine, dark quiet room, white noise helps. SIDS prevention: back-sleeping, firm surface, room-sharing.',
      'feeding': 'Breast or formula fine - what matters is baby gains weight. Signs of good feeding: 6-8 wet diapers daily, sufficient weight gain. Consult lactation if breastfeeding issues.',
      'diaper': 'Diaper rash common. Prevention: frequent changes, barrier creams, air time. Treatment: zinc oxide cream. Severe/spreading rash: see doctor for fungal treatment if needed.',
      'vaccines': 'Follow recommended schedule: Hep B at birth, then 2-month, 4-month, 6-month, 15-month checkups. Vaccines prevent serious diseases. Mild side effects normal.'
    },
    wellness: {
      'stress': 'Pregnancy stress normal but needs management. Try: meditation, prenatal yoga, journaling, support groups, therapy. Chronic stress linked to complications - seek help.',
      'depression': 'Postpartum depression affects 1 in 7 mothers. Symptoms: persistent sadness, fatigue, difficulty bonding. Treatable with therapy and medication. Talk to doctor immediately.',
      'anxiety': 'Anxiety common during/after pregnancy. Techniques: deep breathing (4-7-8 method), progressive muscle relaxation, mindfulness. Professional help available.',
      'posture': 'Good posture prevents back pain. Wear supportive shoes, maintain neutral spine, avoid heavy lifting. Consider prenatal massage, physical therapy.',
      'skin': 'Pregnancy can cause stretch marks, dark spots, acne. Hydrate skin, use sunscreen (SPF 30+), moisturize regularly. Most fade after delivery.',
      'mental health': 'Mental health is crucial. Don\'t hesitate to seek therapy, join support groups, or talk to healthcare providers. Numerous resources available.',
      'work': 'Can work until delivery if healthy pregnancy. Accommodations: frequent bathroom breaks, flexible hours, work from home. Know your maternity leave rights.',
      'partner support': 'Partner involvement helps. Include them in appointments, classes, discussions. Discuss expectations, division of responsibilities, postpartum support.'
    }
  };

  // Question suggestions by category
  const questionsByCategory = {
    all: [
      { text: 'What should I eat during pregnancy?', category: 'nutrition' },
      { text: 'How can I manage morning sickness?', category: 'pregnancy' },
      { text: 'Is exercise safe during pregnancy?', category: 'pregnancy' },
      { text: 'What are important vitamins and minerals?', category: 'nutrition' },
      { text: 'How do I manage pregnancy stress and anxiety?', category: 'wellness' },
      { text: 'What should I do if my baby has a fever?', category: 'childhealth' }
    ],
    pregnancy: [
      { text: 'What is normal weight gain during pregnancy?' },
      { text: 'How to manage morning sickness?' },
      { text: 'Is exercise safe during pregnancy?' },
      { text: 'How much sleep do I need?' },
      { text: 'What is pelvic pain and how to manage it?' }
    ],
    nutrition: [
      { text: 'How much folic acid do I need?' },
      { text: 'What are good sources of protein?' },
      { text: 'How much calcium is needed?' },
      { text: 'Is caffeine safe during pregnancy?' },
      { text: 'What food safety precautions matter?' }
    ],
    childhealth: [
      { text: 'How to handle baby fever?' },
      { text: 'When is a cough serious in children?' },
      { text: 'What causes diaper rash?' },
      { text: 'When do babies start teething?' },
      { text: 'How does the vaccination schedule work?' }
    ],
    wellness: [
      { text: 'How to manage stress and anxiety?' },
      { text: 'What is postpartum depression?' },
      { text: 'How important is mental health?' },
      { text: 'How to maintain good posture while pregnant?' },
      { text: 'How can my partner support me?' }
    ]
  };

  // Scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  // Find answer in knowledge base with better matching
  const findAnswer = (query) => {
    const lowerQuery = query.toLowerCase().trim();
    
    // First try exact keyword matching
    for (const [cat, topics] of Object.entries(knowledgeBase)) {
      for (const [key, answer] of Object.entries(topics)) {
        if (lowerQuery.includes(key.toLowerCase()) || key.toLowerCase().includes(lowerQuery.split(' ')[0])) {
          return answer;
        }
      }
    }
    
    // If no exact match, try partial word matching
    const words = lowerQuery.split(' ');
    for (const [cat, topics] of Object.entries(knowledgeBase)) {
      for (const [key, answer] of Object.entries(topics)) {
        const keyWords = key.toLowerCase().split(' ');
        const matchCount = words.filter(w => keyWords.some(kw => kw.includes(w) || w.includes(kw))).length;
        if (matchCount > 0) {
          return answer;
        }
      }
    }
    
    return null;
  };

  // Handle sending message with Gemini AI integration
  const sendMessage = async (e) => {
    e.preventDefault();
    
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
      // First try local knowledge base
      const localAnswer = findAnswer(userQuery);
      
      if (localAnswer) {
        setTimeout(() => {
          const botMessage = {
            id: messagesCopy.length + 1,
            text: localAnswer,
            sender: 'bot',
            timestamp: new Date()
          };
          setMessages(prev => [...prev, botMessage]);
          setLoading(false);
        }, 500); // Small delay for natural feel
      } else {
        // Use Google Gemini API for real-time response
        try {
          const geminiApiKey = import.meta.env.VITE_GEMINI_API_KEY;
          
          if (!geminiApiKey) {
            throw new Error('Gemini API key not configured');
          }

          const response = await axios.post(
            'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent',
            {
              contents: [{
                parts: [{
                  text: `You are a friendly healthcare assistant for MediNest. Provide helpful, accurate information about pregnancy, child health, nutrition, and wellness. Keep responses concise and practical. Always encourage consulting healthcare professionals for serious concerns.\n\nUser question: ${userQuery}`
                }]
              }]
            },
            {
              params: { key: geminiApiKey },
              timeout: 10000
            }
          );

          let responseText = 'I could not generate a response. Please try again.';
          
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
        } catch (geminiError) {
          console.error('Gemini API error:', geminiError);
          
          // Fallback to helpful message if Gemini unavailable
          const errorMessage = {
            id: messagesCopy.length + 1,
            text: 'I\'m using my knowledge base to answer. Try asking about: pregnancy, nutrition, child health, wellness, or labor. For specific conditions, please consult a healthcare professional.',
            sender: 'bot',
            timestamp: new Date()
          };
          setMessages(prev => [...prev, errorMessage]);
        }
        setLoading(false);
      }
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage = {
        id: messagesCopy.length + 1,
        text: 'I\'m having trouble responding right now. Please try rephrasing your question or ask about a specific health topic. For emergencies, call your healthcare provider.',
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
      setLoading(false);
    }
  };

  // Handle question click
  const handleQuestionClick = (q) => {
    setInput(q);
  };

  const relevantQuestions = questionsByCategory[category] || questionsByCategory.all;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 h-screen flex flex-col">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">🤖 Health Assistant</h1>
        <p className="text-gray-600">Ask questions about pregnancy, nutrition, child health, and wellness</p>
      </div>

      {/* Category Filter (if not just starting) */}
      {messages.length > 1 && (
        <div className="mb-4 flex gap-2 flex-wrap">
          {['all', 'pregnancy', 'nutrition', 'childhealth', 'wellness'].map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1 rounded-full text-sm transition ${
                category === cat
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
              }`}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </button>
          ))}
        </div>
      )}

      {/* Quick Action Buttons (shows only at start) */}
      {messages.length === 1 && (
        <div className="mb-6 grid grid-cols-2 md:grid-cols-4 gap-3">
          <button
            onClick={() => handleQuestionClick('What should I eat during pregnancy?')}
            className="bg-gradient-to-br from-green-400 to-green-600 text-white font-semibold py-3 px-3 rounded-lg hover:shadow-lg transition transform hover:scale-105 text-center"
          >
            🥗 Pregnancy Diet
          </button>
          <button
            onClick={() => handleQuestionClick('Is this medicine safe during pregnancy?')}
            className="bg-gradient-to-br from-blue-400 to-blue-600 text-white font-semibold py-3 px-3 rounded-lg hover:shadow-lg transition transform hover:scale-105 text-center"
          >
            💊 Safe Medicines
          </button>
          <button
            onClick={() => handleQuestionClick('What are the emergency signs during pregnancy?')}
            className="bg-gradient-to-br from-red-400 to-red-600 text-white font-semibold py-3 px-3 rounded-lg hover:shadow-lg transition transform hover:scale-105 text-center"
          >
            🚨 Emergency Signs
          </button>
          <button
            onClick={() => handleQuestionClick('How much exercise is safe during pregnancy?')}
            className="bg-gradient-to-br from-purple-400 to-purple-600 text-white font-semibold py-3 px-3 rounded-lg hover:shadow-lg transition transform hover:scale-105 text-center"
          >
            🏃 Safe Exercise
          </button>
          <button
            onClick={() => handleQuestionClick('How do I manage morning sickness?')}
            className="bg-gradient-to-br from-yellow-400 to-yellow-600 text-white font-semibold py-3 px-3 rounded-lg hover:shadow-lg transition transform hover:scale-105 text-center"
          >
            🤢 Morning Sickness
          </button>
          <button
            onClick={() => handleQuestionClick('What is postpartum depression?')}
            className="bg-gradient-to-br from-pink-400 to-pink-600 text-white font-semibold py-3 px-3 rounded-lg hover:shadow-lg transition transform hover:scale-105 text-center"
          >
            💕 Mental Health
          </button>
          <button
            onClick={() => handleQuestionClick('How do I care for my newborn baby?')}
            className="bg-gradient-to-br from-cyan-400 to-cyan-600 text-white font-semibold py-3 px-3 rounded-lg hover:shadow-lg transition transform hover:scale-105 text-center"
          >
            👶 Baby Care
          </button>
          <button
            onClick={() => handleQuestionClick('What immunizations does my baby need?')}
            className="bg-gradient-to-br from-indigo-400 to-indigo-600 text-white font-semibold py-3 px-3 rounded-lg hover:shadow-lg transition transform hover:scale-105 text-center"
          >
            💉 Vaccines
          </button>
        </div>
      )}

      {/* Chat Container */}
      <div className="flex-1 bg-white rounded-lg shadow-md p-6 overflow-y-auto mb-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-md px-4 py-3 rounded-lg ${
                msg.sender === 'user'
                  ? 'bg-blue-500 text-white rounded-br-none'
                  : 'bg-gray-100 text-gray-800 rounded-bl-none'
              }`}
            >
              <p className="text-sm md:text-base">{msg.text}</p>
              <p className={`text-xs mt-1 ${msg.sender === 'user' ? 'text-blue-100' : 'text-gray-500'}`}>
                {msg.timestamp?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 text-gray-800 px-4 py-3 rounded-lg rounded-bl-none">
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Suggested Questions */}
      {relevantQuestions.length > 0 && (
        <div className="mb-4">
          <p className="text-sm text-gray-600 mb-3 font-semibold">💡 Suggested questions:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {relevantQuestions.slice(0, 4).map((q, i) => (
              <button
                key={i}
                onClick={() => handleQuestionClick(q.text || q)}
                className="text-left px-3 py-2 bg-blue-50 border border-blue-200 text-blue-700 rounded-lg hover:bg-blue-100 transition text-sm font-medium"
              >
                {q.text || q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Form */}
      <form onSubmit={sendMessage} className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a health question..."
          className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 transition font-semibold"
        >
          {loading ? '...' : 'Send'}
        </button>
      </form>

      {/* Footer Note */}
      <p className="text-xs text-gray-500 mt-3 text-center">
        💬 Disclaimer: This chatbot provides general information. Always consult healthcare professionals for medical advice.
      </p>
    </div>
  );
}
