// src/components/Navbar.jsx

import React from 'react';

import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear the token from local storage
    localStorage.removeItem('authToken');
    
    // Remove the authorization header from future axios requests
    delete axios.defaults.headers.common['Authorization'];

    // Navigate to the login page
    navigate('/login');
  };

  return (
    <nav className="bg-gray-800 p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center gap-8"> {/* <-- Wrapper div */}
          <h1 className="text-white text-2xl font-bold">FinanceTracker</h1>
          <div className="flex gap-4">
             {/* v-- Add these links --v */}
            <Link to="/dashboard" className="text-gray-300 hover:text-white">Dashboard</Link>
            <Link to="/reports" className="text-gray-300 hover:text-white">Reports</Link>
          </div>
        </div>
        <button onClick={handleLogout} /* ... */ >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;