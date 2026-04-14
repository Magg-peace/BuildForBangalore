import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
  const navigate = useNavigate();

  const features = [
    {
      icon: '🏥',
      title: 'Smart Hospital Finder',
      description: 'Locate maternity hospitals near you with real-time distance tracking and specialized services'
    },
    {
      icon: '🤖',
      title: 'AI Health Chatbot',
      description: 'Get instant answers to health questions powered by Google Gemini AI'
    },
    {
      icon: '💊',
      title: 'Medicine Safety',
      description: 'Check medicine safety with AI-powered interaction warnings for pregnancy'
    },
    {
      icon: '📊',
      title: 'Report Analysis',
      description: 'Upload health reports and get AI-powered predictions and recommendations'
    },
    {
      icon: '💰',
      title: 'Government Schemes',
      description: 'Discover and apply for maternal welfare schemes with eligibility checker'
    },
    {
      icon: '👩‍⚕️',
      title: 'ASHA Worker Support',
      description: 'Dedicated tools for community health workers with visit tracking'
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
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-md z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
              ⚕️
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              MediNest
            </span>
          </div>
          
          <div className="flex space-x-3">
            <button
              onClick={() => navigate('/login')}
              className="px-6 py-2.5 text-blue-600 font-semibold hover:bg-blue-50 rounded-lg transition-all duration-200 border border-transparent hover:border-blue-200"
            >
              Sign In
            </button>
            <button
              onClick={() => navigate('/signup')}
              className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-blue-200 transition-all duration-200 flex items-center space-x-2"
            >
              <span>Get Started</span>
              <span className="ml-2">→</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Side */}
            <div className="space-y-8">
              <div>
                <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
                  Your <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    Smart Healthcare
                  </span> Companion
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  AI-powered maternal and child health care. Get expert advice, find hospitals, check medicines, and access government schemes—all in one secure platform.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigate('/signup')}
                  className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl font-semibold hover:shadow-xl hover:shadow-blue-200 transition-all duration-200 text-lg flex items-center justify-center space-x-2"
                >
                  <span>Start Free Trial</span>
                  <span>→</span>
                </button>
                <button
                  onClick={() => navigate('/login')}
                  className="px-8 py-4 border-2 border-blue-600 text-blue-600 rounded-xl font-semibold hover:bg-blue-50 transition-all duration-200 text-lg"
                >
                  Sign In
                </button>
              </div>

              {/* Trust Signals */}
              <div className="flex items-center space-x-4 pt-4">
                <div className="flex -space-x-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-indigo-400 flex items-center justify-center text-white font-bold border-2 border-white">👩</div>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-rose-400 flex items-center justify-center text-white font-bold border-2 border-white">👩</div>
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-violet-400 flex items-center justify-center text-white font-bold border-2 border-white">👨</div>
                </div>
                <div>
                  <p className="font-semibold text-gray-900">Join 50,000+ users</p>
                  <p className="text-sm text-gray-600">trusted by mothers & healthcare professionals</p>
                </div>
              </div>
            </div>

            {/* Right Side - Hero Image */}
            <div className="relative hidden md:block">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-3xl opacity-20 blur-3xl"></div>
              <div className="relative bg-gradient-to-br from-blue-100 to-indigo-100 rounded-3xl p-12 flex items-center justify-center min-h-96">
                <div className="text-center space-y-6">
                  <div className="text-7xl">🏥</div>
                  <h3 className="text-2xl font-bold text-gray-900">Healthcare, Reimagined</h3>
                  <p className="text-gray-600">Smart solutions for maternal & child health</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center p-6 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 hover:shadow-lg transition-all duration-200">
                <div className="text-5xl mb-3">{stat.icon}</div>
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <p className="text-gray-600 font-semibold">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Everything You Need
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From AI-powered diagnosis to hospital finding, we handle every aspect of maternal and child healthcare
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <div 
                key={i} 
                className="group p-8 rounded-2xl bg-white border border-gray-200 hover:border-blue-400 hover:shadow-xl transition-all duration-300 hover:translate-y-[-4px]"
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                <div className="mt-4 flex items-center text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="font-semibold">Learn more</span>
                  <span className="ml-2">→</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Why Choose MediNest?
              </h2>
              <div className="space-y-6">
                {[
                  { icon: '🔒', title: 'Secure & Private', desc: 'Hospital-grade encryption for your health data' },
                  { icon: '🤖', title: 'AI-Powered', desc: 'Google Gemini AI provides accurate health insights' },
                  { icon: '📱', title: 'Mobile Optimized', desc: 'Access healthcare on any device, anytime' },
                  { icon: '🏥', title: 'Real Hospital Data', desc: '12+ verified hospitals with live information' }
                ].map((item, i) => (
                  <div key={i} className="flex space-x-4">
                    <div className="text-3xl flex-shrink-0">{item.icon}</div>
                    <div>
                      <h3 className="font-bold text-gray-900">{item.title}</h3>
                      <p className="text-gray-600">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative hidden md:block">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-3xl opacity-10 blur-3xl"></div>
              <div className="relative bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl p-12 text-center">
                <div className="text-6xl mb-4">✨</div>
                <h3 className="text-2xl font-bold text-gray-900">Trusted by Healthcare Professionals</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Loved by Users</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="flex items-center space-x-4 mb-4">
                  <div className="text-5xl">{testimonial.image}</div>
                  <div>
                    <h3 className="font-bold text-gray-900">{testimonial.name}</h3>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex text-yellow-400 mb-3">
                  ⭐⭐⭐⭐⭐
                </div>
                <p className="text-gray-700 italic">"{testimonial.quote}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-12 text-center text-white shadow-2xl">
            <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Healthcare?</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join thousands of mothers and healthcare workers using MediNest for smarter maternal and child health management
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <button
                onClick={() => navigate('/signup')}
                className="px-8 py-4 bg-white text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-all duration-200 flex items-center justify-center space-x-2"
              >
                <span>Start Free Today</span>
                <span>→</span>
              </button>
              <button
                onClick={() => navigate('/login')}
                className="px-8 py-4 border-2 border-white text-white rounded-xl font-bold hover:bg-white hover:bg-opacity-10 transition-all duration-200"
              >
                Sign In
              </button>
            </div>

            <p className="text-sm text-blue-100">💳 No credit card required • 🔒 100% secure • ⚡ Instant access</p>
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
