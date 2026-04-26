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
            <p className="text-xs text-gray-400 font-black uppercase mt-2 tracking-widest">{item.label}</p>
            <p className="font-black text-gray-800 text-lg">{item.value}</p>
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
    <div className="bg-red-600 rounded-[2.5rem] shadow-2xl p-8 mb-10 animate-pulse border-b-8 border-red-800 text-white relative overflow-hidden">
      <div className="absolute right-0 top-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl"></div>
      <div className="flex items-center gap-4 mb-6 relative z-10">
        <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-2xl">🚨</div>
        <h3 className="text-2xl font-black uppercase tracking-tight">{alerts.length} {t('criticalAlertsToday')}</h3>
      </div>
      <ul className="space-y-3 relative z-10">
        {alerts.map((alert, i) => (
          <li key={i} className="flex items-start gap-4 p-4 bg-white/10 rounded-2xl border border-white/10 backdrop-blur-sm">
            <span className="text-xl">⚠️</span>
            <span className="font-black text-sm uppercase tracking-tight">{alert}</span>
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
    <div className="fixed inset-0 z-[2000]">
      {/* Backdrop with animation */}
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md animate-fade-in" onClick={onClose} />
      
      {/* Drawer with slide animation */}
      <div className="absolute right-0 top-0 bottom-0 w-full md:w-[450px] bg-white shadow-2xl overflow-y-auto animate-slide-in-right">
        <div className="sticky top-0 bg-slate-900 text-white p-8 flex justify-between items-center z-10">
          <h2 className="text-2xl font-black uppercase tracking-tight flex items-center gap-4">
            <span className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-xl">👤</span>
            {t('patientDetails')}
          </h2>
          <button onClick={onClose} className="w-10 h-10 flex items-center justify-center bg-white/5 rounded-xl hover:bg-red-600 transition-colors text-xl font-bold">✕</button>
        </div>

        <div className="p-8 space-y-8">
          {/* Basic Info */}
          <div className="bg-slate-50 rounded-[2rem] p-8 border-2 border-slate-100">
            <h3 className="font-black text-slate-900 mb-6 flex items-center gap-3 uppercase text-sm tracking-widest">
              <span className="w-2 h-6 bg-blue-600 rounded-full"></span> {t('personalInformation')}
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('name')}</span>
                <span className="font-black text-slate-900">{patient.name}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('age')}</span>
                <span className="font-black text-slate-900">{patient.age} {t('years')}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('id')}</span>
                <span className="font-black text-blue-600 tracking-tighter">PAT-{String(patient.id).padStart(4, '0')}</span>
              </div>
            </div>
          </div>

          {/* Health Metrics */}
          <div className="bg-slate-50 rounded-[2rem] p-8 border-2 border-slate-100">
            <h3 className="font-black text-slate-900 mb-6 flex items-center gap-3 uppercase text-sm tracking-widest">
              <span className="w-2 h-6 bg-emerald-600 rounded-full"></span> {t('healthMetrics')}
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('hemoglobin')}</span>
                <span className="font-black text-rose-600">{patient.hemoglobin} g/dL</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-white rounded-2xl shadow-sm border border-slate-100">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('bloodPressure')}</span>
                <span className="font-black text-slate-900">{patient.bp} mmHg</span>
              </div>
              <div className="p-6 bg-gradient-to-br from-indigo-600 to-blue-700 rounded-2xl shadow-xl shadow-blue-100">
                <span className="text-[10px] font-black text-white/70 uppercase tracking-[0.2em] block mb-3">{t('riskStatus')}</span>
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{patient.risk === 'HIGH' ? '🔴' : patient.risk === 'MODERATE' ? '🟡' : '🟢'}</span>
                  <span className="text-2xl font-black text-white tracking-tighter">{patient.risk}</span>
                </div>
              </div>
            </div>
          </div>

          {/* AI Explanation */}
          <div className="bg-blue-50 rounded-[2rem] p-8 border-2 border-blue-100 relative overflow-hidden">
            <div className="absolute right-0 top-0 w-32 h-32 bg-blue-100/50 rounded-full -translate-y-1/2 translate-x-1/2 blur-xl"></div>
            <h3 className="font-black text-blue-900 mb-6 flex items-center gap-3 uppercase text-sm tracking-widest relative z-10">
              <span className="w-2 h-6 bg-blue-600 rounded-full"></span> {t('aiAnalysis')}
            </h3>
            <ul className="space-y-3 relative z-10">
              {aiExplanation.map((reason, i) => (
                <li key={i} className="flex items-start gap-4 p-4 bg-white/60 rounded-2xl border border-blue-100/50">
                  <span className="text-blue-600 font-black text-lg">→</span>
                  <span className="text-xs font-black text-blue-900 uppercase tracking-tight leading-tight">{reason}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Recommendations */}
          <div className="bg-emerald-50 rounded-[2rem] p-8 border-2 border-emerald-100">
            <h3 className="font-black text-emerald-900 mb-6 flex items-center gap-3 uppercase text-sm tracking-widest">
              <span className="w-2 h-6 bg-emerald-600 rounded-full"></span> {t('recommendations')}
            </h3>
            <ul className="space-y-3">
              {[
                t('scheduleSpecialist'),
                t('monitorDaily'),
                t('increaseSupplements')
              ].map((rec, i) => (
                <li key={i} className="flex items-start gap-4 p-4 bg-white/60 rounded-2xl border border-emerald-100/50">
                  <span className="text-emerald-600 font-black text-lg">✓</span>
                  <span className="text-xs font-black text-emerald-900 uppercase tracking-tight leading-tight">{rec}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Close Button */}
          <button
            onClick={onClose}
            className="w-full py-5 bg-slate-900 text-white rounded-2xl font-black text-sm uppercase tracking-[0.2em] shadow-2xl hover:bg-black transition-all active:scale-95 flex items-center justify-center gap-3"
          >
            <span>←</span> {t('close')}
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
      status: 'needs_attention',
      checkupDate: '2025-04-20'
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
      status: 'stable',
      checkupDate: '2025-04-18'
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
      status: 'healthy',
      checkupDate: '2025-04-22'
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
      status: 'critical',
      checkupDate: '2025-04-21'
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
    { label: t('high'), value: patients.filter(p => p.risk === 'HIGH').length },
    { label: t('moderate'), value: patients.filter(p => p.risk === 'MODERATE').length },
    { label: t('low'), value: patients.filter(p => p.risk === 'LOW').length },
  ];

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
      }, { timeout: 3000 });
      alert(`Risk Assessment:\n\n${response.data.risk_level}\nScore: ${response.data.risk_score}`);
    } catch (error) {
      alert('AI Service: Ensure FastAPI is running on port 8000.');
    }
    setLoading(false);
  };

  // If user is a mother, show the Mother Dashboard
  if (isMother) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-12 bg-[#fff5f5] min-h-screen font-sans">
        <div className="bg-gradient-to-br from-pink-600 to-rose-700 rounded-[3rem] shadow-2xl p-10 mb-12 text-white relative overflow-hidden animate-slide-down">
          <div className="absolute right-0 top-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          <h1 className="text-5xl font-black tracking-tight uppercase relative z-10 mb-4">{t('motherDashboard')}</h1>
          <p className="text-pink-100 font-bold text-lg relative z-10">{t('startJourney')}</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 stagger-children">
          {[
            { path: '/health-timeline', icon: '📅', title: t('healthTimeline'), desc: t('trackMilestones'), color: 'bg-indigo-50 border-indigo-100 text-indigo-600' },
            { path: '/report-analyzer', icon: '📊', title: t('reportAnalysis'), desc: t('aiReportAnalysis'), color: 'bg-emerald-50 border-emerald-100 text-emerald-600' },
            { path: '/medicine-checker', icon: '💊', title: t('medicineSafety'), desc: t('checkMedSafety'), color: 'bg-blue-50 border-blue-100 text-blue-600' },
            { path: '/schemes', icon: '🏛️', title: t('governmentSchemes'), desc: t('govtBenefits'), color: 'bg-amber-50 border-amber-100 text-amber-600' },
            { path: '/hospitals', icon: '🏥', title: t('smartHospitalFinder'), desc: t('locateHospitals'), color: 'bg-rose-50 border-rose-100 text-rose-600' },
            { path: '/chatbot', icon: '🤖', title: t('aiHealthChatbot'), desc: t('instantTips'), color: 'bg-purple-50 border-purple-100 text-purple-600' }
          ].map((item, idx) => (
            <div 
              key={idx} 
              onClick={() => navigate(item.path)} 
              className={`group ${item.color} rounded-[2.5rem] p-10 shadow-xl cursor-pointer hover:scale-[1.03] hover:shadow-2xl transition-all duration-300 border-2 relative overflow-hidden`}
            >
              <div className="absolute right-0 top-0 w-32 h-32 bg-white/50 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
              <div className="text-7xl mb-8 group-hover:scale-110 group-hover:rotate-6 transition-transform">{item.icon}</div>
              <h2 className="text-2xl font-black text-slate-900 mb-3 uppercase tracking-tight">{item.title}</h2>
              <p className="text-slate-500 font-bold text-sm leading-relaxed uppercase tracking-widest text-[10px]">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // If user is ASHA worker, show the tracker or redirect to /asha-worker
  if (isAsha) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-12 bg-[#f0f9ff] min-h-screen font-sans flex flex-col items-center justify-center text-center">
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[3rem] shadow-2xl p-12 mb-12 text-white relative overflow-hidden w-full max-w-4xl animate-slide-up">
          <div className="absolute right-0 top-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          <div className="text-8xl mb-8 float-faster">👩‍⚕️</div>
          <h1 className="text-5xl font-black tracking-tight uppercase mb-6">{t('ashaPortal')}</h1>
          <p className="text-blue-100 font-bold text-xl mb-12 max-w-2xl mx-auto leading-relaxed">{t('ashaSubtitle')}</p>
          
          <div className="flex flex-wrap justify-center gap-6 relative z-10">
            <button onClick={() => navigate('/asha/dashboard')} className="bg-white text-blue-600 font-black py-5 px-10 rounded-2xl shadow-2xl hover:scale-105 active:scale-95 transition-all text-sm uppercase tracking-[0.2em] flex items-center gap-4 group">
               📋 {t('openTracker')} <span className="group-hover:translate-x-2 transition-transform">→</span>
            </button>
            <button onClick={() => navigate('/schemes')} className="bg-blue-800 text-white font-black py-5 px-10 rounded-2xl shadow-2xl hover:scale-105 active:scale-95 transition-all text-sm uppercase tracking-[0.2em] flex items-center gap-4 group border border-blue-400/30">
               🏛️ {t('checkSchemes')} <span className="group-hover:translate-x-2 transition-transform">→</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Fallback to Doctor Dashboard for doctors.
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 bg-slate-50 min-h-screen font-sans">
      {/* Header */}
      <div className="mb-12 slide-down">
        <div className="flex items-center gap-6 mb-4">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-4xl shadow-xl shadow-blue-100">🏥</div>
          <div>
            <h1 className="text-4xl font-black text-slate-900 uppercase tracking-tight">{t('patientDashboard')}</h1>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] mt-1">🤖 {t('aiMonitoring')}</p>
          </div>
        </div>
        <div className="h-1.5 w-24 bg-blue-600 rounded-full"></div>
      </div>

      {/* Critical Alerts Panel */}
      <AlertPanel alerts={criticalAlerts} t={t} />

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12 stagger-children">
        {[
          { label: t('totalPatients'), value: '234', color: 'border-blue-600 text-blue-600', icon: '👥', delay: '0' },
          { label: t('highRisk'), value: '12', color: 'border-rose-600 text-rose-600', icon: '🚨', trend: '📈', delay: '0.1s' },
          { label: t('moderateRisk'), value: '28', color: 'border-amber-500 text-amber-500', icon: '⚠️', trend: '➡️', delay: '0.2s' },
          { label: t('lowRisk'), value: '194', color: 'border-emerald-500 text-emerald-500', icon: '✅', trend: '📉', delay: '0.3s' }
        ].map((stat, i) => (
          <div key={i} className={`bg-white rounded-[2rem] p-8 border-l-8 ${stat.color} shadow-xl hover:scale-105 transition-all group cursor-default`} style={{ animationDelay: stat.delay }}>
            <div className="flex justify-between items-start mb-4">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
              <span className="text-4xl group-hover:rotate-12 transition-transform">{stat.icon}</span>
            </div>
            <p className="text-4xl font-black tracking-tighter">
              {stat.value} {stat.trend && <span className="text-xl ml-1">{stat.trend}</span>}
            </p>
          </div>
        ))}
      </div>

      {/* Risk Distribution Chart */}
      <div className="bg-white rounded-[3rem] shadow-xl p-12 mb-12 border-2 border-slate-100 animate-slide-up">
        <h2 className="text-2xl font-black text-slate-900 mb-10 flex items-center gap-4 uppercase tracking-tight">
          <span className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center text-2xl shadow-inner">📊</span>
          {t('riskDistribution')}
        </h2>
        <div className="bg-slate-50 rounded-[2.5rem] p-10 border-2 border-slate-100 shadow-inner">
          <SimpleChart data={riskDistribution} t={t} />
        </div>
      </div>

      {/* Filter and Search */}
      <div className="bg-white rounded-[3rem] shadow-xl p-10 mb-12 border-2 border-slate-100 animate-slide-up">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div>
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-4">{t('searchPatient')}</label>
            <div className="relative">
              <span className="absolute left-5 top-1/2 -translate-y-1/2 text-xl">🔍</span>
              <input
                type="text"
                placeholder={t('searchByName')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-14 pr-6 py-4 bg-slate-50 rounded-2xl border-2 border-slate-100 focus:border-blue-500 transition-all font-black uppercase text-sm tracking-tight outline-none shadow-inner"
              />
            </div>
          </div>
          <div>
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-4">{t('filterByRisk')}</label>
            <div className="flex gap-3 flex-wrap">
              {['all', 'HIGH', 'MODERATE', 'LOW'].map(risk => (
                <button
                  key={risk}
                  onClick={() => setRiskFilter(risk)}
                  className={`px-6 py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all duration-300 shadow-lg ${
                    riskFilter === risk
                      ? 'bg-slate-900 text-white scale-105'
                      : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                  }`}
                >
                  {risk === 'all' ? '🌐 ' + t('all') : risk === 'HIGH' ? '🔴 ' + t('high') : risk === 'MODERATE' ? '🟡 ' + t('moderate') : '🟢 ' + t('low')}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Patient List */}
      <div className="bg-white rounded-[3.5rem] shadow-2xl overflow-hidden animate-slide-up">
        <div className="px-10 py-8 bg-slate-900 text-white flex justify-between items-center">
          <h2 className="text-2xl font-black flex items-center gap-4 uppercase tracking-tight">
            <span className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-2xl">👥</span>
            {t('patientRiskAssessment')}
          </h2>
          <span className="bg-white/10 px-6 py-2 rounded-full font-black text-[10px] uppercase tracking-widest">{filteredPatients.length} {filteredPatients.length === 1 ? t('patient') : t('patients')}</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 border-b-2 border-slate-100">
              <tr>
                <th className="px-10 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('patient')}</th>
                <th className="px-10 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('age')}</th>
                <th className="px-10 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('hemoglobin')}</th>
                <th className="px-10 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('bloodPressure')}</th>
                <th className="px-10 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('riskStatus')}</th>
                <th className="px-10 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('lastCheckup')}</th>
                <th className="px-10 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">{t('actions')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredPatients.map((p, idx) => (
                <tr key={p.id} className="hover:bg-blue-50/30 transition-all group">
                  <td className="px-10 py-8 font-black text-slate-900 text-lg">{p.name}</td>
                  <td className="px-10 py-8 font-black text-slate-600">{p.age}</td>
                  <td className="px-10 py-8 font-black text-slate-600">{p.hemoglobin} <span className="text-[10px] text-slate-400">g/dL</span></td>
                  <td className="px-10 py-8 font-black text-slate-900 tracking-tighter">{p.bp}</td>
                  <td className="px-10 py-8">
                    <div className="flex items-center gap-3">
                      <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black text-white shadow-lg ${p.risk === 'HIGH' ? 'bg-rose-600' : p.risk === 'MODERATE' ? 'bg-amber-500' : 'bg-emerald-500'}`}>
                        {p.risk}
                      </span>
                      {p.trend === 'up' && <span className="text-rose-600 font-black text-[10px] uppercase tracking-widest">📈 {t('worsening')}</span>}
                      {p.trend === 'down' && <span className="text-emerald-600 font-black text-[10px] uppercase tracking-widest">📉 {t('improving')}</span>}
                      {p.trend === 'stable' && <span className="text-slate-400 font-black text-[10px] uppercase tracking-widest">➡️ {t('stable')}</span>}
                    </div>
                  </td>
                  <td className="px-10 py-8">
                    <p className="font-black text-slate-900 text-sm">{p.checkupDate || '—'}</p>
                    {!p.checkupDate && <p className="text-[10px] font-black text-slate-400 uppercase mt-1 tracking-widest">{t('noRecentCheckup')}</p>}
                  </td>
                  <td className="px-10 py-8">
                    <div className="flex gap-3">
                      <button onClick={() => handleViewDetails(p)} className="p-4 bg-slate-900 text-white rounded-2xl shadow-xl hover:scale-110 transition-all active:scale-95">👁️</button>
                      <button onClick={() => testPrediction(p.id)} className="p-4 bg-indigo-600 text-white rounded-2xl shadow-xl hover:scale-110 transition-all active:scale-95">🤖</button>
                    </div>
                  </td>
                </tr>
              ))}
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
