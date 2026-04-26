import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';

export default function LandingPage() {
  const { t, language, changeLanguage } = useLanguage();
  const navigate = useNavigate();

  const features = [
    {
      icon: '🏥',
      title: t('smartHospitalFinder'),
      description: t('smartHospitalFinderDesc')
    },
    {
      icon: '🤖',
      title: t('aiHealthChatbot'),
      description: t('aiHealthChatbotDesc')
    },
    {
      icon: '💊',
      title: t('medicineSafety'),
      description: t('medicineSafetyDesc')
    },
    {
      icon: '📊',
      title: t('reportAnalysis'),
      description: t('reportAnalysisDesc')
    },
    {
      icon: '💰',
      title: t('governmentSchemes'),
      description: t('governmentSchemesDesc')
    },
    {
      icon: '👩‍⚕️',
      title: t('ashaWorkerSupport'),
      description: t('ashaWorkerSupportDesc')
    }
  ];

  const stats = [
    { number: '12+', label: t('topHospitals'), icon: '🏥' },
    { number: '100+', label: t('aiQAPairs'), icon: '🤖' },
    { number: '10+', label: t('govSchemesStat'), icon: '💰' },
    { number: '24/7', label: t('smartSupport'), icon: '🆘' }
  ];

  const testimonials = [
    {
      name: t('priyaName'),
      role: t('priyaRole'),
      image: '👩‍🦰',
      quote: t('priyaQuote')
    },
    {
      name: t('rajeshName'),
      role: t('rajeshRole'),
      image: '👨‍⚕️',
      quote: t('rajeshQuote')
    },
    {
      name: t('ashaName'),
      role: t('ashaRole'),
      image: '👩‍⚕️',
      quote: t('ashaQuote')
    }
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] font-sans">
      {/* Background floaters */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-20 left-10 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-32 right-20 w-96 h-96 bg-indigo-100/50 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-2xl z-50 border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <div className="flex items-center space-x-3 group">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-xl shadow-blue-100 group-hover:rotate-12 transition-all">
              ⚕️
            </div>
            <span className="text-2xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent uppercase tracking-tighter">
              MediNest
            </span>
          </div>
          
          <div className="flex space-x-6 items-center">
            {/* Language Toggle */}
            <div className="relative group">
              <select
                value={language}
                onChange={(e) => changeLanguage(e.target.value)}
                className="appearance-none px-6 py-3 bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-900 rounded-2xl border-2 border-slate-100 focus:border-blue-500 outline-none cursor-pointer hover:bg-white transition-all shadow-sm"
              >
                <option value="en">English</option>
                <option value="kn">ಕನ್ನಡ</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">▼</div>
            </div>

            <button
              onClick={() => navigate('/login')}
              className="px-6 py-3 text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-blue-600 transition-all"
            >
              {t('signIn')}
            </button>
            <button
              onClick={() => navigate('/signup')}
              className="px-8 py-3 bg-slate-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] shadow-2xl hover:bg-black hover:scale-105 transition-all active:scale-95 flex items-center gap-3"
            >
              <span>{t('startFreeToday')}</span>
              <span className="text-xl">→</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-48 pb-32 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            {/* Left Side */}
            <div className="space-y-10 animate-slide-in-left">
              <div>
                <div className="inline-flex items-center gap-3 mb-8 px-6 py-2.5 bg-blue-50 rounded-full border border-blue-100">
                  <span className="text-xl animate-bounce">🇮🇳</span>
                  <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">{t('governmentApprovedAI')}</span>
                </div>
                <h1 className="text-7xl md:text-8xl font-black text-slate-900 leading-[0.9] tracking-tighter mb-8">
                  {t('yourSmartHealthcareCompanion')}
                </h1>
                <p className="text-lg text-slate-500 font-bold max-w-lg leading-relaxed uppercase tracking-tight">
                  {t('smartSolutionsDesc')}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-6">
                <button
                  onClick={() => navigate('/signup')}
                  className="px-10 py-6 bg-blue-600 text-white rounded-[2rem] font-black text-sm uppercase tracking-[0.2em] shadow-2xl shadow-blue-200 hover:bg-blue-700 hover:scale-105 transition-all active:scale-95 flex items-center justify-center gap-4 group"
                >
                  <span>{t('startFreeTrial')}</span>
                  <span className="text-2xl group-hover:translate-x-2 transition-transform">→</span>
                </button>
                <button
                  onClick={() => navigate('/login')}
                  className="px-10 py-6 bg-white text-slate-900 rounded-[2rem] font-black text-sm uppercase tracking-[0.2em] border-2 border-slate-100 shadow-xl hover:bg-slate-50 transition-all active:scale-95"
                >
                  {t('signIn')}
                </button>
              </div>

              {/* Trust Signals */}
              <div className="flex items-center gap-8 pt-8">
                <div className="flex -space-x-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-14 h-14 rounded-2xl bg-white p-1 shadow-lg">
                      <div className={`w-full h-full rounded-xl bg-gradient-to-br ${i === 1 ? 'from-blue-400 to-blue-600' : i === 2 ? 'from-rose-400 to-rose-600' : 'from-indigo-400 to-indigo-600'} flex items-center justify-center text-2xl shadow-inner`}>
                        {i === 1 ? '👩' : i === 2 ? '👩‍⚕️' : '👨‍⚕️'}
                      </div>
                    </div>
                  ))}
                </div>
                <div>
                  <p className="font-black text-slate-900 text-lg uppercase tracking-tight">{t('trustUsersCount')}</p>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{t('mothersAndWorkers')}</p>
                </div>
              </div>
            </div>

            {/* Right Side - Premium Card */}
            <div className="relative hidden lg:block animate-slide-in-right">
              <div className="absolute inset-0 bg-blue-600/20 rounded-[4rem] rotate-6 scale-95 blur-2xl"></div>
              <div className="relative bg-white rounded-[4rem] p-20 text-center shadow-2xl border-2 border-slate-50 overflow-hidden">
                <div className="absolute right-0 top-0 w-64 h-64 bg-slate-50 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                <div className="relative z-10">
                  <div className="w-24 h-24 bg-blue-50 rounded-[2rem] flex items-center justify-center text-6xl mx-auto mb-10 shadow-inner group-hover:rotate-12 transition-transform">🏥</div>
                  <h3 className="text-4xl font-black text-slate-900 uppercase tracking-tighter mb-4">{t('healthcareEvolved')}</h3>
                  <p className="text-slate-400 font-bold uppercase tracking-widest text-xs leading-loose max-w-sm mx-auto">{t('smartSolutionsDesc')}</p>
                  <div className="mt-12 flex justify-center gap-6 text-4xl">
                    <span className="animate-bounce" style={{ animationDuration: '3s' }}>💊</span>
                    <span className="animate-bounce" style={{ animationDuration: '2.5s', animationDelay: '0.2s' }}>🩺</span>
                    <span className="animate-bounce" style={{ animationDuration: '3.5s', animationDelay: '0.4s' }}>👶</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-6 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-600 rounded-full blur-[120px]"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-4 gap-12">
            {stats.map((stat, i) => (
              <div 
                key={i} 
                className="text-center group"
              >
                <div className="text-5xl mb-6 group-hover:scale-125 transition-transform">{stat.icon}</div>
                <div className="text-6xl font-black text-white mb-3 tracking-tighter">
                  {stat.number}
                </div>
                <p className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24 animate-slide-up">
            <h2 className="text-6xl md:text-7xl font-black text-slate-900 uppercase tracking-tighter mb-8 leading-[0.9]">
              {t('everythingYouNeed')}
            </h2>
            <p className="text-lg text-slate-400 font-bold uppercase tracking-widest max-w-2xl mx-auto">
              {t('everythingYouNeedDesc')}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10 stagger-children">
            {features.map((feature, i) => (
              <div 
                key={i} 
                className="bg-slate-50 rounded-[3rem] p-12 border-2 border-slate-50 hover:border-blue-100 hover:bg-white hover:shadow-2xl transition-all duration-500 group"
              >
                <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center text-5xl mb-10 shadow-sm group-hover:scale-110 group-hover:rotate-6 transition-all">{feature.icon}</div>
                <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight mb-4">{feature.title}</h3>
                <p className="text-slate-500 font-bold text-sm leading-relaxed uppercase tracking-tight mb-8">{feature.description}</p>
                <div className="flex items-center gap-3 text-blue-600 font-black text-[10px] uppercase tracking-widest group-hover:translate-x-3 transition-transform">
                  <span>{t('explore')}</span>
                  <span className="text-xl">→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-32 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div className="animate-slide-in-left">
              <h2 className="text-6xl font-black text-slate-900 uppercase tracking-tighter mb-12 leading-[0.9]">
                {t('whyChooseMediNest')}
              </h2>
              <div className="space-y-10">
                {[
                  { icon: '🔒', title: t('bankLevelSecurity'), desc: t('securityDesc') },
                  { icon: '🤖', title: t('aiPoweredInsights'), desc: t('aiInsightsDesc')},
                  { icon: '📱', title: t('availableEverywhere'), desc: t('accessEverywhereDesc') },
                  { icon: '🏥', title: t('officialData'), desc: t('officialDataDesc') }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 group">
                    <div className="w-16 h-16 bg-white rounded-2xl flex-shrink-0 flex items-center justify-center text-3xl shadow-sm group-hover:scale-110 transition-all">{item.icon}</div>
                    <div>
                      <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight mb-2">{item.title}</h3>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-loose">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative hidden lg:block animate-slide-in-right">
              <div className="bg-slate-900 rounded-[4rem] p-16 text-center shadow-2xl relative overflow-hidden">
                <div className="absolute right-0 top-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                <div className="text-8xl mb-10">✨</div>
                <h3 className="text-4xl font-black text-white uppercase tracking-tighter mb-4">{t('trustedBy50k')}</h3>
                <p className="text-blue-400 font-black uppercase tracking-[0.2em] text-[10px]">{t('professionalsAndMothers')}</p>
                <div className="mt-16 grid grid-cols-3 gap-6">
                  {[
                    { icon: '👩‍⚕️', label: t('doctors') },
                    { icon: '👩‍🦰', label: t('mothers') },
                    { icon: '👩‍⚕️', label: t('ashaWorkers') }
                  ].map((stat, i) => (
                    <div key={i} className="text-center p-4 bg-white/5 rounded-2xl">
                      <div className="text-3xl mb-2">{stat.icon}</div>
                      <p className="text-[10px] font-black text-white uppercase tracking-widest">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-6xl font-black text-slate-900 uppercase tracking-tighter mb-4">{t('lovedByUsers')}</h2>
            <div className="flex justify-center gap-4 text-3xl">
              <span>⭐</span><span>⭐</span><span>⭐</span><span>⭐</span><span>⭐</span>
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-10">
            {testimonials.map((testimonial, i) => (
              <div 
                key={i} 
                className="bg-slate-50 rounded-[3rem] p-12 border-2 border-slate-50 hover:border-indigo-100 transition-all group"
              >
                <div className="flex items-center gap-6 mb-10">
                  <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center text-5xl shadow-sm group-hover:scale-110 transition-all">{testimonial.image}</div>
                  <div>
                    <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">{testimonial.name}</h3>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-slate-600 font-black text-sm uppercase leading-relaxed tracking-tight italic">"{testimonial.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="relative bg-slate-900 rounded-[4rem] p-20 text-center text-white shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] overflow-hidden group">
            <div className="absolute right-0 top-0 w-96 h-96 bg-blue-600/20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
            <div className="absolute left-0 bottom-0 w-96 h-96 bg-indigo-600/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
            
            <div className="relative z-10">
              <div className="text-7xl mb-10 group-hover:scale-125 transition-transform duration-700">🚀</div>
              <h2 className="text-6xl font-black uppercase tracking-tighter mb-6 leading-[0.9]">{t('readyToTransform')}</h2>
              <p className="text-blue-400 font-black uppercase tracking-[0.2em] text-xs mb-16">
                {t('joinThousands')}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
                <button
                  onClick={() => navigate('/signup')}
                  className="px-12 py-6 bg-white text-slate-900 rounded-[2rem] font-black text-sm uppercase tracking-[0.2em] hover:scale-105 transition-all active:scale-95 shadow-2xl"
                >
                  {t('startFreeToday')}
                </button>
                <button
                  onClick={() => navigate('/login')}
                  className="px-12 py-6 border-2 border-white/20 text-white rounded-[2rem] font-black text-sm uppercase tracking-[0.2em] hover:bg-white/10 transition-all active:scale-95"
                >
                  {t('signIn')}
                </button>
              </div>

              <div className="flex justify-center gap-10 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 flex-wrap">
                <span className="flex items-center gap-3"><span>💳</span> {t('noCreditCard')}</span>
                <span className="flex items-center gap-3"><span>🔒</span> {t('secure100')}</span>
                <span className="flex items-center gap-3"><span>⚡</span> {t('instantAccess')}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-500 py-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-16 mb-20">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-xl">⚕️</div>
                <span className="font-black text-white uppercase tracking-tighter text-xl">MediNest</span>
              </div>
              <p className="text-[10px] font-black uppercase tracking-widest leading-loose">{t('intelligentHealthcare')}</p>
            </div>
            
            {[
              { title: 'Product', links: ['Features', 'Get Started', 'Security'] },
              { title: 'Company', links: ['About', 'Blog', 'Contact'] },
              { title: 'Legal', links: ['Privacy', 'Terms', 'Support'] }
            ].map((col, i) => (
              <div key={i}>
                <h4 className="font-black text-white uppercase tracking-widest text-xs mb-8">{col.title}</h4>
                <ul className="space-y-4 text-[10px] font-black uppercase tracking-widest">
                  {col.links.map((link, j) => (
                    <li key={j}><a href="#" className="hover:text-blue-400 transition-colors">{link}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-[10px] font-black uppercase tracking-widest">&copy; 2026 MediNest. {t('builtWithLove')}</p>
            <div className="flex gap-8 text-[10px] font-black uppercase tracking-widest">
              <a href="#" className="hover:text-white transition-colors">Twitter</a>
              <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-white transition-colors">GitHub</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
