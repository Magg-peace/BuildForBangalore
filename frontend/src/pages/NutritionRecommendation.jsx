import React, { useState, useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import axios from 'axios';

export default function NutritionRecommendation() {
  const { t } = useLanguage();
  const [healthMetrics, setHealthMetrics] = useState(null);
  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('nutrients');

  useEffect(() => {
    fetchHealthData();
  }, []);

  const fetchHealthData = async () => {
    try {
      const token = localStorage.getItem('token');
      try {
        const res = await axios.get('http://localhost:5000/api/health-metrics', {
          headers: { Authorization: `Bearer ${token}` }
        });
        const metrics = res.data;
        setHealthMetrics(metrics);
        generateRecommendations(metrics);
      } catch (apiErr) {
        // Use mock data if API unavailable
        const mockMetrics = {
          hemoglobin: 10.5,
          trimester: 2,
          weight: 65,
          lastVisit: new Date().toISOString()
        };
        setHealthMetrics(mockMetrics);
        generateRecommendations(mockMetrics);
      }
    } finally {
      setLoading(false);
    }
  };

  const generateRecommendations = (metrics) => {
    const hemoglobin = metrics?.hemoglobin || 10;
    const trimester = metrics?.trimester || 2;

    const nutrientsByHb = {
      iron: hemoglobin < 11 ? 'high' : 'moderate',
      calcium: 'high',
      folicAcid: trimester === 1 ? 'critical' : 'high',
      protein: 'high',
      vitamin_d: 'moderate',
    };

    const foodSuggestions = {
      iron: [
        { food: 'Red Meat', amount: '100g', notes: 'Rich in heme iron' },
        { food: 'Spinach', amount: '150g cooked', notes: 'Non-heme iron' },
        { food: 'Fortified Cereals', amount: '1 bowl', notes: 'Easy absorption' },
        { food: 'Lentils', amount: '1 cup cooked', notes: 'Plant-based iron' },
        { food: 'Pumpkin Seeds', amount: '30g', notes: 'High in iron' }
      ],
      calcium: [
        { food: 'Milk', amount: '250ml', notes: '300mg calcium' },
        { food: 'Yogurt', amount: '200g', notes: 'Rich with probiotics' },
        { food: 'Cheese', amount: '50g', notes: '400mg calcium' },
        { food: 'Leafy Greens', amount: '200g', notes: 'Plant calcium' },
        { food: 'Almonds', amount: '30g', notes: 'Fortified option' }
      ],
      protein: [
        { food: 'Chicken Breast', amount: '100g', notes: '31g protein' },
        { food: 'Eggs', amount: '2 eggs', notes: '12g protein' },
        { food: 'Lentils', amount: '1 cup cooked', notes: '18g protein' },
        { food: 'Paneer', amount: '100g', notes: '20g protein' },
        { food: 'Fish', amount: '100g', notes: '25g protein' }
      ],
      folicAcid: [
        { food: 'Asparagus', amount: '100g', notes: '90mcg folate' },
        { food: 'Broccoli', amount: '150g', notes: '100mcg folate' },
        { food: 'Lentils', amount: '1 cup cooked', notes: '358mcg folate' },
        { food: 'Avocado', amount: '100g', notes: '81mcg folate' },
        { food: 'Fortified Grains', amount: '1 serving', notes: '200+ mcg' }
      ]
    };

    const mealPlans = {
      1: {
        breakfast: 'Oats with berries, yogurt, and almond milk',
        snack1: 'Apple with peanut butter',
        lunch: 'Grilled chicken, spinach salad, brown rice',
        snack2: 'Yogurt with honey and nuts',
        dinner: 'Salmon, roasted broccoli, sweet potato'
      },
      2: {
        breakfast: 'Egg omelette with spinach and whole wheat bread',
        snack1: 'Banana with almonds',
        lunch: 'Lentil soup, whole grain bread, salad',
        snack2: 'Cheese and whole wheat crackers',
        dinner: 'Lean beef, steamed vegetables, rice'
      },
      3: {
        breakfast: 'Milk-based dal with roti',
        snack1: 'Soaked almonds and dates',
        lunch: 'Paneer curry, whole wheat bread, green salad',
        snack2: 'Milk with turmeric',
        dinner: 'Fish curry, leafy greens, brown rice'
      }
    };

    setRecommendations({
      nutrients: nutrientsByHb,
      foods: foodSuggestions,
      meals: mealPlans[trimester % 3 || 1]
    });
  };

  if (loading) {
    return <div className="flex justify-center items-center h-96"><div className="animate-spin text-4xl">⏳</div></div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-green-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-green-600 bg-clip-text text-transparent mb-2">
            🥗 {t('nutritionRecommendation')}
          </h1>
          <p className="text-gray-600">
            {t('basedonHb')}: {healthMetrics?.hemoglobin?.toFixed(1)}g/dL | {t('basedonTrimester')}: {healthMetrics?.trimester || 2}
          </p>
        </div>

        {/* Health Summary */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-8 border-t-4 border-orange-500 slide-up">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <span>💊</span> Your Nutrition Summary
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-4 border-l-4 border-red-500">
              <div className="text-sm text-gray-600 font-semibold">Hemoglobin Level</div>
              <div className="text-2xl font-bold text-red-600">{healthMetrics?.hemoglobin?.toFixed(1)} g/dL</div>
              <div className="text-xs text-gray-500 mt-2">
                {healthMetrics?.hemoglobin < 11 ? '⚠️ Low - Increase iron' : '✓ Normal'}
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border-l-4 border-blue-500">
              <div className="text-sm text-gray-600 font-semibold">Trimester</div>
              <div className="text-2xl font-bold text-blue-600">{healthMetrics?.trimester || 2}</div>
              <div className="text-xs text-gray-500 mt-2">Different needs per stage</div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 border-l-4 border-green-500">
              <div className="text-sm text-gray-600 font-semibold">Daily Calories</div>
              <div className="text-2xl font-bold text-green-600">2,200-2,600</div>
              <div className="text-xs text-gray-500 mt-2">+300 for pregnancy</div>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 border-l-4 border-purple-500">
              <div className="text-sm text-gray-600 font-semibold">Water Intake</div>
              <div className="text-2xl font-bold text-purple-600">8-10 glasses</div>
              <div className="text-xs text-gray-500 mt-2">Daily requirement</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 bg-white p-2 rounded-full w-fit">
          {['nutrients', 'foods', 'meals'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 font-semibold rounded-full transition-all ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-orange-500 to-green-500 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {tab === 'nutrients' && '💊 Nutrients'}
              {tab === 'foods' && '🥘 Food Sources'}
              {tab === 'meals' && '🍽️ Meal Plans'}
            </button>
          ))}
        </div>

        {/* Nutrients Tab */}
        {activeTab === 'nutrients' && recommendations && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 slide-up">
            {[
              { key: 'iron', label: t('iron'), emoji: '🩸', icon: '◆', priority: recommendations.nutrients.iron },
              { key: 'calcium', label: t('calcium'), emoji: '🥛', icon: '◆', priority: recommendations.nutrients.calcium },
              { key: 'folicAcid', label: t('folicAcid'), emoji: '🥬', icon: '◆', priority: recommendations.nutrients.folicAcid },
              { key: 'protein', label: t('protein'), emoji: '🍗', icon: '◆', priority: recommendations.nutrients.protein }
            ].map(nutrient => (
              <div
                key={nutrient.key}
                className={`rounded-2xl p-6 text-white shadow-lg border-t-4 ${
                  nutrient.priority === 'critical'
                    ? 'bg-gradient-to-br from-red-500 to-red-600 border-red-700'
                    : nutrient.priority === 'high'
                    ? 'bg-gradient-to-br from-orange-500 to-orange-600 border-orange-700'
                    : 'bg-gradient-to-br from-green-500 to-green-600 border-green-700'
                }`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-3xl">{nutrient.emoji}</span>
                  <div>
                    <div className="font-bold text-lg">{nutrient.label}</div>
                    <div className="text-sm opacity-90 capitalize">{nutrient.priority} Priority</div>
                  </div>
                </div>

                <div className="space-y-2 text-sm">
                  {nutrient.key === 'iron' && (
                    <>
                      <p>💪 <strong>Why needed:</strong> Prevent anemia, carry oxygen to baby</p>
                      <p>📋 <strong>Daily requirement:</strong> 27 mg</p>
                      <p>✓ <strong>Sources:</strong> Red meat, spinach, lentils, fortified cereals</p>
                    </>
                  )}
                  {nutrient.key === 'calcium' && (
                    <>
                      <p>🦴 <strong>Why needed:</strong> Baby bone development, maternal health</p>
                      <p>📋 <strong>Daily requirement:</strong> 1,000 mg</p>
                      <p>✓ <strong>Sources:</strong> Milk, yogurt, cheese, leafy greens</p>
                    </>
                  )}
                  {nutrient.key === 'folicAcid' && (
                    <>
                      <p>👶 <strong>Why needed:</strong> Neural tube development, prevent defects</p>
                      <p>📋 <strong>Daily requirement:</strong> 600-800 mcg</p>
                      <p>✓ <strong>Sources:</strong> Leafy greens, legumes, fortified grains</p>
                    </>
                  )}
                  {nutrient.key === 'protein' && (
                    <>
                      <p>🧬 <strong>Why needed:</strong> Fetal growth and development</p>
                      <p>📋 <strong>Daily requirement:</strong> 70-100g</p>
                      <p>✓ <strong>Sources:</strong> Meat, eggs, dairy, legumes, nuts</p>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Foods Tab */}
        {activeTab === 'foods' && recommendations && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8 slide-up">
            {Object.entries(recommendations.foods).map(([category, foods]) => (
              <div key={category} className="bg-white rounded-2xl shadow-lg overflow-hidden border-t-4 border-orange-500">
                <div className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white p-4 font-bold">
                  {category === 'iron' && '🩸 Iron-Rich Foods'}
                  {category === 'calcium' && '🥛 Calcium Sources'}
                  {category === 'protein' && '🍗 Protein Foods'}
                  {category === 'folicAcid' && '🥬 Folate-Rich Foods'}
                </div>
                <div className="p-4 space-y-3">
                  {foods.map((item, idx) => (
                    <div key={idx} className="border-l-4 border-orange-300 pl-3">
                      <div className="font-semibold text-gray-900">{item.food}</div>
                      <div className="text-sm text-gray-500">{item.amount}</div>
                      <div className="text-xs text-orange-600 mt-1">{item.notes}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Meals Tab */}
        {activeTab === 'meals' && recommendations && (
          <div className="bg-white rounded-3xl shadow-xl p-8 mb-8 slide-up">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <span>🍽️</span> Sample Meal Plan
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(recommendations.meals).map(([meal, description]) => (
                <div
                  key={meal}
                  className="p-4 rounded-xl bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-orange-200 hover:shadow-lg transition"
                >
                  <div className="font-bold text-orange-900 mb-2 capitalize text-lg">
                    {meal === 'snack1' ? '🥪 Morning Snack' : meal === 'snack2' ? '🍌 Afternoon Snack' : meal.charAt(0).toUpperCase() + meal.slice(1)}
                  </div>
                  <div className="text-gray-700">{description}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tips Section */}
        <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-3xl shadow-xl p-8 slide-up" style={{ animationDelay: '0.2s' }}>
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <span>💡</span> Nutrition Tips
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { emoji: '⏰', tip: 'Eat frequent small meals (every 2-3 hours) to manage digestion' },
              { emoji: '💧', tip: 'Drink 8-10 glasses of water daily - dehydration can cause contractions' },
              { emoji: '🥗', tip: 'Take iron with vitamin C (orange juice) for better absorption' },
              { emoji: '⚠️', tip: 'Avoid: Raw eggs, unpasteurized dairy, high-mercury fish, deli meats' },
              { emoji: '🔄', tip: 'Separate iron and calcium supplements by 2+ hours for better absorption' },
              { emoji: '✅', tip: 'Continue prenatal vitamins - they complement your diet' }
            ].map((item, idx) => (
              <div key={idx} className="p-4 bg-white rounded-xl border-l-4 border-green-500">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{item.emoji}</span>
                  <span className="text-gray-700">{item.tip}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
