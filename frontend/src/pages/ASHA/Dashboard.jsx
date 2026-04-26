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
    <div className="min-h-screen bg-[#f8fafc] pb-12 animate-in fade-in duration-500">
      {/* Critical Alert Bar - Upgraded */}
      {highRiskCount > 0 && (
        <div className="sticky top-0 z-50 bg-red-600 text-white py-4 px-6 shadow-2xl flex justify-between items-center animate-pulse border-b-4 border-red-800">
          <div className="flex items-center gap-4">
            <span className="text-3xl animate-bounce">🔔</span>
            <div>
              <span className="font-black text-lg uppercase tracking-tight">{highRiskCount} Critical Cases Need Immediate Attention</span>
              <p className="text-xs text-red-100 font-bold">Priority visits identified for your ward today</p>
            </div>
          </div>
          <button 
            onClick={() => navigate('/asha/plan')}
            className="bg-white text-red-600 px-6 py-2 rounded-xl font-black text-sm hover:bg-red-50 hover:scale-105 transition-all shadow-lg flex items-center gap-2"
          >
            <span>View Priorities Now</span>
            <span className="text-lg">→</span>
          </button>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 pt-8">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <div className="slide-in-left">
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">ASHA Decision Dashboard</h1>
            <p className="text-slate-500 mt-2 font-medium">Empowering grassroots healthcare with AI-driven insights</p>
          </div>
          <button 
            onClick={handleGeneratePlan}
            className="group relative flex items-center gap-4 bg-gradient-to-br from-indigo-600 to-blue-700 text-white px-10 py-5 rounded-[2rem] font-black shadow-2xl shadow-indigo-200 hover:shadow-indigo-300 hover:scale-[1.02] transition-all overflow-hidden slide-in-right"
          >
            <div className="absolute inset-0 bg-white/10 group-hover:translate-x-full transition-transform duration-700"></div>
            <span className="text-2xl">📋</span>
            <div className="text-left">
              <span className="block text-xs text-indigo-100 font-bold uppercase tracking-widest mb-0.5">Decision Engine</span>
              <span className="text-lg">Generate Today's Visit Plan</span>
            </div>
          </button>
        </div>

        {/* Risk Overview Cards - Upgraded with Visuals */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-red-50/50 border border-red-100 hover:border-red-300 transition-all group relative overflow-hidden">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-red-50 rounded-full opacity-50 group-hover:scale-150 transition-transform"></div>
            <div className="flex justify-between items-start mb-6 relative">
              <div className="w-16 h-16 bg-red-100 rounded-3xl flex items-center justify-center text-red-600 text-3xl group-hover:rotate-12 transition-transform">🔴</div>
              <span className="text-red-700 font-black text-[10px] uppercase tracking-widest bg-red-50 px-4 py-1.5 rounded-full border border-red-100">Urgent</span>
            </div>
            <h3 className="text-5xl font-black text-slate-900 mb-2">{highRiskCount}</h3>
            <p className="text-slate-500 font-bold mb-4">High Risk Patients</p>
            {/* Progress Bar */}
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className="bg-red-500 h-full transition-all duration-1000" style={{ width: `${(highRiskCount / totalCount) * 100}%` }}></div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-amber-50/50 border border-amber-100 hover:border-amber-300 transition-all group relative overflow-hidden">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-amber-50 rounded-full opacity-50 group-hover:scale-150 transition-transform"></div>
            <div className="flex justify-between items-start mb-6 relative">
              <div className="w-16 h-16 bg-amber-100 rounded-3xl flex items-center justify-center text-amber-600 text-3xl group-hover:rotate-12 transition-transform">🟡</div>
              <span className="text-amber-700 font-black text-[10px] uppercase tracking-widest bg-amber-50 px-4 py-1.5 rounded-full border border-amber-100">Monitor</span>
            </div>
            <h3 className="text-5xl font-black text-slate-900 mb-2">{mediumRiskCount}</h3>
            <p className="text-slate-500 font-bold mb-4">Medium Risk Patients</p>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className="bg-amber-500 h-full transition-all duration-1000" style={{ width: `${(mediumRiskCount / totalCount) * 100}%` }}></div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-emerald-50/50 border border-emerald-100 hover:border-emerald-300 transition-all group relative overflow-hidden">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-emerald-50 rounded-full opacity-50 group-hover:scale-150 transition-transform"></div>
            <div className="flex justify-between items-start mb-6 relative">
              <div className="w-16 h-16 bg-emerald-100 rounded-3xl flex items-center justify-center text-emerald-600 text-3xl group-hover:rotate-12 transition-transform">🟢</div>
              <span className="text-emerald-700 font-black text-[10px] uppercase tracking-widest bg-emerald-50 px-4 py-1.5 rounded-full border border-emerald-100">Stable</span>
            </div>
            <h3 className="text-5xl font-black text-slate-900 mb-2">{lowRiskCount}</h3>
            <p className="text-slate-500 font-bold mb-4">Low Risk Patients</p>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div className="bg-emerald-500 h-full transition-all duration-1000" style={{ width: `${(lowRiskCount / totalCount) * 100}%` }}></div>
            </div>
          </div>
        </div>

        {/* Patient Table - Upgraded with Quick Actions and Reasons */}
        <div className="bg-white rounded-[3rem] shadow-2xl border border-slate-100 overflow-hidden mb-12">
          <div className="p-10 border-b border-slate-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">All Ward Beneficiaries</h2>
              <p className="text-slate-400 font-bold text-sm mt-1">Showing 1-5 of 42 patients</p>
            </div>
            <div className="flex gap-4 w-full md:w-auto">
              <div className="relative flex-1 md:flex-none">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
                <input 
                  type="text" 
                  placeholder="Search by name or ID..." 
                  className="pl-12 pr-6 py-3.5 bg-slate-50 border-none rounded-2xl text-sm font-bold focus:ring-4 focus:ring-indigo-100 outline-none w-full md:w-80 transition-all shadow-inner"
                />
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 text-slate-400 text-xs font-black uppercase tracking-[0.15em]">
                  <th className="px-10 py-6">Patient Identity</th>
                  <th className="px-10 py-6">Risk Status & Reasoning</th>
                  <th className="px-10 py-6">Clinical Metrics</th>
                  <th className="px-10 py-6">Last Engagement</th>
                  <th className="px-10 py-6 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {patients.map((p) => (
                  <tr key={p.id} className="hover:bg-indigo-50/20 transition-all group">
                    <td className="px-10 py-8">
                      <div className="flex items-center gap-5">
                        <div className="w-14 h-14 rounded-[1.25rem] bg-indigo-600 text-white flex items-center justify-center text-xl font-black shadow-lg shadow-indigo-100 group-hover:scale-110 transition-transform">
                          {p.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-black text-slate-900 text-lg">{p.name}</p>
                          <p className="text-xs text-slate-500 font-bold mt-0.5">{p.age} Yrs • <span className="text-indigo-600">{p.address}</span></p>
                        </div>
                      </div>
                    </td>
                    <td className="px-10 py-8 max-w-xs">
                      <div className="space-y-3">
                        <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border-2 inline-block ${getRiskBadgeClass(p.riskLevel)}`}>
                          {p.riskLevel}
                        </span>
                        <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                          <p className="text-[11px] font-bold text-slate-600 leading-relaxed italic">
                            <span className="text-indigo-500 not-italic mr-1">🧠 Reason:</span> "{p.reason}"
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-10 py-8">
                      <div className="flex flex-col gap-2">
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                          <span className="text-sm font-black text-slate-700">Hb: <span className={p.hb < 9 ? 'text-rose-600' : ''}>{p.hb} g/dL</span></span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                          <span className="text-sm font-black text-slate-700">BP: {p.bp}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-10 py-8">
                      <p className="text-sm text-slate-800 font-black">{p.lastVisit}</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase mt-1">Field Visit</p>
                    </td>
                    <td className="px-10 py-8">
                      <div className="flex items-center justify-center gap-3">
                        <button 
                          title="View Route"
                          onClick={() => navigate('/asha/route')}
                          className="p-3 bg-white text-slate-400 hover:text-indigo-600 border border-slate-100 rounded-2xl hover:shadow-xl hover:shadow-indigo-50 transition-all group/btn"
                        >
                          <span className="text-xl group-hover/btn:scale-125 transition-transform inline-block">📍</span>
                        </button>
                        <button 
                          title="View Reports"
                          className="p-3 bg-white text-slate-400 hover:text-indigo-600 border border-slate-100 rounded-2xl hover:shadow-xl hover:shadow-indigo-50 transition-all group/btn"
                        >
                          <span className="text-xl group-hover/btn:scale-125 transition-transform inline-block">📄</span>
                        </button>
                        <button 
                          onClick={() => navigate(`/asha/patient/${p.id}`)}
                          className="p-3 bg-indigo-600 text-white rounded-2xl shadow-lg shadow-indigo-100 hover:scale-110 transition-all active:scale-95"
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
        <div className="bg-amber-50 border-2 border-amber-200 rounded-[2.5rem] p-8 mb-12 flex flex-col md:flex-row items-center justify-between gap-6 slide-up">
          <div className="flex items-center gap-6 text-center md:text-left">
            <div className="w-16 h-16 bg-amber-400 text-white rounded-3xl flex items-center justify-center text-3xl shadow-xl shadow-amber-200">⚠️</div>
            <div>
              <h4 className="text-xl font-black text-amber-900 uppercase tracking-tight">Missed Visit Escalation Alert</h4>
              <p className="text-amber-800 font-bold text-sm mt-1">1 High-risk patient (Lakshmi Devi) has not been visited in 48 hours. Please prioritize.</p>
            </div>
          </div>
          <button className="bg-amber-900 text-white px-8 py-4 rounded-2xl font-black shadow-xl hover:bg-black transition-all whitespace-nowrap">
            Schedule Urgent Visit Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ASHADashboard;

