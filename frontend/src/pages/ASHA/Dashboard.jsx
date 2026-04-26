import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../i18n/LanguageContext';
import { getRiskBadgeClass } from '../../utils/riskEngine';

const ASHADashboard = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [patients, setPatients] = useState([
    { id: 1, name: 'Lakshmi Devi', age: 24, riskLevel: 'HIGH', hb: 8.5, bp: '150/95', lastVisit: '2025-04-20', address: 'BTM Layout, Bangalore', reason: 'Severe anemia (Hb < 9) + High BP' },
    { id: 2, name: 'Reena K.', age: 28, riskLevel: 'MEDIUM', hb: 10.2, bp: '130/85', lastVisit: '2025-04-18', address: 'HSR Layout, Bangalore', reason: 'Borderline Hb levels; monitoring required' },
    { id: 3, name: 'Asha Singh', age: 22, riskLevel: 'HIGH', hb: 7.8, bp: '145/90', lastVisit: '2025-04-22', address: 'Electronic City, Bangalore', reason: 'Critical Hemoglobin level; immediate visit' },
    { id: 4, name: 'Meera Bai', age: 30, riskLevel: 'LOW', hb: 12.1, bp: '120/80', lastVisit: '2025-04-15', address: 'Koramangala, Bangalore', reason: 'Stable progress' },
    { id: 5, name: 'Priya R.', age: 19, riskLevel: 'MEDIUM', hb: 10.5, bp: '125/82', lastVisit: '2025-04-21', address: 'Indiranagar, Bangalore', reason: 'Young age pregnancy; blood pressure check' },
  ]);

  const highRiskCount = patients.filter(p => p.riskLevel === 'HIGH').length;
  const mediumRiskCount = patients.filter(p => p.riskLevel === 'MEDIUM').length;
  const lowRiskCount = patients.filter(p => p.riskLevel === 'LOW').length;
  const totalCount = patients.length;

  const handleGeneratePlan = () => {
    navigate('/asha/plan');
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-12 font-sans">
      {/* Critical Alert Bar - Upgraded */}
      {highRiskCount > 0 && (
        <div className="sticky top-0 z-50 bg-rose-600 text-white py-5 px-8 shadow-2xl flex justify-between items-center animate-pulse border-b-4 border-rose-800">
          <div className="flex items-center gap-5">
            <span className="text-4xl">🔔</span>
            <div>
              <span className="font-black text-lg uppercase tracking-tight">
                {t('criticalCasesImmediate').replace('{count}', highRiskCount)}
              </span>
              <p className="text-[10px] text-rose-100 font-black uppercase tracking-widest mt-1">{t('priorityVisitsWard')}</p>
            </div>
          </div>
          <button 
            onClick={() => navigate('/asha/plan')}
            className="bg-white text-rose-600 px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-rose-50 hover:scale-105 transition-all shadow-xl active:scale-95 flex items-center gap-3"
          >
            <span>{t('viewPrioritiesNow')}</span>
            <span className="text-xl">→</span>
          </button>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 pt-12">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-16 gap-10">
          <div className="animate-slide-in-left">
            <h1 className="text-5xl font-black text-slate-900 uppercase tracking-tighter leading-none mb-3">{t('ashaDecisionDashboard')}</h1>
            <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">{t('ashaDashboardSubtitle')}</p>
          </div>
          <button 
            onClick={handleGeneratePlan}
            className="group relative flex items-center gap-6 bg-slate-900 text-white px-10 py-6 rounded-[2.5rem] font-black shadow-2xl hover:bg-black hover:scale-[1.02] transition-all overflow-hidden animate-slide-in-right"
          >
            <div className="absolute inset-0 bg-white/10 group-hover:translate-x-full transition-transform duration-700"></div>
            <span className="text-4xl group-hover:rotate-12 transition-transform">📋</span>
            <div className="text-left">
              <span className="block text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mb-1">{t('decisionEngine')}</span>
              <span className="text-sm uppercase tracking-widest">{t('generateVisitPlan')}</span>
            </div>
          </button>
        </div>

        {/* Risk Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
          {[
            { count: highRiskCount, label: t('highRiskPatients'), sub: t('urgent'), color: 'rose', icon: '🔴', delay: '0' },
            { count: mediumRiskCount, label: t('mediumRiskPatients'), sub: t('monitor'), color: 'amber', icon: '🟡', delay: '0.1s' },
            { count: lowRiskCount, label: t('lowRiskPatients'), sub: t('stableLabel'), color: 'emerald', icon: '🟢', delay: '0.2s' }
          ].map((card, i) => (
            <div key={i} className={`bg-white p-10 rounded-[3rem] shadow-xl border-b-8 border-${card.color}-600 hover:scale-105 transition-all group relative overflow-hidden`} style={{ animationDelay: card.delay }}>
              <div className="absolute right-0 top-0 w-32 h-32 bg-slate-50 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              <div className="flex justify-between items-start mb-8 relative z-10">
                <div className={`w-20 h-20 bg-${card.color}-50 rounded-[2rem] flex items-center justify-center text-4xl group-hover:rotate-12 transition-transform shadow-inner`}>{card.icon}</div>
                <span className={`text-${card.color}-700 font-black text-[10px] uppercase tracking-widest bg-${card.color}-50 px-4 py-2 rounded-full border border-${card.color}-100`}>{card.sub}</span>
              </div>
              <h3 className="text-6xl font-black text-slate-900 tracking-tighter mb-2">{card.count}</h3>
              <p className="text-slate-400 font-black uppercase tracking-widest text-[10px]">{card.label}</p>
              <div className="mt-8 w-full bg-slate-50 h-3 rounded-full overflow-hidden shadow-inner">
                <div className={`bg-${card.color}-500 h-full transition-all duration-1000 shadow-lg`} style={{ width: `${(card.count / totalCount) * 100}%` }}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Patient Table */}
        <div className="bg-white rounded-[4rem] shadow-2xl border-2 border-slate-50 overflow-hidden mb-16 animate-slide-up">
          <div className="p-12 border-b border-slate-50 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
            <div>
              <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">{t('allWardBeneficiaries')}</h2>
              <p className="text-slate-400 font-black text-[10px] uppercase tracking-[0.2em] mt-2">Showing 1-5 of 42 patients</p>
            </div>
            <div className="relative w-full lg:w-96">
              <span className="absolute left-6 top-1/2 -translate-y-1/2 text-xl">🔍</span>
              <input 
                type="text" 
                placeholder={t('searchPlaceholder')}
                className="w-full pl-16 pr-8 py-5 bg-slate-50 border-2 border-slate-50 rounded-2xl text-xs font-black uppercase tracking-widest focus:border-indigo-500 outline-none transition-all shadow-inner"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-50/50 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
                  <th className="px-12 py-8">{t('patientIdentity')}</th>
                  <th className="px-12 py-8">{t('riskStatusReasoning')}</th>
                  <th className="px-12 py-8">{t('clinicalMetrics')}</th>
                  <th className="px-12 py-8">{t('lastEngagement')}</th>
                  <th className="px-12 py-8 text-center">{t('actions')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {patients.map((p) => (
                  <tr key={p.id} className="hover:bg-indigo-50/20 transition-all group">
                    <td className="px-12 py-10">
                      <div className="flex items-center gap-6">
                        <div className="w-16 h-16 rounded-[2rem] bg-indigo-600 text-white flex items-center justify-center text-2xl font-black shadow-xl shadow-indigo-100 group-hover:scale-110 group-hover:rotate-6 transition-all">
                          {p.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-black text-slate-900 text-xl tracking-tight">{p.name}</p>
                          <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">{p.age} {t('years')} • <span className="text-indigo-600">{p.address}</span></p>
                        </div>
                      </div>
                    </td>
                    <td className="px-12 py-10 max-w-sm">
                      <div className="space-y-4">
                        <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border-2 inline-block ${getRiskBadgeClass(p.riskLevel)}`}>
                          {p.riskLevel === 'HIGH' ? t('highRisk') : p.riskLevel === 'MEDIUM' ? t('moderateRisk') : t('lowRisk')}
                        </span>
                        <div className="p-4 bg-slate-50 rounded-2xl border-2 border-slate-100">
                          <p className="text-[11px] font-black text-slate-500 leading-relaxed uppercase tracking-tight italic">
                            <span className="text-indigo-600 not-italic mr-2">🧠 {t('whyReasoning')}:</span> "{p.reason}"
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-12 py-10">
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center gap-3">
                          <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                          <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">{t('hbLevel')}: <span className={p.hb < 9 ? 'text-rose-600' : ''}>{p.hb} g/dL</span></span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                          <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest">{t('bloodPressure')}: {p.bp}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-12 py-10">
                      <p className="font-black text-slate-900 text-sm tracking-tight">{p.lastVisit}</p>
                      <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-1">{t('lastEngagement')}</p>
                    </td>
                    <td className="px-12 py-10">
                      <div className="flex items-center justify-center gap-4">
                        <button 
                          onClick={() => navigate('/asha/route')}
                          className="p-4 bg-white text-slate-400 hover:text-indigo-600 border-2 border-slate-100 rounded-2xl hover:shadow-2xl transition-all group/btn"
                        >
                          <span className="text-2xl group-hover/btn:scale-125 transition-transform inline-block">📍</span>
                        </button>
                        <button 
                          onClick={() => navigate(`/asha/patient/${p.id}`)}
                          className="p-4 bg-slate-900 text-white rounded-2xl shadow-xl hover:bg-black hover:scale-110 transition-all active:scale-95"
                        >
                          <span className="text-xl font-bold">➔</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Missed Visit Escalation Alert */}
        <div className="bg-rose-50 border-4 border-rose-100 rounded-[3rem] p-10 flex flex-col lg:flex-row items-center justify-between gap-10 animate-slide-up shadow-2xl shadow-rose-100">
          <div className="flex items-center gap-8 text-center lg:text-left">
            <div className="w-20 h-20 bg-rose-600 text-white rounded-[2rem] flex-shrink-0 flex items-center justify-center text-4xl shadow-2xl shadow-rose-200 animate-bounce">⚠️</div>
            <div>
              <h4 className="text-2xl font-black text-rose-900 uppercase tracking-tight">{t('missedVisitAlert')}</h4>
              <p className="text-rose-800 font-black text-[10px] uppercase tracking-widest mt-2 leading-relaxed">
                1 {t('highRisk')} {t('patientName')} (Lakshmi Devi) {t('noRecentCheckup')}. {t('doNotWait')}
              </p>
            </div>
          </div>
          <button className="bg-rose-900 text-white px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl hover:bg-black transition-all whitespace-nowrap active:scale-95">
            {t('scheduleUrgentVisit')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ASHADashboard;
