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
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <Link to={user ? "/dashboard" : "/landing"} className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">
              ✚
            </div>
            <span className="text-xl font-bold text-gray-800">MediNest</span>
          </Link>

          {/* Nav Links */}
          <div className="hidden md:flex space-x-1">
            <NavLink to="/dashboard" label="Dashboard" />
            <NavLink to="/report-analyzer" label="Upload Report" />
            <NavLink to="/hospitals" label="Find Hospitals" />
            <NavLink to="/chatbot" label="Chat" />
            <NavLink to="/schemes" label="Schemes" />
            <NavLink to="/medicine-checker" label="Medicine Check" />
            <NavLink to="/asha-worker" label="👩‍⚕️ ASHA Mode" />
          </div>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            {user && (
              <Link
                to="/profile"
                className="text-sm font-semibold text-blue-600 hover:text-blue-800 transition"
              >
                👤 {user.name || user.email}
              </Link>
            )}
            {user ? (
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition font-semibold"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition font-semibold"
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
