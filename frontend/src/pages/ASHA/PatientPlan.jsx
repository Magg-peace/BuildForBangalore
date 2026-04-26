import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { generateDailyPlan } from '../../utils/planGenerator';
import { getRiskBadgeClass } from '../../utils/riskEngine';

const PatientPlan = () => {
  const navigate = useNavigate();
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
      alert('📅 Successfully synced 4 visits to your Google Calendar and notified caregivers!');
    }, 2000);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white overflow-hidden">
        <div className="relative">
          <div className="w-40 h-40 border-8 border-indigo-50 border-t-indigo-600 rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-4xl animate-bounce">🧠</span>
          </div>
          <div className="mt-12 text-center">
            <p className="text-2xl font-black text-slate-900 animate-pulse tracking-tight">Optimizing Field Operations...</p>
            <p className="text-slate-400 font-bold mt-2 uppercase tracking-widest text-xs">Analyzing traffic • Risk Prioritization</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-12 animate-in fade-in duration-500">
      <div className="max-w-4xl mx-auto px-4 pt-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div className="flex items-center gap-6">
            <button onClick={() => navigate('/asha/dashboard')} className="p-4 bg-white shadow-xl border border-slate-100 rounded-3xl hover:bg-slate-50 transition-all hover:scale-110">
              <span className="text-2xl font-bold">←</span>
            </button>
            <div>
              <h1 className="text-4xl font-black text-slate-900 tracking-tight">Today's AI Visit Plan</h1>
              <p className="text-slate-500 font-bold mt-1 uppercase tracking-widest text-xs"> ward 12 • Bangalore urban</p>
            </div>
          </div>
          <div className="bg-emerald-50 border-2 border-emerald-100 px-6 py-3 rounded-[2rem] flex items-center gap-3 shadow-lg shadow-emerald-50">
            <div className="w-3 h-3 bg-emerald-500 rounded-full animate-ping"></div>
            <span className="text-emerald-800 font-black text-sm">Traffic Optimized: 1.5 Hrs Saved</span>
          </div>
        </div>

        {/* Action Bar - Upgraded with Calendar Sync */}
        <div className="bg-gradient-to-br from-slate-900 to-indigo-900 text-white p-10 rounded-[3.5rem] shadow-2xl mb-12 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl group-hover:scale-110 transition-transform"></div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 relative">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 bg-white/10 rounded-[2rem] flex items-center justify-center text-5xl shadow-inner group-hover:rotate-6 transition-transform">🗺️</div>
              <div>
                <p className="text-indigo-200 text-xs font-black uppercase tracking-[0.2em] mb-1">Field Operation Summary</p>
                <p className="text-4xl font-black">4 Hours <span className="text-indigo-400">30 Mins</span></p>
                <p className="text-indigo-300 font-bold text-sm mt-1">Total Distance: 11.6 km</p>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
              <button 
                onClick={handleCalendarSync}
                disabled={syncStatus === 'done'}
                className={`flex-1 sm:flex-none px-8 py-4 rounded-2xl font-black shadow-xl transition-all flex items-center justify-center gap-3 ${
                  syncStatus === 'done' 
                  ? 'bg-emerald-500 text-white cursor-default' 
                  : 'bg-white text-indigo-900 hover:bg-indigo-50 hover:scale-105'
                }`}
              >
                <span>{syncStatus === 'done' ? '📅 Synced' : syncStatus === 'syncing' ? '⌛ Syncing...' : '📅 Sync to Calendar'}</span>
              </button>
              <button 
                onClick={() => navigate('/asha/route')}
                className="flex-1 sm:flex-none bg-indigo-500 text-white px-10 py-4 rounded-2xl font-black shadow-xl shadow-indigo-900/40 hover:bg-indigo-400 hover:scale-105 transition-all flex items-center justify-center gap-3"
              >
                <span>Launch Field Navigator</span>
                <span className="text-xl">➔</span>
              </button>
            </div>
          </div>
        </div>

        {/* Timeline/List with Step Numbers and Travel Time */}
        <div className="relative">
          <div className="absolute left-10 top-0 bottom-0 w-1.5 bg-slate-100 rounded-full hidden md:block"></div>

          <div className="space-y-10">
            {plan.map((patient, index) => (
              <div key={patient.id} className="relative">
                {/* Travel Time Segment */}
                {index > 0 && (
                  <div className="hidden md:flex absolute -top-10 left-10 -translate-x-1/2 w-40 flex-col items-center gap-1 z-0">
                    <div className="bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100 flex items-center gap-2">
                      <span className="text-xs">🚗</span>
                      <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">{patient.travelTime} travel</span>
                    </div>
                  </div>
                )}

                <div className="relative flex flex-col md:flex-row gap-8 group animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  {/* Step Order Marker */}
                  <div className="hidden md:flex absolute left-10 -translate-x-1/2 w-12 h-12 bg-white border-4 border-slate-100 rounded-2xl items-center justify-center z-10 group-hover:border-indigo-500 group-hover:scale-110 transition-all shadow-lg font-black text-slate-500 group-hover:text-indigo-600">
                    {index + 1}
                  </div>

                  <div className="flex-1 bg-white p-10 rounded-[3rem] shadow-xl shadow-slate-100/50 border border-slate-100 ml-0 md:ml-16 hover:shadow-2xl hover:shadow-indigo-50 transition-all group/card border-l-8 border-l-transparent hover:border-l-indigo-500">
                    <div className="flex flex-col md:flex-row justify-between items-start mb-8 gap-6">
                      <div className="flex items-center gap-6">
                        <div className={`w-20 h-20 rounded-[2rem] flex items-center justify-center text-3xl font-black shadow-lg ${
                          patient.riskLevel === 'HIGH' ? 'bg-red-50 text-red-600 shadow-red-50' : 
                          patient.riskLevel === 'MEDIUM' ? 'bg-amber-50 text-amber-600 shadow-amber-50' : 'bg-emerald-50 text-emerald-600 shadow-emerald-50'
                        }`}>
                          {patient.name.charAt(0)}
                        </div>
                        <div>
                          <div className="flex items-center gap-4 flex-wrap">
                            <h3 className="text-3xl font-black text-slate-900 tracking-tight">{patient.name}</h3>
                            <span className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest border-2 ${getRiskBadgeClass(patient.riskLevel)}`}>
                              {patient.riskLevel}
                            </span>
                          </div>
                          <p className="text-slate-400 font-bold text-sm mt-1.5 flex items-center gap-2">
                            <span className="text-indigo-500">📍</span> {patient.address} • {patient.distance} km away
                          </p>
                        </div>
                      </div>
                      <div className="text-right bg-slate-50 px-6 py-3 rounded-2xl border border-slate-100">
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Window Slot</p>
                        <p className="text-2xl font-black text-slate-800">{9 + index}:30 <span className="text-sm font-bold text-slate-400">AM</span></p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 py-8 border-y border-slate-50">
                      <div>
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1.5">Hb Level</p>
                        <p className={`text-xl font-black ${patient.hb < 9 ? 'text-red-600' : 'text-slate-800'}`}>{patient.hb} <span className="text-sm font-bold text-slate-400">g/dL</span></p>
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1.5">Blood Pressure</p>
                        <p className="text-xl font-black text-slate-800">{patient.bp}</p>
                      </div>
                      <div className="col-span-2 bg-indigo-50/30 p-4 rounded-2xl border border-indigo-50">
                        <p className="text-[10px] text-indigo-400 font-black uppercase tracking-widest mb-1.5">AI Decision Reasoning</p>
                        <p className="text-sm font-bold text-indigo-900 leading-relaxed italic">
                          "{patient.riskLevel === 'HIGH' ? 'Critical anemia risk detected. High BP suggests potential preeclampsia. Immediate counseling required.' : 
                           patient.riskLevel === 'MEDIUM' ? 'Monitor hemoglobin levels. Dietary supplements adherence check needed.' : 
                           'Routine wellness check for stable recovery.'}"
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4 mt-8">
                      <button className="flex-[2] bg-slate-900 text-white py-5 rounded-2xl font-black text-lg hover:bg-black hover:scale-[1.02] transition-all shadow-xl shadow-slate-200">Start Digital Visit</button>
                      <a href={`tel:123`} className="flex-1 px-8 py-5 bg-indigo-50 text-indigo-600 rounded-2xl font-black text-lg hover:bg-indigo-100 transition-all flex items-center justify-center gap-3">
                        <span>📞</span>
                        <span className="hidden sm:inline">Call</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientPlan;
