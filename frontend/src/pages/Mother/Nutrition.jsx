import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Nutrition = () => {
  const navigate = useNavigate();
  const [selectedTrimester, setSelectedTrimester] = useState(1);

  const trimesterGuidance = {
    1: {
      title: '1st Trimester (Week 1-12)',
      focus: 'Folic Acid & Gentle Meals',
      diet: [
        { meal: 'Breakfast', foods: 'Oatmeal with bananas, Whole grain toast' },
        { meal: 'Lunch', foods: 'Lentil soup (Dal), Brown rice, Spinach' },
        { meal: 'Dinner', foods: 'Steamed vegetables, Light chicken or Tofu' },
        { meal: 'Snack', foods: 'Citrus fruits, Almonds' }
      ],
      avoid: ['Papaya', 'Pineapple', 'Excess Caffeine', 'Unpasteurized Milk'],
      tips: 'Take folic acid supplements daily. Eat small, frequent meals to manage morning sickness.'
    },
    2: {
      title: '2nd Trimester (Week 13-26)',
      focus: 'Iron, Protein & Calcium',
      diet: [
        { meal: 'Breakfast', foods: 'Eggs/Paneer bhurji, Orange juice, Walnuts' },
        { meal: 'Lunch', foods: 'Mixed vegetable curry, Chickpeas, Yogurt' },
        { meal: 'Dinner', foods: 'Grilled fish/Legumes, Sweet potato, Broccoli' },
        { meal: 'Snack', foods: 'Greek yogurt with berries, Pumpkin seeds' }
      ],
      avoid: ['Raw seafood', 'Undercooked meat', 'Processed snacks'],
      tips: 'Increase iron intake to support baby’s blood supply. Stay active with walking.'
    },
    3: {
      title: '3rd Trimester (Week 27-40)',
      focus: 'Energy & Bone Health',
      diet: [
        { meal: 'Breakfast', foods: 'Avocado on toast, Milk with dates' },
        { meal: 'Lunch', foods: 'Quinoa/Rice with thick dal, Beetroot salad' },
        { meal: 'Dinner', foods: 'Paneer/Chicken stir-fry, Multi-grain roti' },
        { meal: 'Snack', foods: 'Sprouted moong, Coconut water' }
      ],
      avoid: ['Highly spicy food (to avoid heartburn)', 'Salty foods (to reduce swelling)'],
      tips: 'Focus on calcium for baby’s bone development. Practice breathing exercises.'
    }
  };

  const current = trimesterGuidance[selectedTrimester];

  return (
    <div className="min-h-screen bg-rose-50/20 pb-12 animate-in fade-in duration-500">
      <div className="max-w-4xl mx-auto px-4 pt-12">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => navigate('/mother/home')} className="p-3 bg-white shadow-sm border border-slate-100 rounded-2xl hover:bg-slate-50 transition-all">
            <span className="text-xl">←</span>
          </button>
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">Pregnancy Nutrition Guide</h1>
            <p className="text-slate-500 font-medium">Personalized diet plans for a healthy baby and mother</p>
          </div>
        </div>

        {/* Trimester Tabs */}
        <div className="flex gap-2 p-2 bg-white rounded-[2rem] shadow-xl shadow-rose-100 border border-rose-50 mb-10 overflow-x-auto">
          {[1, 2, 3].map((num) => (
            <button
              key={num}
              onClick={() => setSelectedTrimester(num)}
              className={`flex-1 py-4 px-6 rounded-[1.5rem] font-black text-sm uppercase tracking-widest transition-all whitespace-nowrap ${
                selectedTrimester === num 
                ? 'bg-rose-500 text-white shadow-lg shadow-rose-200 scale-[1.02]' 
                : 'text-slate-400 hover:bg-rose-50 hover:text-rose-400'
              }`}
            >
              Trimester {num}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Trimester Focus & Tips */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-rose-100 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-rose-500"></div>
              <h2 className="text-2xl font-black text-slate-900 mb-2">{current.title}</h2>
              <div className="inline-block px-4 py-1.5 bg-rose-50 text-rose-600 rounded-full text-[10px] font-black uppercase tracking-widest mb-6">
                Current Focus: {current.focus}
              </div>
              <p className="text-slate-600 font-bold text-sm leading-relaxed mb-6">
                {current.tips}
              </p>
              <div className="bg-rose-50 p-4 rounded-2xl">
                <h4 className="text-rose-900 font-black text-xs uppercase mb-2">Supplement Alert</h4>
                <p className="text-rose-800 text-xs font-bold">Don't forget your Iron & Folic Acid tablets today!</p>
              </div>
            </div>

            <div className="bg-slate-900 p-8 rounded-[2.5rem] shadow-xl text-white">
              <h3 className="text-xl font-black mb-4 flex items-center gap-2">
                <span className="text-2xl">🚫</span> Foods to Avoid
              </h3>
              <ul className="space-y-3">
                {current.avoid.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-300 font-bold text-sm">
                    <span className="w-1.5 h-1.5 bg-rose-500 rounded-full"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Meal Suggestions */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-2xl font-black text-slate-800 flex items-center gap-3 ml-4">
              <span className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center text-emerald-600 text-lg">🥗</span>
              Daily Meal Recommendations
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {current.diet.map((item, i) => (
                <div key={i} className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-xl transition-all group">
                  <div className="flex items-center gap-4 mb-3">
                    <div className="w-10 h-10 bg-rose-50 rounded-xl flex items-center justify-center text-rose-500 font-black text-sm group-hover:scale-110 transition-transform">
                      {item.meal.charAt(0)}
                    </div>
                    <h4 className="font-black text-slate-800 uppercase tracking-tighter text-sm">{item.meal}</h4>
                  </div>
                  <p className="text-slate-600 font-bold text-sm leading-relaxed">
                    {item.foods}
                  </p>
                </div>
              ))}
            </div>

            {/* Personalized AI Insight */}
            <div className="bg-gradient-to-br from-indigo-600 to-blue-700 p-8 rounded-[3rem] text-white shadow-2xl shadow-indigo-100 relative overflow-hidden">
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
              <div className="flex items-start gap-6 relative">
                <div className="text-4xl">🧠</div>
                <div>
                  <h4 className="text-xl font-black mb-2 uppercase tracking-tight">AI Personalized Insight</h4>
                  <p className="text-indigo-100 font-bold text-sm leading-relaxed">
                    Based on your last report (Hb: 8.5), we recommend doubling your intake of spinach, dates, and beetroot this week. Your iron levels are currently the highest priority.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Nutrition;
