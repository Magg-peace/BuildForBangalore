import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar({ user, setUser }) {
  const navigate = useNavigate();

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

          {/* Nav Links - Enhanced */}
          <div className="hidden md:flex space-x-1 items-center">
            <NavLink to="/dashboard" label="Dashboard" icon="📊" />
            <NavLink to="/report-analyzer" label="Upload Report" icon="📄" />
            <NavLink to="/hospitals" label="Find Hospitals" icon="🏥" />
            <NavLink to="/chatbot" label="Chat" icon="💬" />
            <NavLink to="/schemes" label="Schemes" icon="💰" />
            <NavLink to="/medicine-checker" label="Medicine" icon="💊" />
            <NavLink to="/asha-worker" label="ASHA Mode" icon="👩‍⚕️" />
          </div>

          {/* User Menu - Enhanced */}
          <div className="flex items-center space-x-4">
            {user && (
              <Link
                to="/profile"
                className="text-sm font-bold text-gray-700 hover:text-blue-600 transition duration-200 flex items-center gap-2 px-3 py-2 hover:bg-blue-50 rounded-lg"
              >
                <span className="text-lg">👤</span> {user.name || user.email}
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

function NavLink({ to, label }) {
  return (
    <Link
      to={to}
      className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-100 transition"
    >
      {label}
    </Link>
  );
}
