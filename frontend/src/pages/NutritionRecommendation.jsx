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
        const res = await axios.get(`${import.meta.env.VITE_API_BASE_URL}/api/health-metrics`, {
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
        { food: t('redMeat'), amount: '100g', notes: t('notesHemeIron') },
        { food: t('spinach'), amount: '150g cooked', notes: t('notesNonHemeIron') },
        { food: t('fortifiedCereals'), amount: '1 bowl', notes: t('notesEasyAbsorption') },
        { food: t('lentils'), amount: '1 cup cooked', notes: t('notesPlantBasedIron') },
        { food: t('pumpkinSeeds'), amount: '30g', notes: t('notesHighIron') }
      ],
      calcium: [
        { food: t('milk'), amount: '250ml', notes: t('notes300mgCalcium') },
        { food: t('yogurt'), amount: '200g', notes: t('notesProbiotics') },
        { food: t('cheese'), amount: '50g', notes: t('notes400mgCalcium') },
        { food: t('leafyGreens'), amount: '200g', notes: t('notesPlantCalcium') },
        { food: t('almonds'), amount: '30g', notes: t('notesFortifiedOption') }
      ],
      protein: [
        { food: t('chickenBreast'), amount: '100g', notes: t('notes31gProtein') },
        { food: t('eggs'), amount: '2 eggs', notes: t('notes12gProtein') },
        { food: t('lentils'), amount: '1 cup cooked', notes: t('notes18gProtein') },
        { food: t('paneer'), amount: '100g', notes: t('notes20gProtein') },
        { food: t('fish'), amount: '100g', notes: t('notes25gProtein') }
      ],
      folicAcid: [
        { food: t('asparagus'), amount: '100g', notes: t('notes90mcgFolate') },
        { food: t('broccoli'), amount: '150g', notes: t('notes100mcgFolate') },
        { food: t('lentils'), amount: '1 cup cooked', notes: t('notes358mcgFolate') },
        { food: t('avocado'), amount: '100g', notes: t('notes81mcgFolate') },
        { food: t('fortifiedGrains'), amount: '1 serving', notes: t('notes200mcgFolate') }
      ]
    };

    const mealPlans = {
      1: {
        breakfast: t('mealOats'),
        snack1: t('mealApple'),
        lunch: t('mealChicken'),
        snack2: t('mealYogurt'),
        dinner: t('mealSalmon')
      },
      2: {
        breakfast: t('mealOmelette'),
        snack1: t('mealBanana'),
        lunch: t('mealLentilSoup'),
        snack2: t('mealCheese'),
        dinner: t('mealBeef')
      },
      3: {
        breakfast: t('mealDal'),
        snack1: t('mealAlmondsDates'),
        lunch: t('mealPaneerCurry'),
        snack2: t('mealTurmericMilk'),
        dinner: t('mealFishCurry')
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
            {t('basedOnHb')}: {healthMetrics?.hemoglobin?.toFixed(1)}g/dL | {t('basedOnTrimester')}: {healthMetrics?.trimester || 2}
          </p>
        </div>

        {/* Health Summary */}
        <div className="bg-white rounded-3xl shadow-xl p-8 mb-8 border-t-4 border-orange-500 animate-fade-in">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-gray-800">
            <span>📊</span> {t('nutritionSummary')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-xl p-4 border-l-4 border-red-500 shadow-sm">
              <div className="text-sm text-gray-600 font-semibold">{t('hemoglobinLevel')}</div>
              <div className="text-2xl font-bold text-red-600">{healthMetrics?.hemoglobin?.toFixed(1)} g/dL</div>
              <div className="text-xs text-gray-500 mt-2">
                {healthMetrics?.hemoglobin < 11 ? `⚠️ ${t('lowHbWarning')}` : `✓ ${t('normalHb')}`}
              </div>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border-l-4 border-blue-500 shadow-sm">
              <div className="text-sm text-gray-600 font-semibold">{t('trimesterLabel')}</div>
              <div className="text-2xl font-bold text-blue-600">{healthMetrics?.trimester || 2}</div>
              <div className="text-xs text-gray-500 mt-2">{t('differentNeeds')}</div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 border-l-4 border-green-500 shadow-sm">
              <div className="text-sm text-gray-600 font-semibold">{t('dailyCalories')}</div>
              <div className="text-2xl font-bold text-green-600">2,200-2,600</div>
              <div className="text-xs text-gray-500 mt-2">{t('extraCalories')}</div>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 border-l-4 border-purple-500 shadow-sm">
              <div className="text-sm text-gray-600 font-semibold">{t('waterIntake')}</div>
              <div className="text-2xl font-bold text-purple-600">8-10 glasses</div>
              <div className="text-xs text-gray-500 mt-2">{t('dailyReq')}</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 bg-white/50 backdrop-blur-sm p-1.5 rounded-full w-fit shadow-md mx-auto md:mx-0">
          {['nutrients', 'foods', 'meals'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-8 py-2.5 font-bold rounded-full transition-all duration-300 ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-orange-500 to-green-500 text-white shadow-lg scale-105'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              {tab === 'nutrients' && `💊 ${t('nutrientsTab')}`}
              {tab === 'foods' && `🥘 ${t('foodSourcesTab')}`}
              {tab === 'meals' && `🍽️ ${t('mealPlansTab')}`}
            </button>
          ))}
        </div>

        {/* Nutrients Tab */}
        {activeTab === 'nutrients' && recommendations && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8 animate-slide-up">
            {[
              { 
                key: 'iron', 
                label: t('iron'), 
                emoji: '🩸', 
                priority: recommendations.nutrients.iron,
                why: t('whyIron'),
                req: t('reqIron'),
                sources: `${t('redMeat')}, ${t('spinach')}, ${t('lentils')}, ${t('fortifiedCereals')}`
              },
              { 
                key: 'calcium', 
                label: t('calcium'), 
                emoji: '🥛', 
                priority: recommendations.nutrients.calcium,
                why: t('whyCalcium'),
                req: t('reqCalcium'),
                sources: `${t('milk')}, ${t('yogurt')}, ${t('cheese')}, ${t('leafyGreens')}`
              },
              { 
                key: 'folicAcid', 
                label: t('folicAcid'), 
                emoji: '🥬', 
                priority: recommendations.nutrients.folicAcid,
                why: t('whyFolicAcid'),
                req: t('reqFolicAcid'),
                sources: `${t('leafyGreens')}, ${t('lentils')}, ${t('fortifiedGrains')}`
              },
              { 
                key: 'protein', 
                label: t('protein'), 
                emoji: '🍗', 
                priority: recommendations.nutrients.protein,
                why: t('whyProtein'),
                req: t('reqProtein'),
                sources: `${t('chickenBreast')}, ${t('eggs')}, ${t('paneer')}, ${t('fish')}, ${t('lentils')}`
              }
            ].map(nutrient => (
              <div
                key={nutrient.key}
                className={`rounded-2xl p-6 text-white shadow-xl border-t-4 transform transition hover:scale-[1.02] ${
                  nutrient.priority === 'critical'
                    ? 'bg-gradient-to-br from-red-500 to-red-600 border-red-700'
                    : nutrient.priority === 'high'
                    ? 'bg-gradient-to-br from-orange-500 to-orange-600 border-orange-700'
                    : 'bg-gradient-to-br from-green-500 to-green-600 border-green-700'
                }`}
              >
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-4xl bg-white/20 p-3 rounded-xl backdrop-blur-sm">{nutrient.emoji}</span>
                  <div>
                    <div className="font-bold text-xl">{nutrient.label}</div>
                    <div className="text-xs font-bold uppercase tracking-wider opacity-80">
                      {t(`${nutrient.priority}Priority`)}
                    </div>
                  </div>
                </div>

                <div className="space-y-3 text-sm">
                  <div className="bg-black/10 p-3 rounded-lg">
                    <p>🎯 <strong>{t('whyNeeded')}</strong> {nutrient.why}</p>
                  </div>
                  <p>📋 <strong>{t('dailyReq')}</strong> {nutrient.req}</p>
                  <p>✓ <strong>{t('sources')}</strong> {nutrient.sources}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Foods Tab */}
        {activeTab === 'foods' && recommendations && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 animate-slide-up">
            {Object.entries(recommendations.foods).map(([category, foods]) => (
              <div key={category} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition-all duration-300">
                <div className={`p-4 font-bold text-white ${
                  category === 'iron' ? 'bg-red-500' : 
                  category === 'calcium' ? 'bg-blue-500' : 
                  category === 'protein' ? 'bg-orange-500' : 'bg-green-500'
                }`}>
                  {category === 'iron' && `🩸 ${t('ironRichFoods')}`}
                  {category === 'calcium' && `🥛 ${t('calciumSources')}`}
                  {category === 'protein' && `🍗 ${t('proteinFoods')}`}
                  {category === 'folicAcid' && `🥬 ${t('folateRichFoods')}`}
                </div>
                <div className="p-4 space-y-4">
                  {foods.map((item, idx) => (
                    <div key={idx} className="group cursor-default">
                      <div className="font-bold text-gray-800 group-hover:text-blue-600 transition-colors">{item.food}</div>
                      <div className="text-xs font-bold text-gray-400 mb-1">{item.amount}</div>
                      <div className="text-[10px] bg-gray-50 text-gray-500 py-1 px-2 rounded-md inline-block">{item.notes}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Meals Tab */}
        {activeTab === 'meals' && recommendations && (
          <div className="bg-white rounded-3xl shadow-xl p-8 mb-8 animate-slide-up border border-gray-100">
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 text-gray-800">
              <span className="bg-orange-100 p-2 rounded-lg">🍽️</span> {t('sampleMealPlan')}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(recommendations.meals).map(([meal, description]) => (
                <div
                  key={meal}
                  className="p-6 rounded-2xl bg-gradient-to-br from-white to-orange-50 border border-orange-100 shadow-sm hover:shadow-md transition group"
                >
                  <div className="font-bold text-orange-600 mb-3 capitalize text-lg flex items-center gap-2">
                    <span className="w-2 h-2 bg-orange-500 rounded-full group-hover:scale-150 transition-transform"></span>
                    {meal === 'snack1' ? t('morningSnack') : 
                     meal === 'snack2' ? t('afternoonSnack') : 
                     t(meal.toLowerCase())}
                  </div>
                  <div className="text-gray-700 leading-relaxed font-medium">{description}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tips Section */}
        <div className="bg-white rounded-3xl shadow-xl p-8 animate-slide-up border border-gray-100" style={{ animationDelay: '0.2s' }}>
          <h3 className="text-2xl font-bold mb-8 flex items-center gap-3 text-gray-800">
            <span className="bg-green-100 p-2 rounded-lg">💡</span> {t('nutritionTips')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { emoji: '⏰', tip: t('tipFrequency'), color: 'border-blue-500' },
              { emoji: '💧', tip: t('tipWater'), color: 'border-purple-500' },
              { emoji: '🥗', tip: t('tipIronC'), color: 'border-orange-500' },
              { emoji: '⚠️', tip: t('tipAvoid'), color: 'border-red-500' },
              { emoji: '🔄', tip: t('tipSeparate'), color: 'border-cyan-500' },
              { emoji: '✅', tip: t('tipPrenatal'), color: 'border-green-500' }
            ].map((item, idx) => (
              <div key={idx} className={`p-5 bg-white rounded-2xl border-l-4 ${item.color} shadow-sm hover:shadow-md transition-shadow flex items-start gap-4`}>
                <span className="text-3xl filter drop-shadow-sm">{item.emoji}</span>
                <span className="text-gray-700 font-semibold leading-relaxed">{item.tip}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
