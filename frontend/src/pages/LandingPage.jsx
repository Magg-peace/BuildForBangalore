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
    { number: '12+', label: 'Top Hospitals', icon: '🏥' },
    { number: '100+', label: 'AI Q&A Pairs', icon: '🤖' },
    { number: '10+', label: 'Government Schemes', icon: '💰' },
    { number: '24/7', label: 'Smart Support', icon: '🆘' }
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'Expectant Mother',
      image: '👩‍🦰',
      quote: 'MediNest has been a lifesaver! From finding hospitals to checking medicine safety, everything is in one place.'
    },
    {
      name: 'Dr. Rajesh Kumar',
      role: 'Pediatrician',
      image: '👨‍⚕️',
      quote: 'The AI chatbot provides accurate health information. Highly recommend for maternal healthcare.'
    },
    {
      name: 'Asha Kumari',
      role: 'ASHA Worker',
      image: '👩‍⚕️',
      quote: 'The ASHA worker module has made tracking patient visits so much easier and organized.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-indigo-50">
      {/* Background floaters */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-40 h-40 bg-blue-400 rounded-full opacity-5 filter blur-3xl float"></div>
        <div className="absolute bottom-32 right-20 w-52 h-52 bg-indigo-400 rounded-full opacity-5 filter blur-3xl float-slow"></div>
        <div className="absolute top-1/2 -left-20 w-64 h-64 bg-purple-300 rounded-full opacity-3 filter blur-3xl float-slower"></div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-xl z-50 border-b border-gray-200/50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3 group">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg float-faster">
              ⚕️
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent hover:scale-105 transition-transform">
              MediNest
            </span>
          </div>
          
          <div className="flex space-x-3 items-center">
            {/* Language Toggle */}
            <select
              value={language}
              onChange={(e) => changeLanguage(e.target.value)}
              className="px-3 py-2 text-gray-700 font-semibold rounded-lg border border-gray-200 hover:border-blue-300 transition-all cursor-pointer"
            >
              <option value="en">English</option>
              <option value="kn">ಕನ್ನಡ</option>
            </select>

            <button
              onClick={() => navigate('/login')}
              className="px-6 py-2.5 text-blue-600 font-semibold hover:bg-blue-50 rounded-lg transition-all duration-200 border border-transparent hover:border-blue-200 smooth-transition"
            >
              {t('signIn')}
            </button>
            <button
              onClick={() => navigate('/signup')}
              className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-200 hover:scale-105 transition-all duration-200 flex items-center space-x-2 smooth-transition"
            >
              <span>{t('startFreeToday')}</span>
              <span className="text-lg">→</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-24 px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Side */}
            <div className="space-y-8 slide-in-left">
              <div>
                <div className="inline-block mb-4 p-3 bg-blue-100 rounded-full">
                  <span className="text-2xl">🇮🇳</span>
                </div>
                <h1 className="text-6xl md:text-7xl font-bold text-gray-900 leading-tight mb-6">
                  {t('yourSmartHealthcareCompanion')}
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
                  🏛️ {t('governmentApprovedAI')}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigate('/signup')}
                  className="btn-primary text-lg hover:scale-105 flex items-center justify-center space-x-2"
                >
                  <span>✨ {t('startFreeTrial')}</span>
                  <span>→</span>
                </button>
                <button
                  onClick={() => navigate('/login')}
                  className="btn-secondary text-lg hover:scale-105"
                >
                  {t('signIn')}
                </button>
              </div>

              {/* Trust Signals */}
              <div className="flex items-center space-x-6 pt-4">
                <div className="flex -space-x-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-indigo-400 flex items-center justify-center text-white font-bold border-3 border-white bounce-in" style={{animationDelay: '0s'}}>👩</div>
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-400 to-rose-400 flex items-center justify-center text-white font-bold border-3 border-white bounce-in" style={{animationDelay: '0.1s'}}>👩</div>
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-violet-400 flex items-center justify-center text-white font-bold border-3 border-white bounce-in" style={{animationDelay: '0.2s'}}>👨</div>
                </div>
                <div>
                  <p className="font-bold text-gray-900">{t('trustUsersCount')}</p>
                  <p className="text-sm text-gray-600">{t('mothersAndWorkers')}</p>
                </div>
              </div>
            </div>

            {/* Right Side - Hero Image */}
            <div className="relative hidden md:block slide-in-right">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-3xl opacity-30 blur-3xl float"></div>
              <div className="relative bg-gradient-to-br from-blue-100 to-indigo-100 rounded-3xl p-16 flex flex-col items-center justify-center min-h-96 shadow-2xl border border-white/50">
                <div className="text-8xl mb-4 float-faster">🏥</div>
                <h3 className="text-3xl font-bold text-gray-900 text-center">{t('healthcareEvolved')}</h3>
                <p className="text-gray-700 mt-3 text-center">{t('smartSolutionsDesc')}</p>
                <div className="mt-8 flex gap-4 text-2xl opacity-70">
                  <span className="float" style={{animationDelay: '0s'}}>💊</span>
                  <span className="float" style={{animationDelay: '0.2s'}}>🩺</span>
                  <span className="float" style={{animationDelay: '0.4s'}}>👶</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section - Animated */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-indigo-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-32 h-32 bg-white rounded-full filter blur-3xl float"></div>
          <div className="absolute bottom-0 right-0 w-40 h-40 bg-white rounded-full filter blur-3xl float-slower"></div>
        </div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div 
                key={i} 
                className="text-center p-8 rounded-2xl bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-300 border border-white/20 float"
                style={{animationDelay: `${i * 0.15}s`}}
              >
                <div className="text-6xl mb-3 inline-block float-faster">{stat.icon}</div>
                <div className="text-5xl font-bold text-white mb-2">
                  {stat.number}
                </div>
                <p className="text-white/90 font-semibold text-lg">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section - Staggered Animation */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 slide-up">
            <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
              {t('everythingYouNeed')}
            </h2>
            <div className="flex justify-center gap-2 mb-4">
              <span className="text-2xl float" style={{animationDelay: '0s'}}>🔍</span>
              <span className="text-2xl float" style={{animationDelay: '0.2s'}}>📱</span>
              <span className="text-2xl float" style={{animationDelay: '0.4s'}}>✅</span>
            </div>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From AI-powered diagnosis to hospital finding, we handle every aspect of maternal and child healthcare
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 stagger-children">
            {features.map((feature, i) => (
              <div 
                key={i} 
                className="group professional-card-hover p-8 hover:translate-y-[-8px] cursor-pointer"
                style={{animationDelay: `${i * 0.1}s`}}
              >
                <div className="text-6xl mb-4 group-hover:float transition-all">{feature.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-4">{feature.description}</p>
                <div className="flex items-center text-blue-600 font-semibold group-hover:translate-x-2 transition-transform">
                  <span>Explore</span>
                  <span className="ml-2">→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us - Enhanced */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="slide-in-left">
              <h2 className="text-5xl font-bold text-gray-900 mb-8">
                {t('whyChooseMediNest').split(' ')[0]} <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">{t('whyChooseMediNest').split(' ').slice(1).join(' ')}</span>
              </h2>
              <div className="space-y-6">
                {[
                  { icon: '🔒', title: 'Bank-Level Security', desc: 'Hospital-grade encryption for your health data' },
                  { icon: '🤖', title: 'AI-Powered Insights', desc: 'Google Gemini AI provides accurate health guidance'},
                  { icon: '📱', title: 'Available Everywhere', desc: 'Access healthcare on any device, anytime' },
                  { icon: '🏥', title: 'Official Data', desc: '12+ verified hospitals with live information' }
                ].map((item, i) => (
                  <div key={i} className="flex space-x-4 group hover:translate-x-2 transition-transform" style={{animation: `slide-in-left 0.6s ease-out ${i * 0.1}s backwards`}}>
                    <div className="text-4xl flex-shrink-0 group-hover:float">{item.icon}</div>
                    <div>
                      <h3 className="font-bold text-gray-900 text-lg">{item.title}</h3>
                      <p className="text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative hidden md:block slide-in-right">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-3xl opacity-20 blur-3xl float"></div>
              <div className="relative bg-white rounded-3xl p-12 text-center shadow-xl border border-blue-100">
                <div className="text-8xl mb-6 float-faster">✨</div>
                <h3 className="text-3xl font-bold text-gray-900 mb-3">Trusted by 50,000+</h3>
                <p className="text-gray-600 text-lg">Healthcare professionals & mothers</p>
                <div className="mt-8 flex justify-center gap-4">
                  <div className="text-center">
                    <div className="text-3xl">👩‍⚕️</div>
                    <p className="text-sm text-gray-600 mt-1">Doctors</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl">👩‍🦰</div>
                    <p className="text-sm text-gray-600 mt-1">Mothers</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl">👩‍⚕️</div>
                    <p className="text-sm text-gray-600 mt-1">ASHA Workers</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials - Enhanced */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-bold text-gray-900 mb-4 text-center">Loved by Users</h2>
          <div className="flex justify-center gap-2 mb-12">
            <span className="text-2xl float" style={{animationDelay: '0s'}}>⭐</span>
            <span className="text-2xl float" style={{animationDelay: '0.2s'}}>💬</span>
            <span className="text-2xl float" style={{animationDelay: '0.4s'}}>❤️</span>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 stagger-children">
            {testimonials.map((testimonial, i) => (
              <div 
                key={i} 
                className="professional-card p-8 hover:shadow-2xl hover:translate-y-[-4px]"
                style={{animationDelay: `${i * 0.1}s`}}
              >
                <div className="flex items-center space-x-4 mb-6">
                  <div className="text-6xl float">{testimonial.image}</div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">{testimonial.name}</h3>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex text-yellow-400 mb-4 gap-1">
                  {[...Array(5)].map((_, i) => <span key={i}>⭐</span>)}
                </div>
                <p className="text-gray-700 italic leading-relaxed">"{testimonial.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Premium */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-4xl p-16 text-center text-white shadow-2xl overflow-hidden group">
            {/* Animated background */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-0 left-0 w-32 h-32 bg-white rounded-full filter blur-3xl float"></div>
              <div className="absolute bottom-0 right-0 w-40 h-40 bg-white rounded-full filter blur-3xl float-slower"></div>
            </div>

            <div className="relative z-10 slide-up">
              <div className="text-6xl mb-6 float-faster">🚀</div>
              <h2 className="text-5xl font-bold mb-4">Ready to Transform Healthcare?</h2>
              <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
                Join thousands of mothers and healthcare workers using MediNest for smarter maternal and child health management
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                <button
                  onClick={() => navigate('/signup')}
                  className="px-8 py-4 bg-white text-blue-600 rounded-xl font-bold hover:scale-105 transition-transform text-lg flex items-center justify-center space-x-2 shadow-lg"
                >
                  <span>✨ Start Free Today</span>
                  <span>→</span>
                </button>
                <button
                  onClick={() => navigate('/login')}
                  className="px-8 py-4 border-2 border-white text-white rounded-xl font-bold hover:bg-white/10 transition-all duration-200 text-lg"
                >
                  Sign In
                </button>
              </div>

              <div className="flex justify-center gap-6 text-sm text-blue-100 flex-wrap">
                <span className="flex items-center gap-1"><span>💳</span> No credit card</span>
                <span className="flex items-center gap-1"><span>🔒</span> 100% secure</span>
                <span className="flex items-center gap-1"><span>⚡</span> Instant access</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
                  ⚕️
                </div>
                <span className="font-bold text-white">MediNest</span>
              </div>
              <p className="text-sm">Intelligent healthcare for maternal and child wellness</p>
            </div>
            
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => navigate('/login')} className="hover:text-white transition">Features</button></li>
                <li><button onClick={() => navigate('/signup')} className="hover:text-white transition">Get Started</button></li>
                <li><a href="#" className="hover:text-white transition">Security</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">About</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms</a></li>
                <li><a href="#" className="hover:text-white transition">Support</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-sm">
            <p>&copy; 2026 MediNest. Built with ❤️ for maternal and child healthcare</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
