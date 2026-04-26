import React, { useState } from 'react';
import axios from 'axios';
import { useLanguage } from '../i18n/LanguageContext';

export default function MotherDashboard() {
  const { t } = useLanguage();
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleRegister = async () => {
    if (!phone) {
      alert(t('enterPhoneNumber'));
      return;
    }
    setLoading(true);
    try {
      const response = await axios.post('http://127.0.0.1:8000/make-call', { phone });
      if (response.data.success) {
        setMessage(response.data.message || `📞 ${t('receiveCallShortly')}`);
      } else {
        alert(`${t('error')}: ${response.data.detail || 'Failed to initiate call'}`);
      }
    } catch (error) {
      console.error('Call Error:', error);
      alert(t('callFailedMsg'));
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] pb-20 font-sans antialiased animate-in fade-in duration-500">
      {/* Background Decorative Elements */}
      <div className="fixed top-0 right-0 -z-10 opacity-10">
        <div className="w-[40rem] h-[40rem] bg-rose-200 rounded-full blur-[100px] -mr-40 -mt-40"></div>
      </div>
      <div className="fixed bottom-0 left-0 -z-10 opacity-10">
        <div className="w-[30rem] h-[30rem] bg-indigo-200 rounded-full blur-[100px] -ml-40 -mb-40"></div>
      </div>

      <div className="max-w-4xl mx-auto px-6 pt-16">
        <header className="mb-12 text-center lg:text-left">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-rose-50 border border-rose-100 rounded-full text-rose-600 font-black text-[10px] uppercase tracking-widest mb-4">
            <span className="w-2 h-2 bg-rose-500 rounded-full animate-ping"></span>
            {t('maternalHub')}
          </div>
          <h1 className="text-5xl lg:text-6xl font-black text-slate-900 tracking-tighter leading-none mb-4">
             {t('welcomeToMediNest')}
          </h1>
          <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">
            {t('startJourney')}
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Health Summary Section */}
          <div className="lg:col-span-2 space-y-10">
             <div className="bg-white rounded-[3rem] shadow-2xl shadow-slate-200/50 p-10 border-2 border-white relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:scale-125 transition-transform duration-700">
                 <span className="text-8xl">🩺</span>
               </div>
               
               <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-8 flex items-center gap-4">
                 <div className="w-10 h-10 bg-rose-100 text-rose-600 rounded-xl flex items-center justify-center text-xl">🏠</div>
                 {t('yourHealthSummary')}
               </h2>

               <div className="space-y-6">
                 <div className="bg-emerald-50/50 p-8 rounded-[2rem] border-2 border-emerald-100/50 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-black text-emerald-600 uppercase tracking-widest mb-1">{t('hemoglobin')}</p>
                      <p className="text-3xl font-black text-emerald-900 leading-none">11.2 <span className="text-sm font-bold opacity-60">g/dL</span></p>
                    </div>
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-2xl shadow-xl shadow-emerald-100">🌿</div>
                 </div>

                 <div className="bg-blue-50/50 p-8 rounded-[2rem] border-2 border-blue-100/50 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">{t('bloodPressure')}</p>
                      <p className="text-3xl font-black text-blue-900 leading-none">120/80</p>
                    </div>
                    <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-2xl shadow-xl shadow-blue-100">💓</div>
                 </div>
               </div>

               <div className="mt-10 pt-8 border-t border-slate-50 flex items-center justify-between">
                 <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{t('pregnancyRiskLevel')}</span>
                 <span className="px-6 py-2 bg-emerald-500 text-white rounded-full text-[10px] font-black uppercase tracking-widest shadow-xl shadow-emerald-200">
                   {t('lowRisk')}
                 </span>
               </div>
             </div>

             {/* Quick Tip */}
             <div className="bg-slate-900 text-white rounded-[2.5rem] p-8 relative overflow-hidden shadow-2xl">
                <div className="absolute -right-4 -top-4 w-24 h-24 bg-white/5 rounded-full blur-2xl"></div>
                <h4 className="text-blue-400 font-black text-[10px] uppercase tracking-[0.2em] mb-2">💡 {t('todaysNutritionTip')}</h4>
                <p className="text-sm font-medium text-slate-300 leading-relaxed italic">
                  "Include more drumstick leaves (Moringa) and jaggery in your diet to naturally boost your hemoglobin levels."
                </p>
             </div>
          </div>

          {/* AI Voice Registration Section */}
          <div className="lg:col-span-3">
             <div className="bg-white rounded-[4rem] shadow-2xl shadow-indigo-100/50 p-12 lg:p-16 border-2 border-white relative h-full flex flex-col justify-between group overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                
                <div className="relative z-10">
                  <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-[2rem] flex items-center justify-center text-4xl mb-8 shadow-inner group-hover:rotate-12 transition-transform duration-700">🤖</div>
                  
                  <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter mb-4 leading-none">
                    {t('automatedRegistration')}
                  </h2>
                  <p className="text-slate-500 font-bold text-sm leading-relaxed mb-12">
                    {t('registerViaAI')}
                  </p>

                  <div className="space-y-8">
                    <div className="relative group/input">
                      <label className="absolute -top-3 left-6 px-3 bg-white text-[10px] font-black text-indigo-500 uppercase tracking-widest z-10 transition-all group-focus-within/input:text-rose-500">
                        {t('phoneNumber')}
                      </label>
                      <input
                        type="tel"
                        placeholder="+91 XXXXX XXXXX"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-8 py-6 rounded-3xl border-4 border-slate-50 bg-slate-50/50 font-black text-xl tracking-tight focus:border-indigo-100 focus:bg-white outline-none transition-all placeholder:opacity-50"
                      />
                    </div>

                    <button
                      onClick={handleRegister}
                      disabled={loading}
                      className={`group/btn w-full py-8 rounded-[2.5rem] font-black text-sm uppercase tracking-widest shadow-2xl transform transition-all active:scale-95 flex items-center justify-center gap-4 overflow-hidden relative ${
                        loading ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-slate-900 text-white hover:bg-black hover:shadow-indigo-200'
                      }`}
                    >
                      <div className="absolute inset-0 bg-white/10 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700"></div>
                      {loading ? (
                        <>
                          <div className="w-6 h-6 border-4 border-slate-300 border-t-indigo-600 rounded-full animate-spin"></div>
                          <span>{t('processing')}</span>
                        </>
                      ) : (
                        <>
                          <span className="text-2xl">📞</span>
                          <span>{t('registerViaCall')}</span>
                          <span className="text-xl group-hover/btn:translate-x-2 transition-transform">➔</span>
                        </>
                      )}
                    </button>

                    {message && (
                      <div className="p-6 bg-indigo-50 border-2 border-indigo-100 text-indigo-900 rounded-[2rem] text-sm font-black uppercase tracking-tight text-center animate-bounce shadow-xl shadow-indigo-100/50">
                        {message}
                      </div>
                    )}
                  </div>
                </div>

                <div className="relative z-10 mt-12 pt-8 border-t border-slate-50 flex items-center gap-4">
                   <div className="w-3 h-3 bg-indigo-500 rounded-full animate-ping"></div>
                   <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">
                     {t('aiAssistantAvailable')}
                   </p>
                </div>
             </div>
          </div>
        </div>
        {/* 4. PREMIUM ACTION BOX (From Image 1) */}
        <div className="mt-16 bg-[#1a1c3d] rounded-[3.5rem] p-8 lg:p-12 shadow-2xl relative overflow-hidden group">
           {/* Background subtle glow */}
           <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
           
           <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">
              <div className="flex items-center gap-8">
                 <div className="w-24 h-24 bg-white/5 rounded-[2rem] border border-white/10 flex items-center justify-center p-4">
                    <img src="https://cdn-icons-png.flaticon.com/512/854/854878.png" className="w-full grayscale brightness-200 opacity-80" alt="map" />
                 </div>
                 <div>
                    <p className="text-indigo-400 font-black text-[10px] uppercase tracking-[0.4em] mb-2">{t('dailyGoal')}</p>
                    <h3 className="text-5xl lg:text-6xl font-black text-white tracking-tighter leading-none mb-2">
                       4 Hours <span className="text-indigo-500">30 Mins</span>
                    </h3>
                    <p className="text-white/40 font-black text-[10px] uppercase tracking-widest">{t('distance')}: 11.6 KM</p>
                 </div>
              </div>

              <div className="flex flex-wrap justify-center gap-4">
                 <button className="bg-white text-[#1a1c3d] px-10 py-6 rounded-[2rem] font-black text-sm uppercase tracking-widest flex items-center gap-3 shadow-xl hover:scale-105 transition-all active:scale-95">
                    📅 {t('bookAppointment')}
                 </button>
                 <button className="bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 px-10 py-6 rounded-[2rem] font-black text-sm uppercase tracking-widest hover:bg-indigo-600/30 transition-all">
                    {t('liveDecisionNavigator')}
                 </button>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
