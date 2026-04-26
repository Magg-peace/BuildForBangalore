import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';
import LanguageToggle from '../i18n/LanguageToggle';

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();
  const location = useLocation();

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
    <nav className="bg-white/80 backdrop-blur-xl shadow-lg sticky top-0 z-50 border-b border-gray-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo - Animated */}
          <Link to={user ? "/dashboard" : "/landing"} className="flex items-center space-x-2 group hover:scale-110 transition-transform duration-300">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg group-hover:shadow-blue-300 group-hover:shadow-lg float-faster">
              ⚕️
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent group-hover:scale-105 transition-transform">MediNest</span>
          </Link>

          {/* Nav Links - Role Based Separation */}
          <div className="hidden lg:flex space-x-2 items-center">
            {/* Demo Role Switcher */}
            <div className="flex bg-slate-100 p-1 rounded-xl mr-4 border border-slate-200">
              <button 
                onClick={() => navigate('/asha/dashboard')}
                className={`px-3 py-1.5 rounded-lg text-xs font-black transition-all ${location.pathname.includes('/asha') ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
              >
                ASHA PORTAL
              </button>
              <button 
                onClick={() => navigate('/mother/home')}
                className={`px-3 py-1.5 rounded-lg text-xs font-black transition-all ${location.pathname.includes('/mother') ? 'bg-rose-500 text-white shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
              >
                MOTHER APP
              </button>
            </div>

            {location.pathname.includes('/asha') ? (
              <>
                <NavLink to="/asha/dashboard" label="Dashboard" icon="📊" />
                <NavLink to="/asha/plan" label="Visit Plan" icon="📋" />
                <NavLink to="/asha/route" label="Route Map" icon="📍" />
                <NavLink to="/asha-voice-dashboard" label="Voice Register" icon="🎙️" />
              </>
            ) : location.pathname.includes('/mother') ? (
              <>
                <NavLink to="/mother/home" label="My Home" icon="🏠" />
                <NavLink to="/mother/nutrition" label="Nutrition" icon="🥗" />
                <NavLink to="/mother/analyze" label="AI Reports" icon="📄" />
                <NavLink to="/mother-dashboard" label="Maternal Hub" icon="🤰" />
                <NavLink to="/hospitals" label="Hospitals" icon="🏥" />
              </>
            ) : (
              <>
                <NavLink to="/" label="Home" icon="🏠" />
                <NavLink to="/asha/dashboard" label="ASHA Portal" icon="👩‍⚕️" />
                <NavLink to="/mother/home" label="Mother App" icon="🤰" />
                <NavLink to="/schemes" label="Schemes" icon="📜" />
                <NavLink to="/medicine-checker" label="Medicine" icon="💊" />
              </>
            )}
            
            <div className="h-6 w-px bg-gray-200 mx-2"></div>
            <NavLink to="/chatbot" label="AI Assistant" icon="💬" />
          </div>

          {/* User Menu - Enhanced */}
          <div className="flex items-center space-x-4">
            {/* Language Toggle */}
            <LanguageToggle />
            
            {user && (
              <Link
                to="/profile"
                className="text-sm font-bold text-gray-700 hover:text-blue-600 transition duration-200 flex items-center gap-2 px-3 py-2 hover:bg-blue-50 rounded-lg"
              >
                <span className="text-lg">👤</span> {typeof user.name === 'string' ? user.name : typeof user.email === 'string' ? user.email : 'User'}
              </Link>
            )}
            {user ? (
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-200 font-bold flex items-center gap-2 shadow-md"
              >
                <span>🚪</span> Logout
              </button>
            ) : (
              <Link
                to="/login"
                className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-200 font-bold shadow-md"
              >
                Login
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
      className="px-4 py-2 text-gray-700 font-semibold hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all duration-200 flex items-center gap-1.5 group smooth-transition"
    >
      <span className="text-lg group-hover:scale-125 transition-transform">{icon}</span>
      <span className="group-hover:translate-x-1 transition-transform">{label}</span>
    </Link>
  );
}
