import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import { useLanguage } from '../i18n/LanguageContext';

import { useNavigate } from 'react-router-dom';

// Simple Chart Component (no external library)
const SimpleChart = ({ data, t }) => {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const colors = ['#ef4444', '#f59e0b', '#10b981'];
  
  return (
    <div className="flex items-center justify-center gap-8">
      <div className="flex gap-6">
        {data.map((item, i) => (
          <div key={i} className="text-center">
            <div className="w-20 h-20 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ backgroundColor: colors[i] }}>
              {Math.round((item.value / total) * 100)}%
            </div>
            <p className="text-xs text-gray-600 mt-2">{item.label}</p>
            <p className="font-bold text-gray-800">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// Alert Panel Component
const AlertPanel = ({ alerts, t }) => {
  if (alerts.length === 0) return null;
  
  return (
    <div className="bg-gradient-to-r from-red-50 to-pink-50 border-l-4 border-red-500 rounded-2xl shadow-lg p-6 mb-8 slide-up hover:shadow-xl transition-all duration-300 glow-red">
      <div className="flex items-center gap-3 mb-4">
        <div className="text-3xl float-faster">🚨</div>
        <h3 className="text-xl font-bold text-red-900">{alerts.length} {t('criticalAlertsToday')}</h3>
      </div>
      <ul className="space-y-3">
        {alerts.map((alert, i) => (
          <li key={i} className="flex items-start gap-3 text-red-800 group hover:translate-x-1 transition-transform" style={{animation: `slide-in-left 0.5s ease-out ${i * 0.1}s backwards`}}>
            <span className="text-red-600 font-bold text-lg">⚠️</span>
            <span className="font-medium">{alert}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

// Patient Details Drawer Component
const PatientDetailsDrawer = ({ patient, isOpen, onClose, aiExplanation, t }) => {
  if (!isOpen || !patient) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop with animation */}
      <div className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm" onClick={onClose} style={{animation: 'fadeIn 0.3s ease-out'}} />
      
      {/* Drawer with slide animation */}
      <div className="absolute right-0 top-0 bottom-0 w-full md:w-1/3 bg-white shadow-2xl overflow-y-auto" style={{animation: 'slide-in-right 0.4s ease-out'}}>
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-b-4 border-blue-700 p-6 flex justify-between items-center shadow-lg">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <span className="text-3xl float-faster">👤</span>
{t('patientDetails')}
          </h2>
          <button onClick={onClose} className="text-3xl hover:scale-125 hover:rotate-90 transition-all">✕</button>
        </div>

        <div className="p-6 space-y-6">
          {/* Basic Info */}
          <div className="professional-card p-4 border-l-4 border-blue-500">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-lg">
              <span>👤</span> {t('personalInformation')}
            </h3>
            <div className="space-y-3 text-gray-700">
              <div className="flex justify-between items-center p-2 hover:bg-gray-50 rounded transition">
                <span className="font-semibold">{t('name')}:</span>
                <span>{patient.name}</span>
              </div>
              <div className="flex justify-between items-center p-2 hover:bg-gray-50 rounded transition">
                <span className="font-semibold">{t('age')}:</span>
                <span>{patient.age} years</span>
              </div>
              <div className="flex justify-between items-center p-2 hover:bg-gray-50 rounded transition">
                <span className="font-semibold">{t('id')}:</span>
                <span className="font-mono text-blue-600">PAT-{String(patient.id).padStart(4, '0')}</span>
              </div>
            </div>
          </div>

          {/* Health Metrics */}
          <div className="professional-card p-4 border-l-4 border-green-500">
            <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-lg">
              <span>📊</span> {t('healthMetrics')}
            </h3>
            <div className="space-y-3 text-gray-700">
              <div className="flex justify-between items-center p-2 hover:bg-gray-50 rounded transition">
                <span className="font-semibold">{t('hemoglobin')}:</span>
                <span className="text-red-600 font-bold">{patient.hemoglobin} g/dL</span>
              </div>
              <div className="flex justify-between items-center p-2 hover:bg-gray-50 rounded transition">
                <span className="font-semibold">{t('bloodPressure')}:</span>
                <span className="font-mono">{patient.bp} mmHg</span>
              </div>
              <div className="p-3 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border-2 border-blue-200">
                <span className="font-semibold text-gray-800">Risk Level:</span>
                <span className={`ml-3 px-4 py-2 rounded-full text-white text-sm font-bold inline-flex items-center gap-2 ${patient.risk === 'HIGH' ? 'bg-red-500' : patient.risk === 'MODERATE' ? 'bg-yellow-500' : 'bg-green-500'}`}>
                  {patient.risk === 'HIGH' && '🔴'} {patient.risk === 'MODERATE' && '🟡'} {patient.risk === 'LOW' && '🟢'} {patient.risk}
                </span>
              </div>
            </div>
          </div>

          {/* AI Explanation */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 border-l-4 border-blue-500 rounded-xl p-4 professional-card">
            <h3 className="font-bold text-blue-900 mb-4 flex items-center gap-2 text-lg">
              <span className="text-2xl">🤖</span> AI Analysis
            </h3>
            <ul className="space-y-3">
              {aiExplanation.map((reason, i) => (
                <li key={i} className="flex items-start gap-3 text-blue-900 p-2 hover:bg-white/50 rounded transition" style={{animation: `slide-in-left 0.4s ease-out ${i * 0.1}s backwards`}}>
                  <span className="font-bold text-lg flex-shrink-0">→</span>
                  <span className="text-sm">{reason}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Recommendations */}
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-l-4 border-green-500 rounded-xl p-4 professional-card">
            <h3 className="font-bold text-green-900 mb-4 flex items-center gap-2 text-lg">
              <span className="text-2xl">💡</span> Recommendations
            </h3>
            <ul className="space-y-2">
              {[
                'Schedule immediate checkup with specialist',
                'Monitor vital signs daily',
                'Increase iron/calcium supplementation'
              ].map((rec, i) => (
                <li key={i} className="flex items-start gap-3 text-green-900 p-2 hover:bg-white/50 rounded transition">
                  <span className="text-green-600 text-lg font-bold">✓</span>
                  <span className="text-sm">{rec}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:shadow-lg hover:scale-105 font-bold transition-all duration-300 flex items-center justify-center gap-2"
          >
            <span>←</span> Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default function Dashboard() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  
  // Get current user role
  const userData = localStorage.getItem('user');
  const currentUser = userData ? JSON.parse(userData) : null;
  const isDoctor = currentUser?.userType === 'doctor' || currentUser?.user_type === 'doctor';
  const isAsha = currentUser?.userType === 'healthworker' || currentUser?.user_type === 'healthworker';
  const isMother = currentUser?.userType === 'mother' || currentUser?.user_type === 'parent' || !isDoctor && !isAsha;

  const [patients, setPatients] = useState([
    { 
      id: 1, 
      name: 'Priya Sharma', 
      age: 28, 
      risk: 'HIGH', 
      hemoglobin: 10.2, 
      bp: '140/95', 
      alerts: 3,
      trend: 'up',
      trendValue: '+3 today',
      previousRisk: 9,
      status: 'needs_attention'
    },
    { 
      id: 2, 
      name: 'Anjali Patel', 
      age: 32, 
      risk: 'MODERATE', 
      hemoglobin: 11.5, 
      bp: '130/85', 
      alerts: 1,
      trend: 'down',
      trendValue: '-1 today',
      previousRisk: 10,
      status: 'stable'
    },
    { 
      id: 3, 
      name: 'Kavya Singh', 
      age: 26, 
      risk: 'LOW', 
      hemoglobin: 12.8, 
      bp: '120/80', 
      alerts: 0,
      trend: 'stable',
      trendValue: '—',
      previousRisk: 4,
      status: 'healthy'
    },
    { 
      id: 4, 
      name: 'Deepika Verma', 
      age: 29, 
      risk: 'HIGH', 
      hemoglobin: 9.8, 
      bp: '145/100', 
      alerts: 5,
      trend: 'up',
      trendValue: '+5 today',
      previousRisk: 8,
      status: 'critical'
    },
  ]);

  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [riskFilter, setRiskFilter] = useState('all');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [showDetailsDrawer, setShowDetailsDrawer] = useState(false);

  // Filter and search patients
  const filteredPatients = useMemo(() => {
    return patients.filter(patient => {
      const matchesSearch = patient.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesRisk = riskFilter === 'all' || patient.risk === riskFilter;
      return matchesSearch && matchesRisk;
    });
  }, [patients, searchQuery, riskFilter]);

  // Generate alerts
  const criticalAlerts = useMemo(() => {
    const alerts = [];
    patients.forEach(p => {
      if (p.risk === 'HIGH' && p.alerts > 2) {
        alerts.push(`${p.name} needs immediate checkup (${p.alerts} alerts)`);
      }
      if (p.status === 'critical') {
        alerts.push(`${p.name} is in critical condition - urgent intervention needed`);
      }
    });
    return alerts.slice(0, 3); // Top 3 alerts
  }, [patients]);

  // Risk distribution data
  const riskDistribution = [
    { label: 'High Risk', value: patients.filter(p => p.risk === 'HIGH').length },
    { label: 'Moderate', value: patients.filter(p => p.risk === 'MODERATE').length },
    { label: 'Low Risk', value: patients.filter(p => p.risk === 'LOW').length },
  ];

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'HIGH': return { bg: 'bg-red-50', border: 'border-l-4 border-red-500', text: 'text-red-600', glow: 'shadow-lg shadow-red-200' };
      case 'MODERATE': return { bg: 'bg-yellow-50', border: 'border-l-4 border-yellow-500', text: 'text-yellow-600', glow: 'shadow-lg shadow-yellow-200' };
      case 'LOW': return { bg: 'bg-green-50', border: 'border-l-4 border-green-500', text: 'text-green-600', glow: 'shadow-lg shadow-green-200' };
      default: return { bg: 'bg-gray-50', border: '', text: 'text-gray-600', glow: '' };
    }
  };

  const getTrendIcon = (trend) => {
    if (trend === 'up') return '📈';
    if (trend === 'down') return '📉';
    return '➡️';
  };

  const handleViewDetails = (patient) => {
    setSelectedPatient(patient);
    setShowDetailsDrawer(true);
  };

  const getAIExplanation = (patient) => {
    const explanations = {
      1: [
        '🔴 Low Hemoglobin (10.2 g/dL) - Indicates anemia risk',
        '⚠️ High Blood Pressure (140/95) - Above safe pregnancy range',
        '📊 Age factor (28) - Combined with other metrics increases risk',
        '🔄 Worsening trend (↑ +3 today) - Situation deteriorating'
      ],
      2: [
        '🟡 Borderline Hemoglobin (11.5 g/dL) - Slightly low',
        '⚖️ Elevated BP (130/85) - Monitor closely',
        '📈 Improving trend (↓ -1 today) - Situation improving',
        '✅ Age and general health stable'
      ],
      3: [
        '✅ Healthy Hemoglobin (12.8 g/dL)',
        '✅ Normal Blood Pressure (120/80)',
        '✅ Young and healthy profile',
        '➡️ Stable trend - continue prenatal care'
      ],
      4: [
        '🔴 Critical Hemoglobin (9.8 g/dL) - Severe anemia',
        '🔴 Dangerous BP (145/100) - Risk of complications',
        '📊 Rapid deterioration (↑ +5 today) - URGENT',
        '⚠️ Multiple critical alerts - Immediate intervention needed'
      ]
    };
    return explanations[patient.id] || [];
  };

  const testPrediction = async (patientId) => {
    setLoading(true);
    try {
      const response = await axios.post('http://localhost:8000/predict-risk', {
        age: 28,
        hemoglobin: 10.2,
        blood_pressure_systolic: 140,
        blood_pressure_diastolic: 95,
        bmi: 26.5,
        trimester: 2,
      }, { timeout: 5000 });
      alert(`Risk Assessment:\n\n${response.data.risk_level}\nScore: ${response.data.risk_score}`);
    } catch (error) {
      alert('AI Service: Ensure FastAPI is running on port 8000.');
    }
    setLoading(false);
  };

  // If user is a mother, show the Mother Dashboard
  if (isMother) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 min-h-screen font-sans">
        <h1 className="text-4xl font-extrabold text-pink-700 text-center mb-8 drop-shadow-sm">{t('expectingMother') || 'Mother Dashboard'}</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { path: '/health-timeline', icon: '📅', title: t('healthTimeline') || 'Health Timeline', desc: 'Track your pregnancy milestones & reports' },
            { path: '/report-analyzer', icon: '📊', title: t('reportAnalysis') || 'Report Analyzer', desc: 'AI-driven analysis of your medical records' },
            { path: '/medicine-checker', icon: '💊', title: t('medicineSafety') || 'Medicine Safety', desc: 'Check if your medicines are safe during pregnancy' },
            { path: '/schemes', icon: '🏛️', title: t('governmentSchemes') || 'Govt Schemes', desc: 'Benefits & schemes available for you' },
            { path: '/hospitals', icon: '🏥', title: t('smartHospitalFinder') || 'Find Hospitals', desc: 'Locate maternity hospitals near you' },
            { path: '/chatbot', icon: '🤖', title: t('aiHealthChatbot') || 'AI Chatbot', desc: '24/7 instant health tips' }
          ].map((item, idx) => (
            <div 
              key={idx} 
              onClick={() => navigate(item.path)} 
              className="bg-white rounded-3xl p-8 shadow-xl cursor-pointer hover:scale-105 hover:shadow-2xl transition hover:bg-pink-50"
            >
              <div className="text-6xl mb-4 text-center">{item.icon}</div>
              <h2 className="text-2xl font-bold text-gray-800 text-center mb-2">{item.title}</h2>
              <p className="text-gray-500 text-center">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // If user is ASHA worker, show the tracker or redirect to /asha-worker
  if (isAsha) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 min-h-screen text-center">
        <h1 className="text-4xl font-extrabold text-green-700 mb-8">{t('ashaWorkerSupport') || 'ASHA Worker Portal'}</h1>
        <p className="text-gray-600 mb-8 max-w-2xl mx-auto text-lg">Manage your community's health, track expecting mothers, and ensure they receive proper care.</p>
        
        <div className="flex flex-wrap justify-center gap-6">
          <button onClick={() => navigate('/asha-worker')} className="bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform hover:scale-105 text-xl flex items-center gap-3">
             📋 Open Patient Tracker
          </button>
          <button onClick={() => navigate('/schemes')} className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 px-8 rounded-full shadow-lg transition-transform hover:scale-105 text-xl flex items-center gap-3">
             🏛️ Check Govt Schemes
          </button>
        </div>
      </div>
    );
  }

  // End of Mother/Asha code, fallback to Doctor Dashboard for doctors.
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 bg-gradient-to-br from-white via-blue-50 to-indigo-50 min-h-screen">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-20 right-10 w-48 h-48 bg-blue-300 rounded-full opacity-5 filter blur-3xl float"></div>
        <div className="absolute bottom-40 left-20 w-64 h-64 bg-indigo-300 rounded-full opacity-5 filter blur-3xl float-slow"></div>
      </div>

      {/* Header */}
      <div className="mb-10 slide-up">
        <div className="flex items-center gap-4 mb-4">
          <div className="text-5xl float-faster">🏥</div>
          <div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Patient Dashboard</h1>
            <p className="text-gray-600 mt-1 text-lg">🤖 AI-powered maternal and child health monitoring</p>
          </div>
        </div>
        <div className="h-1 w-20 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full"></div>
      </div>

      {/* Critical Alerts Panel */}
      <AlertPanel alerts={criticalAlerts} t={t} />

      {/* Stats Cards - Staggered Animation */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12 stagger-children">
        <div className="professional-card p-6 border-t-4 border-blue-500 hover:border-blue-600 hover:shadow-xl hover:scale-105 group" style={{animation: 'slide-up 0.6s ease-out'}}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-semibold uppercase tracking-wide">Total Patients</p>
              <p className="text-4xl font-bold text-blue-600 mt-3">234</p>
            </div>
            <div className="text-5xl float-faster group-hover:scale-110 transition-transform">👥</div>
          </div>
          <div className="mt-3 h-1 w-12 bg-gradient-to-r from-blue-300 to-blue-600 rounded-full"></div>
        </div>

        <div className="professional-card p-6 border-t-4 border-red-500 hover:border-red-600 hover:shadow-red-200 hover:shadow-xl hover:scale-105 group" style={{animation: 'slide-up 0.6s ease-out 0.1s backwards'}}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-600 text-sm font-semibold uppercase tracking-wide">High Risk</p>
              <p className="text-4xl font-bold text-red-600 mt-3">
                12 <span className="text-2xl">📈</span>
              </p>
            </div>
            <div className="text-5xl float-faster group-hover:scale-110 transition-transform">🚨</div>
          </div>
          <div className="mt-3 h-1 w-12 bg-gradient-to-r from-red-300 to-red-600 rounded-full"></div>
        </div>

        <div className="professional-card p-6 border-t-4 border-yellow-500 hover:border-yellow-600 hover:shadow-yellow-200 hover:shadow-xl hover:scale-105 group" style={{animation: 'slide-up 0.6s ease-out 0.2s backwards'}}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-yellow-600 text-sm font-semibold uppercase tracking-wide">Moderate Risk</p>
              <p className="text-4xl font-bold text-yellow-600 mt-3">
                28 <span className="text-2xl">➡️</span>
              </p>
            </div>
            <div className="text-5xl float-faster group-hover:scale-110 transition-transform">⚠️</div>
          </div>
          <div className="mt-3 h-1 w-12 bg-gradient-to-r from-yellow-300 to-yellow-600 rounded-full"></div>
        </div>

        <div className="professional-card p-6 border-t-4 border-green-500 hover:border-green-600 hover:shadow-green-200 hover:shadow-xl hover:scale-105 group" style={{animation: 'slide-up 0.6s ease-out 0.3s backwards'}}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-600 text-sm font-semibold uppercase tracking-wide">Low Risk</p>
              <p className="text-4xl font-bold text-green-600 mt-3">
                194 <span className="text-2xl">📉</span>
              </p>
            </div>
            <div className="text-5xl float-faster group-hover:scale-110 transition-transform">✅</div>
          </div>
          <div className="mt-3 h-1 w-12 bg-gradient-to-r from-green-300 to-green-600 rounded-full"></div>
        </div>
      </div>

      {/* Risk Distribution Chart */}
      <div className="professional-card shadow-lg p-10 mb-12 slide-up hover:shadow-2xl transition-all duration-300 border-t-4 border-indigo-500">
        <div className="flex items-center gap-3 mb-8">
          <span className="text-4xl float-faster">📊</span>
          <h2 className="text-3xl font-bold text-gray-800">Risk Distribution</h2>
        </div>
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8">
          <SimpleChart data={riskDistribution} t={t} />
        </div>
      </div>

      {/* Filter and Search - Enhanced */}
      <div className="professional-card shadow-lg p-8 mb-12 slide-up hover:shadow-xl border-t-4 border-blue-500">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <span className="text-3xl">🔍</span> Search & Filter
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
              <span>🏥</span> Search Patient
            </label>
            <input
              type="text"
              placeholder="Search by name..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-professional"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
              <span>⚡</span> Filter by Risk Level
            </label>
            <div className="flex gap-2 flex-wrap">
              {['all', 'HIGH', 'MODERATE', 'LOW'].map(risk => (
                <button
                  key={risk}
                  onClick={() => setRiskFilter(risk)}
                  className={`px-4 py-2 rounded-lg font-bold transition-all duration-300 ${
                    riskFilter === risk
                      ? risk === 'HIGH' ? 'bg-red-500 text-white shadow-lg' : risk === 'MODERATE' ? 'bg-yellow-500 text-white shadow-lg' : risk === 'LOW' ? 'bg-green-500 text-white shadow-lg' : 'bg-blue-500 text-white shadow-lg'
                      : 'bg-gray-200 text-gray-800 hover:bg-gray-300 hover:scale-105'
                  }`}
                >
                  {risk === 'all' ? '🌐 All' : risk === 'HIGH' ? '🔴 High' : risk === 'MODERATE' ? '🟡 Moderate' : '🟢 Low'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Patient List - Enhanced */}
      <div className="professional-card shadow-2xl overflow-hidden slide-up">
        <div className="px-8 py-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-b-4 border-indigo-700 flex justify-between items-center">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <span className="text-3xl">👥</span> Patient Risk Assessment
          </h2>
          <span className="bg-white/20 px-4 py-2 rounded-lg font-semibold backdrop-blur-sm">{filteredPatients.length} patient{filteredPatients.length !== 1 ? 's' : ''}</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-100 border-b-2 border-gray-300">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-800">Patient</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-800">Age</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-800">Hemoglobin</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-800">BP</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-800">Risk & Status</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-800">Last Checkup</th>
                <th className="px-6 py-4 text-left text-sm font-bold text-gray-800">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map((patient, idx) => {
                const colors = getRiskColor(patient.risk);
                const isCritical = patient.status === 'critical';
                
                return (
                  <tr 
                    key={patient.id} 
                    className={`border-b transition-all duration-300 hover:scale-y-105 hover:shadow-md ${isCritical ? colors.bg + ' ' + colors.border : 'hover:bg-blue-50'}`}
                    style={{animation: `slide-up 0.5s ease-out ${idx * 0.05}s backwards`}}
                  >
                    <td className="px-6 py-4 font-bold text-gray-900 flex items-center gap-2">
                      <span className="text-xl">{isCritical ? '🔴' : patient.risk === 'HIGH' ? '🟠' : patient.risk === 'MODERATE' ? '🟡' : '🟢'}</span>
                      <span>{patient.name}</span>
                    </td>
                    <td className="px-6 py-4 text-gray-700 font-semibold">{patient.age}</td>
                    <td className="px-6 py-4 text-gray-700 font-semibold">{patient.hemoglobin} g/dL</td>
                    <td className="px-6 py-4 text-gray-700 font-mono">{patient.bp}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`px-4 py-2 rounded-full text-sm font-bold text-white shadow-md ${patient.risk === 'HIGH' ? 'bg-red-500' : patient.risk === 'MODERATE' ? 'bg-yellow-500' : 'bg-green-500'}`}>
                          {patient.risk === 'HIGH' && '🔴'} {patient.risk === 'MODERATE' && '🟡'} {patient.risk === 'LOW' && '🟢'} {patient.risk}
                        </span>
                        {patient.status === 'critical' && <span className="px-3 py-2 bg-red-600 text-white text-xs font-bold rounded-full animate-pulse float-faster">⚡ CRITICAL</span>}
                        {patient.trend === 'up' && <span className="px-3 py-2 bg-red-100 text-red-700 text-xs font-bold rounded-full">📈 Worsening</span>}
                        {patient.trend === 'down' && <span className="px-3 py-2 bg-green-100 text-green-700 text-xs font-bold rounded-full">📉 Improving</span>}
                        {patient.trend === 'stable' && <span className="px-3 py-2 bg-blue-100 text-blue-700 text-xs font-bold rounded-full">➡️ Stable</span>}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-600">
                        {patient.checkupDate && <p>📅 {patient.checkupDate}</p>}
                        {!patient.checkupDate && <p className="text-gray-400 italic">No recent checkup</p>}
                      </div>
                    </td>
                    <td className="px-6 py-4 flex gap-2">
                      <button
                        onClick={() => handleViewDetails(patient)}
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 hover:scale-105 text-sm font-bold transition-all duration-200 shadow-md"
                      >
                        👁️ View
                      </button>
                      <button
                        onClick={() => testPrediction(patient.id)}
                        disabled={loading}
                        className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 hover:scale-105 text-sm font-bold disabled:opacity-50 transition-all duration-200 shadow-md"
                      >
                        {loading ? '⏳' : '🤖'} AI Test
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Patient Details Drawer */}
      <PatientDetailsDrawer 
        patient={selectedPatient}
        isOpen={showDetailsDrawer}
        onClose={() => setShowDetailsDrawer(false)}
        aiExplanation={selectedPatient ? getAIExplanation(selectedPatient) : []}
        t={t}
      />
    </div>
  );
}
