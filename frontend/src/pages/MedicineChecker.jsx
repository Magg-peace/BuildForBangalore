import React, { useState, useMemo } from 'react';
import axios from 'axios';
import { useLanguage } from '../i18n/LanguageContext';

export default function MedicineChecker() {
  const { t } = useLanguage();
  const [medicineName, setMedicineName] = useState('');
  const [dosage, setDosage] = useState('');
  const [trimester, setTrimester] = useState('0');
  const [allergies, setAllergies] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('search');
  const [suggestedMedicines, setSuggestedMedicines] = useState([]);

  // Comprehensive Medicine Database
  const medicineDatabase = {
    'Paracetamol': {
      category: 'Pain Reliever',
      safe: { '0': 'SAFE', '1': 'SAFE', '2': 'SAFE', '3': 'SAFE', '4': 'SAFE' },
      description: 'FDA Category A - Safe throughout pregnancy',
      dosage: '500-650mg every 4-6 hours',
      warnings: 'Max 4000mg/day. Use lowest effective dose.',
      interactions: [],
      alternatives: []
    },
    'Ibuprofen': {
      category: 'Pain Reliever (NSAID)',
      safe: { '0': 'SAFE', '1': 'CAUTION', '2': 'CAUTION', '3': 'CONSULT_DOCTOR', '4': 'SAFE' },
      description: 'Safe in T1 and T2, avoid in T3 due to risk of patent ductus arteriosus',
      dosage: '200-400mg every 4-6 hours',
      warnings: 'Avoid after 32 weeks. May affect fetal kidney function.',
      interactions: ['Aspirin'],
      alternatives: ['Paracetamol', 'Calcium Carbonate']
    },
    'Aspirin': {
      category: 'Pain Reliever (NSAID)',
      safe: { '0': 'SAFE', '1': 'SAFE', '2': 'CAUTION', '3': 'CONSULT_DOCTOR', '4': 'SAFE' },
      description: 'Low-dose aspirin generally safe; avoid high doses in T3',
      dosage: '325-650mg every 4-6 hours (low dose)',
      warnings: 'High doses in T3 may increase bleeding risk and affect fetal development',
      interactions: ['Ibuprofen'],
      alternatives: ['Paracetamol', 'Low-dose Aspirin after consultation']
    },
    'Iron Supplements': {
      category: 'Vitamin/Mineral',
      safe: { '0': 'SAFE', '1': 'SAFE', '2': 'SAFE', '3': 'SAFE', '4': 'SAFE' },
      description: 'Essential for preventing anemia during pregnancy',
      dosage: '27mg daily (prenatal dose)',
      warnings: 'May cause constipation. Take with orange juice for better absorption.',
      interactions: [],
      alternatives: ['Niferex', 'Food-based iron']
    },
    'Folic Acid': {
      category: 'Vitamin',
      safe: { '0': 'SAFE', '1': 'SAFE', '2': 'SAFE', '3': 'SAFE', '4': 'SAFE' },
      description: 'Reduces risk of neural tube defects',
      dosage: '400-800 mcg daily',
      warnings: 'Start before conception if possible. Essential in T1.',
      interactions: [],
      alternatives: ['Prenatal Vitamins']
    },
    'Calcium': {
      category: 'Mineral',
      safe: { '0': 'SAFE', '1': 'SAFE', '2': 'SAFE', '3': 'SAFE', '4': 'SAFE' },
      description: 'Supports fetal bone development and maternal health',
      dosage: '1000 mg daily',
      warnings: 'Separate intake from iron by 2 hours. Increases absorption with vitamin D.',
      interactions: ['Iron Supplements'],
      alternatives: ['Calcium Carbonate', 'Food sources']
    },
    'Prenatal Vitamins': {
      category: 'Vitamin Complex',
      safe: { '0': 'SAFE', '1': 'SAFE', '2': 'SAFE', '3': 'SAFE', '4': 'SAFE' },
      description: 'Comprehensive micronutrient support during pregnancy',
      dosage: '1 tablet daily',
      warnings: 'Take with food. Contains iron which may cause nausea.',
      interactions: [],
      alternatives: []
    },
    'Cetirizine': {
      category: 'Antihistamine',
      safe: { '0': 'SAFE', '1': 'SAFE', '2': 'SAFE', '3': 'SAFE', '4': 'SAFE' },
      description: 'Second-generation antihistamine, safe during pregnancy',
      dosage: '5-10mg once daily',
      warnings: 'Do not exceed recommended dose. May cause drowsiness.',
      interactions: [],
      alternatives: ['Loratadine']
    },
    'Loratadine': {
      category: 'Antihistamine',
      safe: { '0': 'SAFE', '1': 'SAFE', '2': 'SAFE', '3': 'SAFE', '4': 'SAFE' },
      description: 'Long-acting antihistamine safe in all trimesters',
      dosage: '10mg once daily',
      warnings: 'Non-drowsy formula preferred during pregnancy',
      interactions: [],
      alternatives: ['Cetirizine']
    },
    'Diphenhydramine': {
      category: 'Antihistamine',
      safe: { '0': 'SAFE', '1': 'CAUTION', '2': 'SAFE', '3': 'CAUTION', '4': 'SAFE' },
      description: 'First-generation antihistamine, use in T2 preferred',
      dosage: '25-50mg every 4-6 hours',
      warnings: 'Sedating. Avoid in T1 and T3 if possible. May cause uterine contractions.',
      interactions: [],
      alternatives: ['Cetirizine', 'Loratadine']
    },
    'Omeprazole': {
      category: 'GI/GERD',
      safe: { '0': 'SAFE', '1': 'SAFE', '2': 'SAFE', '3': 'SAFE', '4': 'SAFE' },
      description: 'Safe for treating acid reflux and GERD during pregnancy',
      dosage: '20-40mg once daily',
      warnings: 'May reduce B12 absorption. Monitor with long-term use.',
      interactions: [],
      alternatives: ['Famotidine', 'Calcium Carbonate']
    },
    'Famotidine': {
      category: 'GI/GERD',
      safe: { '0': 'SAFE', '1': 'SAFE', '2': 'SAFE', '3': 'SAFE', '4': 'SAFE' },
      description: 'H2 receptor antagonist safe throughout pregnancy',
      dosage: '20mg twice daily or 40mg at bedtime',
      warnings: 'Preferred over PPIs in some recommendations. Safe alternative to omeprazole.',
      interactions: [],
      alternatives: ['Omeprazole', 'Calcium Carbonate']
    },
    'Calcium Carbonate': {
      category: 'Antacid',
      safe: { '0': 'SAFE', '1': 'SAFE', '2': 'SAFE', '3': 'SAFE', '4': 'SAFE' },
      description: 'Safe and natural antacid with added calcium benefit',
      dosage: '1200-1500mg daily (elemental calcium)',
      warnings: 'Avoid taking with iron supplements. May cause constipation.',
      interactions: ['Iron Supplements'],
      alternatives: ['Omeprazole', 'Famotidine']
    },
    'Amoxicillin': {
      category: 'Antibiotic',
      safe: { '0': 'SAFE', '1': 'SAFE', '2': 'SAFE', '3': 'SAFE', '4': 'SAFE' },
      description: 'Penicillin-based antibiotic, safe if you\'re not allergic',
      dosage: '250-500mg every 8 hours',
      warnings: 'Penicillin allergy screening essential. Monitor for rash.',
      interactions: [],
      alternatives: ['Cephalexin', 'Erythromycin']
    },
    'Cephalexin': {
      category: 'Antibiotic',
      safe: { '0': 'SAFE', '1': 'SAFE', '2': 'SAFE', '3': 'SAFE', '4': 'SAFE' },
      description: 'Cephalosporin antibiotic, safe during pregnancy',
      dosage: '250-500mg every 6 hours',
      warnings: 'Cross-reactivity with penicillin possible. Used for UTIs in pregnancy.',
      interactions: [],
      alternatives: ['Amoxicillin', 'Erythromycin']
    },
    'Erythromycin': {
      category: 'Antibiotic',
      safe: { '0': 'SAFE', '1': 'SAFE', '2': 'SAFE', '3': 'SAFE', '4': 'SAFE' },
      description: 'Macrolide antibiotic safe during pregnancy and breastfeeding',
      dosage: '250-500mg every 6 hours',
      warnings: 'May cause GI upset. Take with food. Monitor for hepatotoxicity.',
      interactions: [],
      alternatives: ['Amoxicillin', 'Cephalexin']
    },
    'Niferex': {
      category: 'Iron Supplement',
      safe: { '0': 'SAFE', '1': 'SAFE', '2': 'SAFE', '3': 'SAFE', '4': 'SAFE' },
      description: 'Polysaccharide iron complex supplement',
      dosage: '150-200mg elemental iron daily',
      warnings: 'May turn stool black. Separate from calcium by 2 hours.',
      interactions: ['Calcium'],
      alternatives: ['Iron Supplements']
    },
    'Docusate': {
      category: 'Laxative',
      safe: { '0': 'SAFE', '1': 'SAFE', '2': 'SAFE', '3': 'SAFE', '4': 'SAFE' },
      description: 'Stool softener safe throughout pregnancy',
      dosage: '100-300mg daily',
      warnings: 'Mild, may take 3-5 days to work. Increase water intake.',
      interactions: [],
      alternatives: ['Metamucil']
    },
    'Metamucil': {
      category: 'Laxative',
      safe: { '0': 'SAFE', '1': 'SAFE', '2': 'SAFE', '3': 'SAFE', '4': 'SAFE' },
      description: 'Fiber supplement for constipation relief',
      dosage: '1-2 teaspoons 1-3 times daily',
      warnings: 'Drink lots of water. May cause bloating initially.',
      interactions: [],
      alternatives: ['Docusate']
    }
  };

  // Get trimester name
  const getTrimesterName = (trim) => {
    const names = {
      '0': t('generalNotPregnant'),
      '1': t('firstTrimester'),
      '2': t('secondTrimester'),
      '3': t('thirdTrimester'),
      '4': t('breastfeeding')
    };
    return names[trim] || t('unknownTrimester');
  };

  // Check medicine in database
  const checkMedicineLocally = (name, trim) => {
    const med = Object.keys(medicineDatabase).find(
      m => m.toLowerCase() === name.toLowerCase().trim()
    );
    
    if (med) {
      const data = medicineDatabase[med];
      return {
        medicine_name: med,
        category: data.category,
        safety_status: data.safe[trim],
        message: getSafetyMessage(data.safe[trim], med, trim),
        trimester: getTrimesterName(trim),
        description: data.description,
        dosage: data.dosage,
        warnings: data.warnings,
        interactions: data.interactions,
        alternatives: data.alternatives || [],
        source: 'Database'
      };
    }
    return null;
  };

  // Get safety message
  const getSafetyMessage = (status, med, trim) => {
    const messages = {
      SAFE: `✅ "${med}" ${t('generallyDuring')} ${getTrimesterName(trim)}`,
      CAUTION: `⚠️ "${med}" ${t('requiresCautionDuring')} ${getTrimesterName(trim)}`,
      CONSULT_DOCTOR: `❌ "${med}" ${t('mayBeUnsafeDuring')} ${getTrimesterName(trim)}`
    };
    return messages[status] || t('unableToDetermineSafety');
  };

  // Get safety color
  const getSafetyColor = (status) => {
    switch (status) {
      case 'SAFE': return 'bg-green-50 border-green-200 text-green-800';
      case 'CAUTION': return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case 'CONSULT_DOCTOR': return 'bg-red-50 border-red-200 text-red-800';
      default: return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  // Check for drug interactions
  const checkInteractions = (medicines) => {
    const interactions = [];
    const meds = medicines.map(m => 
      Object.keys(medicineDatabase).find(med => med.toLowerCase() === m.toLowerCase())
    ).filter(Boolean);

    for (let i = 0; i < meds.length; i++) {
      for (let j = i + 1; j < meds.length; j++) {
        const med1 = medicineDatabase[meds[i]];
        const med2 = medicineDatabase[meds[j]];
        
        if (med1.interactions.includes(meds[j]) || med2.interactions.includes(meds[i])) {
          interactions.push(`${meds[i]} & ${meds[j]}`);
        }
      }
    }
    return interactions;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!medicineName.trim()) {
      setError(t('pleaseEnterMedicineName'));
      return;
    }

    setLoading(true);
    setError('');

    // First check local database
    const localResult = checkMedicineLocally(medicineName, trimester);
    if (localResult) {
      setResult(localResult);
      setLoading(false);
      return;
    }

    // If not found locally, try AI service
    try {
      const response = await axios.post('http://localhost:8000/check-medicine', {
        medicine_name: medicineName,
        dosage: dosage || 'Not specified',
        pregnancy_trimester: parseInt(trimester),
        allergies: allergies ? allergies.split(',').map(a => a.trim()) : []
      });
      setResult(response.data);
    } catch (err) {
      setError(`${medicineName} ${t('medicineNotFoundMsg')}`);
    }
    setLoading(false);
  };

  // Get medicines by category
  const medicinesByCategory = useMemo(() => {
    const categories = {};
    Object.entries(medicineDatabase).forEach(([name, data]) => {
      if (!categories[data.category]) {
        categories[data.category] = [];
      }
      categories[data.category].push(name);
    });
    return categories;
  }, []);

  // Filter medicines by search
  const searchMedicines = (query) => {
    if (!query) return [];
    return Object.keys(medicineDatabase).filter(name =>
      name.toLowerCase().includes(query.toLowerCase())
    );
  };

  const suggestions = useMemo(() => {
    return searchMedicines(medicineName);
  }, [medicineName]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">💊 {t('medicineSafetyChecker')}</h1>
        <p className="text-gray-600">{t('medicineCheckerSubtitle')}</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 border-b">
        <button
          onClick={() => setActiveTab('search')}
          className={`px-6 py-3 font-semibold transition ${activeTab === 'search' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-600'}`}
        >
          {t('searchMedicineTab')}
        </button>
        <button
          onClick={() => setActiveTab('categories')}
          className={`px-6 py-3 font-semibold transition ${activeTab === 'categories' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-600'}`}
        >
          {t('browseCategoriesTab')}
        </button>
      </div>

      {/* Search Tab */}
      {activeTab === 'search' && (
        <>
          {/* Input Form */}
          <div className="bg-white rounded-lg shadow-md p-8 mb-8">
            <form onSubmit={handleSubmit}>
              <div className="mb-4 relative">
                <label className="block text-sm font-semibold text-gray-800 mb-2">{t('medicineName')} *</label>
                <input
                  type="text"
                  value={medicineName}
                  onChange={(e) => setMedicineName(e.target.value)}
                  placeholder={t('typeMedicineName')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {suggestions.length > 0 && medicineName && (
                  <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
                    {suggestions.map((med) => (
                      <button
                        key={med}
                        type="button"
                        onClick={() => {
                          setMedicineName(med);
                          setSuggestedMedicines([]);
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-blue-50 text-gray-700"
                      >
                        {med}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">{t('dosageLabel')} ({t('phoneOptional')})</label>
                  <input
                    type="text"
                    value={dosage}
                    onChange={(e) => setDosage(e.target.value)}
                    placeholder={t('dosageExample')}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-800 mb-2">{t('healthStatusLabel')} *</label>
                  <select
                    value={trimester}
                    onChange={(e) => setTrimester(e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="0">{t('notPregnantGeneral')}</option>
                    <option value="1">{t('firstTrimester')}</option>
                    <option value="2">{t('secondTrimester')}</option>
                    <option value="3">{t('thirdTrimester')}</option>
                    <option value="4">{t('breastfeedingLabel')}</option>
                  </select>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-800 mb-2">{t('allergiesLabel')} ({t('phoneOptional')})</label>
                <input
                  type="text"
                  value={allergies}
                  onChange={(e) => setAllergies(e.target.value)}
                  placeholder={t('separateAllergies')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg mb-4">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 font-semibold transition"
              >
                {loading ? t('checking') : t('checkSafety')}
              </button>
            </form>
          </div>

          {/* Results */}
          {result && (
            <div className={`rounded-lg shadow-md p-8 border-l-4 ${getSafetyColor(result.safety_status)}`}>
              <div className="mb-6">
                <h2 className="text-2xl font-bold mb-4">{result.message}</h2>
                <p className="text-gray-700 mb-4">{result.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-white bg-opacity-50 p-4 rounded-lg">
                  <p className="text-xs text-gray-600 font-semibold">CATEGORY</p>
                  <p className="text-lg font-bold text-gray-800">{result.category}</p>
                </div>
                <div className="bg-white bg-opacity-50 p-4 rounded-lg">
                  <p className="text-xs text-gray-600 font-semibold">STATUS</p>
                  <p className="text-lg font-bold text-gray-800">{result.trimester}</p>
                </div>
              </div>

              {result.dosage && (
                <div className="bg-white bg-opacity-50 p-4 rounded-lg mb-4">
                  <p className="font-semibold mb-1">Recommended Dosage:</p>
                  <p className="text-gray-700">{result.dosage}</p>
                </div>
              )}

              {result.warnings && (
                <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg mb-4">
                  <p className="font-semibold mb-1">⚠️ Important Warnings:</p>
                  <p className="text-gray-700">{result.warnings}</p>
                </div>
              )}

              {result.interactions && result.interactions.length > 0 && (
                <div className="bg-orange-50 border border-orange-200 p-4 rounded-lg mb-4">
                  <p className="font-semibold mb-1">⚠️ Known Interactions:</p>
                  <p className="text-gray-700">{result.interactions.join(', ')}</p>
                </div>
              )}

              {result.alternatives && result.alternatives.length > 0 && (result.safety_status === 'CAUTION' || result.safety_status === 'CONSULT_DOCTOR') && (
                <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg mb-4">
                  <p className="font-semibold mb-2">✅ Safe Alternatives:</p>
                  <div className="space-y-2">
                    {result.alternatives.map((alt, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <span className="inline-flex items-center justify-center w-6 h-6 bg-green-500 text-white text-xs font-bold rounded-full">{idx + 1}</span>
                        <span className="text-gray-700 font-medium">{alt}</span>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-gray-600 mt-3 italic">Ask your doctor if these alternatives are suitable for your condition.</p>
                </div>
              )}

              <div className="bg-white bg-opacity-50 p-4 rounded-lg">
                <p className="text-sm text-gray-600">
                  <strong>📋 Disclaimer:</strong> This information is for educational purposes only. Always consult with your doctor or healthcare provider before taking any medicine, especially during pregnancy or breastfeeding.
                </p>
              </div>
            </div>
          )}
        </>
      )}

      {/* Categories Tab */}
      {activeTab === 'categories' && (
        <div className="space-y-6">
          {Object.entries(medicinesByCategory).map(([category, medicines]) => (
            <div key={category} className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-800 mb-4">{category}</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {medicines.map((med) => (
                  <button
                    key={med}
                    onClick={() => {
                      setMedicineName(med);
                      setActiveTab('search');
                    }}
                    className="bg-blue-50 border border-blue-200 hover:bg-blue-100 px-4 py-3 rounded-lg text-sm text-blue-800 font-medium transition"
                  >
                    {med}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Safety Guidelines */}
      <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg shadow-md p-6 border border-blue-200">
        <h3 className="text-lg font-bold text-gray-800 mb-4">📚 Safety Guidelines</h3>
        <ul className="space-y-2 text-gray-700 text-sm">
          <li>✓ <strong>First Trimester</strong> is most critical for fetal development - avoid unnecessary medicines</li>
          <li>✓ Always inform your doctor about <strong>all medicines</strong> you're taking</li>
          <li>✓ Use the <strong>lowest effective dose</strong> for the shortest time period</li>
          <li>✓ <strong>Over-the-counter medicines</strong> are not always safe in pregnancy</li>
          <li>✓ Some antibiotics are safe; others are not - never assume</li>
          <li>✓ <strong>Food and drug interactions</strong> matter - ask your pharmacist</li>
        </ul>
      </div>
    </div>
  );
}
