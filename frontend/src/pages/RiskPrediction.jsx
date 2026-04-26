import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import axios from 'axios';

export default function RiskPrediction() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    age: 25,
    hemoglobin: 11.0,
    systolic: 120,
    diastolic: 80,
    bmi: 22,
    trimester: 2,
    previousConditions: []
  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'previousConditions' ? e.target.checked : parseFloat(value) || value
    }));
  };

  const analyzePrediction = async () => {
    setLoading(true);
    setError('');
    try {
      try {
        const response = await axios.post('http://localhost:8000/predict-risk', {
          age: formData.age,
          hemoglobin: formData.hemoglobin,
          blood_pressure_systolic: formData.systolic,
          blood_pressure_diastolic: formData.diastolic,
          bmi: formData.bmi,
          trimester: formData.trimester,
          previous_conditions: formData.previousConditions
        });

        setPrediction(response.data);
      } catch (apiErr) {
        // Silently fall back to local prediction if AI service is unavailable
        generateLocalPrediction();
      }
    } finally {
      setLoading(false);
    }
  };

  const generateLocalPrediction = () => {
    const riskFactors = [];
    let riskScore = 0;

    // Calculate risk based on metrics
    if (formData.hemoglobin < 10.5) {
      riskFactors.push({
        factor: t('lowHemoglobin'),
        value: `${formData.hemoglobin} g/dL`,
        normal: '10.5-13.5 g/dL',
        severity: 'high',
        explanation: t('lowHemoglobinExplain')
      });
      riskScore += 30;
    }

    if (formData.systolic > 140 || formData.diastolic > 90) {
      riskFactors.push({
        factor: t('highBloodPressure'),
        value: `${formData.systolic}/${formData.diastolic} mmHg`,
        normal: '&lt;140/90 mmHg',
        severity: 'high',
        explanation: t('highBloodPressureExplain')
      });
      riskScore += 25;
    } else if (formData.systolic > 130 || formData.diastolic > 85) {
      riskFactors.push({
        factor: t('elevatedBloodPressure'),
        value: `${formData.systolic}/${formData.diastolic} mmHg`,
        normal: '&lt;120/80 mmHg',
        severity: 'moderate',
        explanation: t('elevatedBloodPressureExplain')
      });
      riskScore += 15;
    }

    if (formData.bmi < 18.5 || formData.bmi > 30) {
      const isBmiLow = formData.bmi < 18.5;
      riskFactors.push({
        factor: `${isBmiLow ? t('lowBMI') : t('highBMI')}`,
        value: `${formData.bmi} kg/m²`,
        normal: '18.5-24.9 kg/m²',
        severity: 'moderate',
        explanation: isBmiLow ? t('lowBMIExplain') : t('highBMIExplain')
      });
      riskScore += 15;
    }

    if (formData.age < 18 || formData.age > 35) {
      riskFactors.push({
        factor: t('maternalAge'),
        value: `${formData.age} years`,
        normal: '18-35 years',
        severity: formData.age < 18 ? 'high' : 'moderate',
        explanation: formData.age < 18 ? t('teenPregnancy') : t('advancedMaternalAge')
      });
      riskScore += formData.age < 18 ? 20 : 12;
    }

    if (formData.hemoglobin >= 10.5 && formData.systolic <= 130 && formData.diastolic <= 85 && formData.bmi >= 18.5 && formData.bmi <= 24.9 && formData.age >= 18 && formData.age <= 35) {
      riskFactors.push({
        factor: t('optimalHealth'),
        value: 'Optimal',
        normal: 'Excellent metrics',
        severity: 'low',
        explanation: t('allHealthyMetrics')
      });
    }

    const riskLevel = riskScore > 40 ? 'HIGH' : riskScore > 20 ? 'MODERATE' : 'LOW';

    setPrediction({
      risk_level: riskLevel,
      risk_score: riskScore,
      risk_factors: riskFactors,
      recommendations: generateRecommendations(riskLevel, riskFactors)
    });
  };

  const generateRecommendations = (riskLevel, factors) => {
    const recommendations = [];

    if (riskLevel === 'HIGH') {
      recommendations.push(`🔴 ${t('scheduleImmediate')}`);
      recommendations.push(`📋 ${t('frequentCheckups')}`);
      recommendations.push(`📊 ${t('monitorDaily')}`);
    }

    const hasLowHemo = factors.some(f => f.factor === t('lowHemoglobin') || f.factor.includes('Low Hemoglobin'));
    if (hasLowHemo) {
      recommendations.push(`💊 ${t('takeIronSupplements')}`);
      recommendations.push(`🥩 ${t('ironRichFoods')}`);
      recommendations.push(`🍊 ${t('combinedWithVitaminC')}`);
    }

    const hasBloodPressure = factors.some(f => f.factor.includes(t('bloodPressure')) || f.factor.includes('Blood Pressure'));
    if (hasBloodPressure) {
      recommendations.push(`🧂 ${t('reduceSalt')}`);
      recommendations.push(`💧 ${t('stayHydrated')}`);
      recommendations.push(`🧘 ${t('relaxationTechniques')}`);
      recommendations.push(`😴 ${t('sleepWell')}`);
    }

    const hasBMI = factors.some(f => f.factor.includes('BMI'));
    if (hasBMI) {
      recommendations.push(`🚶 ${t('moderateExercise')}`);
      recommendations.push(`🥗 ${t('balancedDiet')}`);
      recommendations.push(`⚖️ ${t('nutritionistAdvice')}`);
    }

    if (riskLevel === 'LOW') {
      recommendations.push(`✅ ${t('continuePrenatalCare')}`);
      recommendations.push(`🎯 ${t('maintainHealthyHabits')}`);
      recommendations.push(`📚 ${t('educateYourself')}`);
    }

    return recommendations;
  };

  const getRiskColor = (level) => {
    switch(level) {
      case 'HIGH': return { bg: 'from-red-500 to-red-600', text: 'text-red-600', bg2: 'bg-red-50' };
      case 'MODERATE': return { bg: 'from-yellow-500 to-yellow-600', text: 'text-yellow-600', bg2: 'bg-yellow-50' };
      case 'LOW': return { bg: 'from-green-500 to-green-600', text: 'text-green-600', bg2: 'bg-green-50' };
      default: return { bg: 'from-gray-500 to-gray-600', text: 'text-gray-600', bg2: 'bg-gray-50' };
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
            🧠 {t('riskPrediction')}
          </h1>
          <p className="text-gray-600">{t('riskPredictionSubtitle')}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Form */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl shadow-xl p-8 sticky top-6">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <span>📋</span> {t('enterHealthMetrics')}
              </h2>

              <div className="space-y-4">
                {/* Age */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {t('age')}
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      name="age"
                      min="15"
                      max="45"
                      value={formData.age}
                      onChange={handleInputChange}
                      className="flex-1"
                    />
                    <span className="text-2xl font-bold text-blue-600 w-12 text-right">{formData.age}</span>
                  </div>
                </div>

                {/* Hemoglobin */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {t('hemoglobin')}
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      name="hemoglobin"
                      min="7"
                      max="15"
                      step="0.1"
                      value={formData.hemoglobin}
                      onChange={handleInputChange}
                      className="flex-1"
                    />
                    <span className={`text-2xl font-bold w-16 text-right ${formData.hemoglobin < 10.5 ? 'text-red-600' : 'text-green-600'}`}>
                      {formData.hemoglobin}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Normal: 10.5-13.5 g/dL</p>
                </div>

                {/* Blood Pressure */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {t('bloodPressure')}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-xs text-gray-600">{t('systolic')}</label>
                      <div className="flex items-center gap-2">
                        <input
                          type="range"
                          name="systolic"
                          min="90"
                          max="160"
                          value={formData.systolic}
                          onChange={handleInputChange}
                          className="flex-1"
                        />
                        <span className="text-lg font-bold w-10 text-right">{formData.systolic}</span>
                      </div>
                    </div>
                    <div>
                      <label className="text-xs text-gray-600">{t('diastolic')}</label>
                      <div className="flex items-center gap-2">
                        <input
                          type="range"
                          name="diastolic"
                          min="60"
                          max="110"
                          value={formData.diastolic}
                          onChange={handleInputChange}
                          className="flex-1"
                        />
                        <span className="text-lg font-bold w-10 text-right">{formData.diastolic}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Normal: &lt;140/90</p>
                </div>

                {/* BMI */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {t('bmi')}
                  </label>
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      name="bmi"
                      min="15"
                      max="35"
                      step="0.1"
                      value={formData.bmi}
                      onChange={handleInputChange}
                      className="flex-1"
                    />
                    <span className="text-2xl font-bold text-blue-600 w-12 text-right">{formData.bmi}</span>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Normal: 18.5-24.9</p>
                </div>

                {/* Trimester */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {t('trimester')}
                  </label>
                  <select
                    name="trimester"
                    value={formData.trimester}
                    onChange={handleInputChange}
                    className="w-full p-2 border-2 border-gray-300 rounded-lg"
                  >
                    <option value={1}>1st {t('trimester')} (Weeks 1-13)</option>
                    <option value={2}>2nd {t('trimester')} (Weeks 14-27)</option>
                    <option value={3}>3rd {t('trimester')} (Weeks 28-40)</option>
                  </select>
                </div>

                {/* Submit Button */}
                <button
                  onClick={analyzePrediction}
                  disabled={loading}
                  className="w-full mt-6 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-bold hover:shadow-lg transition-all disabled:opacity-50"
                >
                  {loading ? t('analyzing') : `🔍 ${t('analyzeNow')}`}
                </button>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-2">
            {prediction ? (
              <div className="space-y-6">
                {/* Risk Level Card */}
                <div className={`bg-gradient-to-br ${getRiskColor(prediction.risk_level).bg} rounded-3xl shadow-2xl p-8 text-white slide-up`}>
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h2 className="text-3xl font-bold">{t('riskAssessment')}</h2>
                      <p className="text-white/80 mt-2">{t('basedOnMetrics')}</p>
                    </div>
                    <div className="text-7xl">
                      {prediction.risk_level === 'HIGH' && '⚠️'}
                      {prediction.risk_level === 'MODERATE' && '⚡'}
                      {prediction.risk_level === 'LOW' && '✅'}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-white/80 text-sm">{t('riskLevel')}</p>
                      <p className="text-4xl font-bold">{prediction.risk_level}</p>
                    </div>
                    <div>
                      <p className="text-white/80 text-sm">{t('riskScore')}</p>
                      <p className="text-4xl font-bold">{prediction.risk_score}/100</p>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="mt-6">
                    <div className="w-full bg-white/20 rounded-full h-3">
                      <div
                        className="bg-white h-3 rounded-full transition-all duration-500"
                        style={{ width: `${prediction.risk_score}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                {/* Risk Factors */}
                {prediction && prediction.risk_factors && prediction.risk_factors.length > 0 && (
                  <div className="bg-white rounded-3xl shadow-xl p-8 slide-up" style={{ animationDelay: '0.1s' }}>
                    <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                      <span>📊</span> {t('riskFactors')}
                    </h3>

                    <div className="space-y-4">
                      {prediction.risk_factors.map((factor, idx) => (
                        <div
                          key={idx}
                          className={`p-4 rounded-xl border-l-4 ${
                            factor.severity === 'high'
                              ? 'bg-red-50 border-red-500'
                              : factor.severity === 'moderate'
                              ? 'bg-yellow-50 border-yellow-500'
                              : 'bg-green-50 border-green-500'
                          }`}
                        >
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <div className="font-bold text-gray-900">{factor.factor}</div>
                              <div className="text-sm text-gray-600">Current: {factor.value}</div>
                              <div className="text-xs text-gray-500">Normal: {factor.normal}</div>
                            </div>
                            <span className={`text-2xl ${
                              factor.severity === 'high' ? '⚠️' : factor.severity === 'moderate' ? '⚡' : '✅'
                            }`}></span>
                          </div>
                          <p className="text-sm text-gray-700 mt-2">{factor.explanation}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Recommendations */}
                {prediction && prediction.recommendations && prediction.recommendations.length > 0 && (
                  <div className="bg-white rounded-3xl shadow-xl p-8 slide-up" style={{ animationDelay: '0.2s' }}>
                    <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                      <span>💡</span> {t('recommendedActions')}
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {prediction.recommendations.map((rec, idx) => (
                        <div key={idx} className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                          <span className="text-xl flex-shrink-0">→</span>
                          <span className="text-gray-700 text-sm">{rec}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-3xl shadow-xl p-12 flex flex-col items-center justify-center min-h-96">
                <div className="text-6xl mb-4">📋</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{t('enterMetrics')}</h3>
                <p className="text-gray-600 text-center">{t('adjustValues')}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
