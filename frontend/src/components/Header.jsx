import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-pharmacy-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold">
          💊 PharmaCare
        </Link>
        <nav className="hidden md:flex space-x-6">
          <Link to="/dashboard" className="hover:text-blue-200">Dashboard</Link>
          <Link to="/medicines" className="hover:text-blue-200">Medicines</Link>
          <Link to="/sales" className="hover:text-blue-200">Billing</Link>
          <Link to="/customers" className="hover:text-blue-200">Customers</Link>
          <Link to="/purchases" className="hover:text-blue-200">Purchases</Link>
        </nav>
        <div className="flex items-center space-x-4">
          <span>{user?.fullName || 'User'}</span>
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 px-4 py-2 rounded"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
