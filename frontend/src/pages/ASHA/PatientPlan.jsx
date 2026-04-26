import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { generateDailyPlan } from '../../utils/planGenerator';
import { getRiskBadgeClass } from '../../utils/riskEngine';
import { useLanguage } from '../../i18n/LanguageContext';

const PatientPlan = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [loading, setLoading] = useState(true);
  const [plan, setPlan] = useState([]);
  const [syncStatus, setSyncStatus] = useState('idle'); // idle, syncing, done

  useEffect(() => {
    // Simulate API call to fetch patients and generate plan
    setTimeout(() => {
      const mockPatients = [
        { id: 1, name: 'Lakshmi Devi', age: 24, riskLevel: 'HIGH', hb: 8.5, bp: '150/95', distance: 1.2, address: 'BTM 2nd Stage', travelTime: '8 mins' },
        { id: 3, name: 'Asha Singh', age: 22, riskLevel: 'HIGH', hb: 7.8, bp: '145/90', distance: 2.1, address: 'Electronic City Phase 1', travelTime: '15 mins' },
        { id: 2, name: 'Reena K.', age: 28, riskLevel: 'MEDIUM', hb: 10.2, bp: '130/85', distance: 3.5, address: 'HSR Layout Sector 2', travelTime: '22 mins' },
        { id: 5, name: 'Priya R.', age: 19, riskLevel: 'MEDIUM', hb: 10.5, bp: '125/82', distance: 4.8, address: 'Indiranagar', travelTime: '30 mins' },
      ];
      
      const generatedPlan = generateDailyPlan(mockPatients);
      setPlan(generatedPlan);
      setLoading(false);
    }, 1500);
  }, []);

  const handleCalendarSync = () => {
    setSyncStatus('syncing');
    setTimeout(() => {
      setSyncStatus('done');
    }, 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white overflow-hidden">
        <div className="relative text-center">
          <div className="w-40 h-40 border-8 border-indigo-50 border-t-indigo-600 rounded-full animate-spin mx-auto mb-10"></div>
          <div className="absolute top-10 left-1/2 -translate-x-1/2">
            <span className="text-4xl animate-bounce">🧠</span>
          </div>
          <p className="text-2xl font-black text-slate-900 animate-pulse tracking-tight">{t('calculating')}</p>
          <p className="text-slate-400 font-bold mt-2 uppercase tracking-widest text-xs">{t('analyzing')} • {t('highPriority')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-24 font-sans">
      <div className="max-w-4xl mx-auto px-6 pt-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 mb-12">
          <div className="flex items-center gap-8 animate-slide-in-left">
            <button 
              onClick={() => navigate('/asha/dashboard')} 
              className="p-5 bg-white shadow-2xl border border-slate-50 rounded-[2rem] hover:bg-slate-50 transition-all hover:scale-110 active:scale-95"
            >
              <span className="text-2xl font-bold">←</span>
            </button>
            <div>
              <h1 className="text-4xl font-black text-slate-900 tracking-tighter uppercase leading-none">{t('aiGeneratedVisitPlan')}</h1>
              <p className="text-slate-400 font-bold mt-2 uppercase tracking-widest text-[10px]"> ward 12 • {t('bangaloreUrban')}</p>
            </div>
          </div>
          <div className="bg-emerald-50 border-4 border-emerald-100 px-8 py-4 rounded-[2.5rem] flex items-center gap-4 shadow-xl shadow-emerald-100 animate-slide-in-right">
            <div className="w-4 h-4 bg-emerald-500 rounded-full animate-ping"></div>
            <span className="text-emerald-900 font-black text-xs uppercase tracking-widest">{t('goodPerformance')}: 1.5 Hrs Saved</span>
          </div>
        </div>

        {/* Hero Action Card */}
        <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-indigo-900 text-white p-12 rounded-[4rem] shadow-2xl mb-16 relative overflow-hidden group">
          <div className="absolute -right-20 -top-20 w-80 h-80 bg-white/5 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-1000"></div>
          <div className="flex flex-col lg:flex-row justify-between items-center gap-12 relative z-10">
            <div className="flex items-center gap-8 text-center lg:text-left">
              <div className="w-24 h-24 bg-white/10 rounded-[2.5rem] flex items-center justify-center text-6xl shadow-2xl backdrop-blur-xl group-hover:rotate-6 transition-transform">🗺️</div>
              <div>
                <p className="text-indigo-400 text-[10px] font-black uppercase tracking-[0.3em] mb-2">{t('dailyGoal')}</p>
                <p className="text-5xl font-black tracking-tighter mb-2">4 Hours <span className="text-indigo-500">30 Mins</span></p>
                <p className="text-indigo-300 font-bold text-sm tracking-widest uppercase">{t('distance')}: 11.6 km</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-6 w-full lg:w-auto">
              <button 
                onClick={handleCalendarSync}
                disabled={syncStatus === 'done'}
                className={`flex-1 sm:flex-none px-10 py-6 rounded-[2rem] font-black uppercase tracking-widest text-xs shadow-2xl transition-all flex items-center justify-center gap-4 ${
                  syncStatus === 'done' 
                  ? 'bg-emerald-500 text-white scale-95 shadow-emerald-500/20' 
                  : 'bg-white text-indigo-900 hover:bg-indigo-50 hover:scale-105 active:scale-95'
                }`}
              >
                <span>{syncStatus === 'done' ? `✅ ${t('success')}` : syncStatus === 'syncing' ? `⌛ ${t('updating')}` : `📅 ${t('bookAppointment')}`}</span>
              </button>
              <button 
                onClick={() => navigate('/asha/route')}
                className="flex-1 sm:flex-none bg-indigo-500 text-white px-10 py-6 rounded-[2rem] font-black uppercase tracking-widest text-xs shadow-2xl shadow-indigo-900/40 hover:bg-indigo-400 hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-4"
              >
                <span>{t('liveDecisionNavigator')}</span>
                <span className="text-2xl">➔</span>
              </button>
            </div>
          </div>
        </div>

        {/* Optimized Timeline */}
        <div className="relative space-y-12">
          <div className="absolute left-12 top-0 bottom-0 w-2 bg-slate-100 rounded-full hidden lg:block shadow-inner"></div>

          {plan.map((patient, index) => (
            <div key={patient.id} className="relative animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
              {/* Travel Time Indicator */}
              {index > 0 && (
                <div className="hidden lg:flex absolute -top-12 left-12 -translate-x-1/2 w-48 flex-col items-center z-0">
                  <div className="bg-white px-5 py-2 rounded-full border-2 border-slate-50 flex items-center gap-3 shadow-xl shadow-slate-100/50 scale-90">
                    <span className="text-xl">🚗</span>
                    <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">{patient.travelTime}</span>
                  </div>
                </div>
              )}

              <div className="relative flex flex-col lg:flex-row gap-10 group">
                {/* Step Marker */}
                <div className="hidden lg:flex absolute left-12 -translate-x-1/2 w-16 h-16 bg-white border-4 border-slate-50 rounded-[1.5rem] items-center justify-center z-10 group-hover:border-indigo-500 group-hover:scale-110 transition-all shadow-2xl font-black text-slate-300 group-hover:text-indigo-600 group-hover:rotate-6">
                  <span className="text-2xl">{index + 1}</span>
                </div>

                <div className="flex-1 bg-white p-12 rounded-[4rem] shadow-2xl shadow-slate-100/50 border-2 border-slate-50 ml-0 lg:ml-24 hover:shadow-indigo-100/50 transition-all group/card relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-3 bg-indigo-500 opacity-0 group-hover/card:opacity-100 transition-opacity"></div>
                  
                  <div className="flex flex-col lg:flex-row justify-between items-start mb-10 gap-8">
                    <div className="flex items-center gap-8">
                      <div className={`w-24 h-24 rounded-[2.5rem] flex items-center justify-center text-4xl font-black shadow-2xl group-hover/card:rotate-12 transition-transform ${
                        patient.riskLevel === 'HIGH' ? 'bg-rose-50 text-rose-600 shadow-rose-100' : 
                        patient.riskLevel === 'MEDIUM' ? 'bg-amber-50 text-amber-600 shadow-amber-100' : 'bg-emerald-50 text-emerald-600 shadow-emerald-100'
                      }`}>
                        {patient.name.charAt(0)}
                      </div>
                      <div>
                        <div className="flex items-center gap-4 flex-wrap mb-2">
                          <h3 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">{patient.name}</h3>
                          <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border-2 ${getRiskBadgeClass(patient.riskLevel)}`}>
                            {patient.riskLevel === 'HIGH' ? t('highRisk') : patient.riskLevel === 'MEDIUM' ? t('moderateRisk') : t('lowRisk')}
                          </span>
                        </div>
                        <p className="text-slate-400 font-black text-[10px] uppercase tracking-widest flex items-center gap-3">
                          <span className="text-indigo-500 text-lg">📍</span> {patient.address} • <span className="text-slate-900">{patient.distance} {t('km')}</span>
                        </p>
                      </div>
                    </div>
                    <div className="text-right bg-slate-50 p-6 rounded-[2rem] border-2 border-slate-50 shadow-inner min-w-[140px]">
                      <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-2">{t('nextVisitDate')}</p>
                      <p className="text-3xl font-black text-slate-900 tracking-tighter">{9 + index}:30 <span className="text-sm font-bold text-slate-400">AM</span></p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 py-10 border-y-2 border-slate-50">
                    <div>
                      <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-2">{t('hbLevel')}</p>
                      <p className={`text-2xl font-black ${patient.hb < 9 ? 'text-rose-600' : 'text-slate-900'}`}>{patient.hb} <span className="text-sm font-bold text-slate-400 uppercase">g/dL</span></p>
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-2">{t('bloodPressure')}</p>
                      <p className="text-2xl font-black text-slate-900">{patient.bp}</p>
                    </div>
                    <div className="col-span-2 bg-indigo-50/40 p-6 rounded-[2rem] border-2 border-indigo-50 shadow-inner">
                      <p className="text-[10px] text-indigo-400 font-black uppercase tracking-widest mb-2">🧠 {t('decisionReasoning')}</p>
                      <p className="text-xs font-black text-indigo-900 leading-relaxed uppercase tracking-tight italic">
                        "{patient.riskLevel === 'HIGH' ? `${t('highRiskDetail')}. ${t('indicatesAnemiaRisk')}. ${t('scheduleImmediate')}.` : 
                         patient.riskLevel === 'MEDIUM' ? `${t('monitorMetrics')}. ${t('ironRichFoods')}.` : 
                         t('routineFollowUp')}"
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-6 mt-10">
                    <button className="flex-[3] bg-slate-900 text-white py-6 rounded-[2rem] font-black text-xs uppercase tracking-[0.2em] hover:bg-black hover:scale-[1.02] active:scale-95 transition-all shadow-2xl shadow-slate-200">
                      {t('markAsVisited')}
                    </button>
                    <a href={`tel:123`} className="flex-1 px-10 py-6 bg-indigo-50 text-indigo-600 rounded-[2rem] font-black text-2xl hover:bg-indigo-100 hover:scale-105 active:scale-95 transition-all flex items-center justify-center shadow-xl shadow-indigo-100/50">
                      📞
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PatientPlan;
