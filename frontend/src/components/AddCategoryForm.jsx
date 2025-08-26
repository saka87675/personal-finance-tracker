// src/components/AddCategoryForm.jsx

import React, { useState } from 'react';
import axios from 'axios';

const AddCategoryForm = ({ onCategoryAdded }) => {
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Category name cannot be empty.');
      return;
    }

    try {
      const response = await axios.post('http://127.0.0.1:8000/api/categories/', { name });
      // Call the callback function passed from the parent (DashboardPage)
      onCategoryAdded(response.data);
      // Reset the form field
      setName('');
    } catch (err) {
      console.error('Failed to add category:', err.response.data);
      setError('Failed to add category. It may already exist.');
    }
  };

  return (
    <div className="p-4 bg-gray-800 rounded-lg shadow-md mb-8">
      <h3 className="text-xl font-bold mb-4">Add New Category</h3>
      <form onSubmit={handleSubmit} className="flex gap-4">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., Groceries, Salary"
          className="flex-grow px-3 py-2 text-white bg-gray-700 border border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="px-4 py-2 font-semibold text-white bg-indigo-600 rounded-md hover:bg-indigo-700"
        >
          Add Category
        </button>
      </form>
      {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
    </div>
  );
};

export default AddCategoryForm;