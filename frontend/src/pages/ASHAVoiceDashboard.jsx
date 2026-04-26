import React, { useState, useEffect } from 'react';
import axios from 'axios';

import { useLanguage } from '../i18n/LanguageContext';

export default function ASHAVoiceDashboard() {
  const { t } = useLanguage();
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPatients = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:8000/patients');
      if (response.data.success) {
        setPatients(response.data.patients);
      }
    } catch (error) {
      console.error('Error fetching patients:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients();
    const interval = setInterval(fetchPatients, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">👩‍⚕️ ASHA Worker Dashboard</h1>
            <p className="text-gray-500 mt-1">Real-time Maternal AI Registration Log</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-full text-sm font-bold border border-green-100">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            Live Updates (5s)
          </div>
        </div>

        {/* TOP UI: HEALTH SUMMARY & REGISTRATION (Merged from Mother Dashboard) */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Health Summary Card */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <h2 className="text-lg font-bold text-gray-800 mb-6 border-b pb-2">Your Health Summary</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-green-50 p-4 rounded-xl text-center border border-green-100">
                <p className="text-[10px] text-green-600 font-black uppercase tracking-tighter">Hemoglobin</p>
                <p className="text-2xl font-black text-green-800">11.2 <span className="text-xs">g/dL</span></p>
              </div>
              <div className="bg-blue-50 p-4 rounded-xl text-center border border-blue-100">
                <p className="text-[10px] text-blue-600 font-black uppercase tracking-tighter">Blood Pressure</p>
                <p className="text-2xl font-black text-blue-800">120/80</p>
              </div>
            </div>
            <div className="mt-6 flex items-center justify-between">
              <span className="text-xs text-gray-400 font-bold uppercase">Pregnancy Risk Level:</span>
              <span className="px-4 py-1 bg-green-100 text-green-700 rounded-full text-[10px] font-black uppercase">
                Low Risk
              </span>
            </div>
          </div>

          {/* Live Visit Schedule Card (Replaced Registration) */}
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 flex flex-col justify-between">
             <div>
               <div className="flex justify-between items-start mb-2">
                  <h2 className="text-xl font-black text-gray-900 uppercase tracking-tight">📅 {t('liveVisitSchedule')}</h2>
                  <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-[10px] font-black uppercase">Auto-Optimized</span>
               </div>
               <p className="text-xs text-gray-500 mb-6">Upcoming visits based on priority and clinical urgency</p>
               
               <div className="space-y-4">
                 <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-indigo-200 transition-all cursor-pointer">
                   <div className="flex items-center gap-4">
                     <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm font-black text-indigo-600">09:30</div>
                     <div>
                       <p className="text-sm font-black text-gray-800">Radha K.</p>
                       <p className="text-[10px] text-gray-400 font-bold uppercase">Routine Checkup</p>
                     </div>
                   </div>
                   <div className="text-emerald-500 font-black text-[10px]">VERIFIED ✓</div>
                 </div>

                 <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-indigo-200 transition-all cursor-pointer">
                   <div className="flex items-center gap-4">
                     <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-sm font-black text-rose-600">11:00</div>
                     <div>
                       <p className="text-sm font-black text-gray-800">Pooja Sharma</p>
                       <p className="text-[10px] text-gray-400 font-bold uppercase">Urgent Assessment</p>
                     </div>
                   </div>
                   <div className="text-rose-500 font-black text-[10px]">PRIORITY 🚨</div>
                 </div>
               </div>
             </div>

             <div className="mt-8">
               <button className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all">
                 {t('generateVisitPlan')}
               </button>
             </div>
          </div>
        </div>

        {/* BOTTOM UI: PATIENT LOG TABLE */}
        <div className="bg-white rounded-[3rem] shadow-2xl shadow-slate-200/50 overflow-hidden border-2 border-white">
          <div className="p-8 border-b border-slate-50 flex items-center justify-between">
             <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">📝 {t('registrationLog')}</h3>
             <button className="text-[10px] font-black text-indigo-500 uppercase tracking-widest bg-indigo-50 px-4 py-2 rounded-full hover:bg-indigo-100 transition-all">
                Export Data
             </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{t('patientIdentity')}</th>
                  <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{t('clinicalSummary')}</th>
                  <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{t('reportedSymptoms')}</th>
                  <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{t('registrationDate')}</th>
                  <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] text-right">{t('status')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {loading && patients.length === 0 ? (
                  <tr>
                     <td colSpan="5" className="px-10 py-20 text-center text-slate-300 font-bold italic tracking-wide">
                        <div className="w-12 h-12 border-4 border-slate-100 border-t-indigo-500 rounded-full animate-spin mx-auto mb-4"></div>
                        {t('loadingPatientData')}
                     </td>
                  </tr>
                ) : patients.length === 0 ? (
                  <tr>
                     <td colSpan="5" className="px-10 py-20 text-center text-slate-300 font-bold italic tracking-wide">
                        {t('noRegistrationsYet')}
                     </td>
                  </tr>
                ) : (
                  patients.map((p) => (
                    <tr key={p.id} className="group hover:bg-indigo-50/30 transition-all cursor-pointer">
                      <td className="px-10 py-8">
                         <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-slate-100 text-slate-500 rounded-2xl flex items-center justify-center text-xl font-black group-hover:bg-white group-hover:text-indigo-600 transition-all">
                               {p.name ? p.name.charAt(0) : '?'}
                            </div>
                            <div>
                               <p className="text-lg font-black text-slate-900 leading-none mb-1">{p.name || 'Unknown'}</p>
                               <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">ID: #RE-{p.id}</p>
                            </div>
                         </div>
                      </td>
                      <td className="px-10 py-8">
                        <div className="flex items-center gap-2">
                           <span className="w-2 h-2 bg-indigo-500 rounded-full"></span>
                           <span className="text-sm font-black text-indigo-900 border-b-2 border-indigo-100">
                             {p.months} {t('months')}
                           </span>
                        </div>
                      </td>
                      <td className="px-10 py-8">
                        <p className="text-sm text-slate-500 font-bold italic line-clamp-1 group-hover:line-clamp-none transition-all">
                          "{p.symptoms || t('noneReported')}"
                        </p>
                      </td>
                      <td className="px-10 py-8">
                        <p className="text-xs text-slate-400 font-black uppercase tracking-tight">
                           {new Date(p.created_at).toLocaleDateString()}
                           <span className="block opacity-50">{new Date(p.created_at).toLocaleTimeString()}</span>
                        </p>
                      </td>
                      <td className="px-10 py-8 text-right">
                         <span className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-full text-[10px] font-black uppercase tracking-widest border border-emerald-100 shadow-sm">
                           <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
                           AI {t('verified')}
                         </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Info stats */}
        <div className="grid grid-cols-3 gap-6 mt-8">
           <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-green-500">
             <p className="text-xs font-bold text-gray-400 uppercase">Total Voice registrations</p>
             <p className="text-3xl font-black text-gray-900 mt-1">{patients.length}</p>
           </div>
           <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-blue-500">
             <p className="text-xs font-bold text-gray-400 uppercase">Pending Review</p>
             <p className="text-3xl font-black text-gray-900 mt-1">{patients.filter(p => p.symptoms && p.symptoms.length > 3).length}</p>
           </div>
           <div className="bg-white p-6 rounded-2xl shadow-md border-l-4 border-purple-500">
             <p className="text-xs font-bold text-gray-400 uppercase">System Uptime</p>
             <p className="text-3xl font-black text-gray-900 mt-1">99.9%</p>
           </div>
        </div>
      </div>
    </div>
  );
}
