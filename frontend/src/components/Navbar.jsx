import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import LanguageToggle from '../i18n/LanguageToggle';

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useLanguage();

  const handleLogout = async () => {
    try {
      // Clear authentication data
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      localStorage.removeItem('rememberMe');
      
      // Update state
      setUser(null);
      
      // Redirect to login
      navigate('/login');
    } catch (err) {
      console.error('Logout error:', err);
      setUser(null);
      navigate('/login');
    }
  };

  return (
    <nav className="bg-white/80 backdrop-blur-xl shadow-lg sticky top-0 z-[1000] border-b border-gray-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo - Animated */}
          <Link to={user ? "/dashboard" : "/landing"} className="flex items-center space-x-3 group hover:scale-105 transition-all duration-300">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl flex items-center justify-center text-white font-bold text-2xl shadow-xl shadow-blue-100 group-hover:shadow-blue-200 group-hover:rotate-12 transition-all">
              ⚕️
            </div>
            <span className="text-2xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent uppercase tracking-tighter">MediNest</span>
          </Link>

          {/* Nav Links - Role Based Separation */}
          <div className="hidden lg:flex space-x-2 items-center">
            {/* Demo Role Switcher */}
            <div className="flex bg-slate-50 p-1 rounded-2xl mr-6 border-2 border-slate-100 shadow-inner">
              <button 
                onClick={() => navigate('/asha/dashboard')}
                className={`px-4 py-2 rounded-xl text-[10px] font-black transition-all uppercase tracking-widest ${location.pathname.includes('/asha') ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}
              >
                {t('ashaRole')}
              </button>
              <button 
                onClick={() => navigate('/mother/home')}
                className={`px-4 py-2 rounded-xl text-[10px] font-black transition-all uppercase tracking-widest ${location.pathname.includes('/mother') ? 'bg-rose-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}
              >
                {t('motherRole')}
              </button>
            </div>

            {location.pathname.includes('/asha') ? (
              <>
                <NavLink to="/asha/dashboard" label={t('dashboard')} icon="📊" />
                <NavLink to="/asha/plan" label={t('visitPlan')} icon="📋" />
                <NavLink to="/asha/route" label={t('routeMap')} icon="📍" />
                <NavLink to="/asha-voice-dashboard" label={t('voiceRegister')} icon="🎙️" />
              </>
            ) : location.pathname.includes('/mother') ? (
              <>
                <NavLink to="/mother/home" label={t('myHome')} icon="🏠" />
                <NavLink to="/mother/nutrition" label={t('nutrition')} icon="🥗" />
                <NavLink to="/mother/analyze" label={t('aiReports')} icon="📄" />
                <NavLink to="/mother-dashboard" label={t('maternalHub')} icon="🤰" />
                <NavLink to="/hospitals" label={t('hospitals')} icon="🏥" />
              </>
            ) : (
              <>
                <NavLink to="/" label={t('home')} icon="🏠" />
                <NavLink to="/asha/dashboard" label={t('ashaPortal')} icon="👩‍⚕️" />
                <NavLink to="/mother/home" label={t('motherApp')} icon="🤰" />
                <NavLink to="/schemes" label={t('governmentSchemes')} icon="📜" />
                <NavLink to="/medicine-checker" label={t('medicine')} icon="💊" />
              </>
            )}
            
            <div className="h-8 w-0.5 bg-slate-100 mx-4 rounded-full"></div>
            <NavLink to="/chatbot" label={t('aiAssistant')} icon="💬" />
          </div>

          {/* User Menu - Enhanced */}
          <div className="flex items-center space-x-6">
            {/* Language Toggle */}
            <LanguageToggle />
            
            {user && (
              <Link
                to="/profile"
                className="text-[10px] font-black text-slate-400 uppercase tracking-widest hover:text-blue-600 transition-all flex items-center gap-3 px-4 py-2.5 bg-slate-50 rounded-2xl border-2 border-slate-100 hover:border-blue-200"
              >
                <span className="text-xl">👤</span> 
                {typeof user.name === 'string' ? user.name : typeof user.email === 'string' ? user.email : 'User'}
              </Link>
            )}
            
            {user ? (
              <button
                onClick={handleLogout}
                className="px-6 py-3 bg-slate-900 text-white rounded-2xl hover:bg-black hover:shadow-2xl hover:scale-105 transition-all duration-300 font-black text-[10px] uppercase tracking-widest flex items-center gap-3 shadow-xl active:scale-95"
              >
                🚪 {t('logout')}
              </button>
            ) : (
              <Link
                to="/login"
                className="px-8 py-3 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 hover:shadow-2xl hover:scale-105 transition-all duration-300 font-black text-[10px] uppercase tracking-widest shadow-xl shadow-blue-100 active:scale-95"
              >
                {t('login')}
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

// Enhanced NavLink Component
function NavLink({ to, label, icon }) {
  return (
    <Link
      to={to}
      className="px-4 py-2 text-slate-400 font-black text-[10px] uppercase tracking-widest hover:text-slate-900 transition-all flex items-center gap-2 group relative"
    >
      <span className="text-xl group-hover:scale-125 group-hover:rotate-12 transition-all">{icon}</span>
      <span className="group-hover:translate-x-1 transition-all">{label}</span>
      <div className="absolute bottom-0 left-4 right-4 h-1 bg-blue-600 scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-full"></div>
    </Link>
  );
}
