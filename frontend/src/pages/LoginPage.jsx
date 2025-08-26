// src/pages/LoginPage.jsx

import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // Import useNavigate for redirection

const LoginPage = () => {
  // State for the form inputs
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(''); // State for handling login errors

  const navigate = useNavigate(); // Hook for programmatic navigation

  const handleSubmit = async (event) => {
    // Prevents the default form submission which causes a page reload
    event.preventDefault();
    setError(''); // Clear previous errors

    try {
      // Make a POST request to the DRF token endpoint
      const response = await axios.post('http://127.0.0.1:8000/api-token-auth/', {
        username: username,
        password: password,
      });

      // If the request is successful, DRF returns a token
      const token = response.data.token;

      // Store the token in localStorage
      localStorage.setItem('authToken', token);

      // Set the authorization header for all subsequent axios requests
      axios.defaults.headers.common['Authorization'] = `Token ${token}`;
      
      // Redirect to the dashboard or home page
      navigate('/dashboard');

    } catch (err) {
      // Handle errors (e.g., invalid credentials)
      console.error('Login failed:', err.response ? err.response.data : err.message);
      setError('Invalid username or password. Please try again.');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      <div className="w-full max-w-md p-8 space-y-8 bg-gray-800 rounded-lg shadow-lg">
        <h2 className="text-3xl font-bold text-center text-white">Login</h2>
        
        {/* Display error message if it exists */}
        {error && <p className="text-center text-red-500">{error}</p>}
        
        {/* We attach our handleSubmit function to the form's onSubmit event */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label
              htmlFor="username"
              className="text-sm font-medium text-gray-300"
            >
              Username
            </label>
            <input
              type="text"
              name="username"
              id="username"
              className="w-full px-3 py-2 mt-1 text-white bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              // Bind the input's value to our state
              value={username}
              // Update the state whenever the user types
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="text-sm font-medium text-gray-300"
            >
              Password
            </label>
            <input
              type="password"
              name="password"
              id="password"
              className="w-full px-3 py-2 mt-1 text-white bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
              // Bind the input's value to our state
              value={password}
              // Update the state whenever the user types
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button
            type="submit"
            className="w-full py-2 font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;