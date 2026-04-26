import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext';

const MotherHome = ({ user }) => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [isRecording, setIsRecording] = useState(false);
  const [showEmergencyModal, setShowEmergencyModal] = useState(false);
  
  const currentWeek = 24; 
  const riskStatus = 'LOW'; // This would be dynamic in real app

  const handleVoiceInput = () => {
    setIsRecording(true);
    setTimeout(() => {
      setIsRecording(false);
      // In a real app, this would trigger navigation to analysis
      alert('Symptom "Dizziness and fatigue" captured. Analyzing your symptoms in Kannada...');
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-premium-gradient pb-24 animate-in fade-in duration-700">
      
      {/* 1. EMOTIONAL HERO SECTION */}
      <div className="bg-gradient-to-br from-rose-500 via-rose-600 to-indigo-700 text-white pt-16 pb-32 px-6 rounded-b-[4.5rem] shadow-2xl relative overflow-hidden">
        {/* Animated background shapes */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-400/20 rounded-full -ml-20 -mb-20 blur-3xl animate-float"></div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
            <div>
              <p className="text-rose-100 font-bold text-lg mb-2 flex items-center gap-2">
                <span>👋</span> {t('hi')}, {user?.name?.split(' ')[0] || 'Lakshmi'}
              </p>
              <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
                {t('youAndBabyDoingWell')}
              </h1>
              <div className="flex gap-4 mt-4">
                <span className="bg-white/20 px-4 py-1 rounded-full text-xs font-bold backdrop-blur-sm border border-white/30">
                  {t('week')} {currentWeek} {t('of')} {t('pregnancy')}
                </span>
                <span className="bg-white/20 px-4 py-1 rounded-full text-xs font-bold backdrop-blur-sm border border-white/30">
                  {t('trimester2')}
                </span>
              </div>
            </div>
            
            {/* 2. STRONGER RISK STATUS */}
            <div className={`group px-8 py-4 rounded-[2.5rem] border-4 transition-all duration-500 scale-110 md:scale-125 ${
              riskStatus === 'LOW' 
              ? 'bg-emerald-500/20 border-emerald-400 text-emerald-50 status-badge-glow-green' 
              : 'bg-rose-900/40 border-rose-400 text-rose-50 status-badge-glow-red animate-pulse'
            }`}>
              <div className="flex items-center gap-3">
                <span className="text-2xl">{riskStatus === 'LOW' ? '🟢' : '🔴'}</span>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-80">{t('statusLabel')}</p>
                  <p className="text-xl font-black tracking-tight">
                    {riskStatus === 'LOW' ? t('lowRisk') : t('highRisk')} <span className="text-sm font-medium opacity-70">– {riskStatus === 'LOW' ? t('goodPerformance') : t('actionNeeded')}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 3. PRIORITY TASK HIGHLIGHT */}
          <div className="bg-white/95 backdrop-blur-xl p-8 rounded-[3rem] border border-white shadow-2xl slide-up">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-rose-50 rounded-2xl flex items-center justify-center text-3xl shadow-inner animate-bounce">🔔</div>
                <div>
                  <p className="text-[10px] font-black text-rose-500 uppercase tracking-[0.3em] mb-1">{t('nextImportantTask')}</p>
                  <h4 className="text-2xl font-black text-slate-900">{t('maternity')} {t('analyze')}</h4>
                  <div className="flex items-center gap-4 mt-1">
                    <p className="text-slate-500 font-bold text-sm flex items-center gap-1">
                      <span>📅</span> {t('tomorrow')}, 10:30 AM
                    </p>
                    <span className="text-indigo-500 font-black text-xs px-2 py-0.5 bg-indigo-50 rounded-lg">
                      {t('whyReasoning')} {t('routineFollowUp')}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 w-full md:w-auto">
                 <button className="flex-1 md:flex-none bg-slate-900 text-white px-8 py-4 rounded-2xl font-black text-xs hover:bg-black transition-all shadow-xl hover:scale-105 active:scale-95">
                  {t('confirmVisit')}
                </button>
                <button className="p-4 bg-rose-50 text-rose-600 rounded-2xl hover:bg-rose-100 transition-all shadow-md group">
                  <span className="text-xl group-hover:scale-125 transition-transform">📅</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 -mt-16 space-y-8 relative z-20">
        
        {/* 6. HEALTH SUMMARY CARD */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: t('hbLevel'), value: '11.2', unit: 'g/dL', status: t('normal'), icon: '🩸', color: 'text-emerald-600', bg: 'bg-emerald-50' },
            { label: t('bloodPressure'), value: '125/82', unit: 'mmHg', status: t('stable'), icon: '💓', color: 'text-blue-600', bg: 'bg-blue-50' },
            { label: t('weightGain'), value: '+4.5', unit: 'kg', status: t('onTrack'), icon: '⚖️', color: 'text-rose-600', bg: 'bg-rose-50' }
          ].map((metric, i) => (
            <div key={i} className="bg-white p-5 rounded-[2.5rem] shadow-xl border border-slate-50 flex flex-col items-center text-center card-hover-effect">
              <span className="text-xl mb-2">{metric.icon}</span>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">{metric.label}</p>
              <p className={`text-xl font-black ${metric.color}`}>{metric.value}</p>
              <p className="text-[8px] font-bold text-slate-400 mt-1">{metric.status}</p>
            </div>
          ))}
        </div>

        {/* 9. PRIMARY FEATURE LAYOUT */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* 5. HERO VOICE FEATURE */}
          <button 
            onClick={handleVoiceInput}
            className={`group p-10 rounded-[3.5rem] text-left transition-all relative overflow-hidden h-72 flex flex-col justify-between card-hover-effect ${
              isRecording 
              ? 'bg-rose-600 shadow-2xl animate-mic-pulse' 
              : 'bg-white shadow-2xl shadow-slate-200/50 border border-slate-50'
            }`}
          >
            <div className={`w-20 h-20 rounded-[2rem] flex items-center justify-center text-4xl transition-all shadow-lg ${
              isRecording ? 'bg-white text-rose-600' : 'bg-rose-50 text-rose-500 group-hover:rotate-12'
            }`}>
              {isRecording ? '⏺️' : '🎤'}
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-2 h-2 bg-rose-500 rounded-full animate-ping"></span>
                <p className={`text-[10px] font-black uppercase tracking-[0.2em] ${isRecording ? 'text-rose-100' : 'text-rose-400'}`}>
                  {t('aiHealthChatbot')}
                </p>
              </div>
              <h3 className={`text-3xl font-black tracking-tight leading-tight ${isRecording ? 'text-white' : 'text-slate-800'}`}>
                {isRecording ? t('listening') : t('tellUsHowYouFeel')}
              </h3>
              <p className={`font-bold text-sm mt-3 ${isRecording ? 'text-rose-100' : 'text-slate-400'}`}>
                {t('speakInLanguage')}
              </p>
            </div>
          </button>

          <button 
            onClick={() => navigate('/mother/analyze')}
            className="group p-10 bg-white rounded-[3.5rem] shadow-2xl shadow-slate-200/50 border border-slate-50 text-left transition-all h-72 flex flex-col justify-between card-hover-effect"
          >
            <div className="w-20 h-20 bg-indigo-50 text-indigo-500 rounded-[2rem] flex items-center justify-center text-4xl shadow-md group-hover:-translate-y-2 transition-transform">📄</div>
            <div>
              <p className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.2em] mb-1.5">{t('reportAnalyzer')}</p>
              <h3 className="text-3xl font-black text-slate-800 tracking-tight leading-tight">{t('uploadReport')}</h3>
              <p className="text-slate-400 font-bold text-sm mt-3">{t('reportAnalysisDesc')}</p>
            </div>
          </button>
        </div>

        {/* 4. NUTRITION TIP (Contextual) */}
        <div className="bg-gradient-to-r from-emerald-500 to-teal-600 p-8 rounded-[3rem] text-white shadow-2xl shadow-emerald-100 flex items-center gap-8 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-2xl group-hover:scale-150 transition-transform"></div>
          <div className="w-20 h-20 bg-white/20 rounded-[2rem] flex items-center justify-center text-4xl shadow-inner group-hover:rotate-12 transition-transform">🍎</div>
          <div className="flex-1">
            <p className="text-[10px] font-black text-emerald-100 uppercase tracking-[0.3em] mb-1">{t('todaysNutritionTip')}</p>
            <h4 className="text-xl font-black leading-snug">{t('ironRichFoods')} {t('combinedWithVitaminC')}</h4>
            <button onClick={() => navigate('/mother/nutrition')} className="mt-4 text-[10px] font-black uppercase tracking-widest bg-white/20 px-4 py-2 rounded-xl hover:bg-white/30 transition-all border border-white/20">
              {t('viewDetails')} →
            </button>
          </div>
        </div>

        {/* 9. SECONDARY FEATURE GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: '🏥', label: t('hospitalFinder'), path: '/hospitals', color: 'bg-blue-50 text-blue-500' },
            { icon: '💰', label: t('schemeChecker'), path: '/schemes', color: 'bg-purple-50 text-purple-500' },
            { icon: '💬', label: t('healthAssistant'), path: '/chatbot', color: 'bg-indigo-50 text-indigo-500' },
            { icon: '💊', label: t('medicineSafety'), path: '/medicine-checker', color: 'bg-emerald-50 text-emerald-500' }
          ].map((item, i) => (
            <button 
              key={i}
              onClick={() => navigate(item.path)}
              className="bg-white p-8 rounded-[3rem] shadow-xl border border-slate-50 hover:shadow-2xl card-hover-effect flex flex-col items-center gap-4"
            >
              <div className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center text-2xl shadow-sm`}>{item.icon}</div>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] text-center">{item.label}</span>
            </button>
          ))}
        </div>

        {/* 8. REAL EMERGENCY BUTTON */}
        <button 
          onClick={() => setShowEmergencyModal(true)}
          className="w-full bg-slate-900 text-white p-10 rounded-[4rem] shadow-2xl flex flex-col md:flex-row items-center justify-center gap-8 hover:bg-black hover:scale-[1.02] active:scale-95 transition-all group relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-rose-600 to-transparent opacity-0 group-hover:opacity-20 transition-opacity"></div>
          <div className="w-16 h-16 bg-rose-600 rounded-2xl flex items-center justify-center text-4xl animate-pulse group-hover:scale-110 transition-transform shadow-lg shadow-rose-900/50">🚨</div>
          <div className="text-center md:text-left relative z-10">
            <p className="text-4xl font-black tracking-tight mb-1">{t('emergencyAssist')}</p>
            <p className="text-slate-400 font-bold text-sm tracking-wide">{t('sosSignal')} • {t('timings')}</p>
          </div>
        </button>
      </div>

      {/* 8. EMERGENCY MODAL (UPGRADED) */}
      {showEmergencyModal && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4 animate-in fade-in zoom-in duration-300">
          <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-md" onClick={() => setShowEmergencyModal(false)}></div>
          <div className="bg-white w-full max-w-lg rounded-[3.5rem] shadow-2xl relative overflow-hidden slide-up">
            <div className="bg-rose-600 p-10 text-white text-center">
              <div className="w-24 h-24 bg-white/20 rounded-[2.5rem] flex items-center justify-center text-6xl mx-auto mb-6 animate-pulse">🆘</div>
              <h2 className="text-4xl font-black tracking-tight">{t('needHelp')}</h2>
              <p className="text-rose-100 font-bold mt-2 text-lg">{t('emergencyProtocol')}</p>
            </div>
            <div className="p-8 space-y-4">
              <a href="tel:108" className="flex items-center gap-6 p-8 bg-rose-50 rounded-[2.5rem] border-2 border-rose-100 hover:bg-rose-100 transition-all group shadow-sm hover:shadow-lg">
                <span className="text-5xl group-hover:scale-110 transition-transform">🚑</span>
                <div className="text-left">
                  <p className="text-2xl font-black text-rose-600 leading-tight">{t('callAmbulance')}</p>
                  <p className="text-rose-400 font-bold text-sm mt-1">{t('dial108')}</p>
                </div>
              </a>
              <a href="tel:7019882423" className="flex items-center gap-6 p-8 bg-indigo-50 rounded-[2.5rem] border-2 border-indigo-100 hover:bg-indigo-100 transition-all group shadow-sm hover:shadow-lg">
                <span className="text-5xl group-hover:scale-110 transition-transform">👩‍⚕️</span>
                <div className="text-left">
                  <p className="text-2xl font-black text-indigo-600 leading-tight">{t('callASHAWorker')}</p>
                  <p className="text-indigo-400 font-bold text-sm mt-1">{t('immediateAdvice')}</p>
                </div>
              </a>
              <button onClick={() => alert('📍 Location Shared. Emergency contacts notified.')} className="w-full flex items-center gap-6 p-8 bg-slate-50 rounded-[2.5rem] border-2 border-slate-100 hover:bg-slate-100 transition-all group shadow-sm hover:shadow-lg">
                <span className="text-5xl group-hover:scale-110 transition-transform">📍</span>
                <div className="text-left">
                  <p className="text-2xl font-black text-slate-800 leading-tight">{t('shareLocation')}</p>
                  <p className="text-slate-400 font-bold text-sm mt-1">{t('alertFamily')}</p>
                </div>
              </button>
              <button 
                onClick={() => setShowEmergencyModal(false)}
                className="w-full py-6 text-slate-400 font-black hover:text-slate-800 transition-colors mt-4 uppercase tracking-[0.3em] text-xs"
              >
                {t('closeProtocol')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MotherHome;
