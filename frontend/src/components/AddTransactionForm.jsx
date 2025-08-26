// src/components/AddTransactionForm.jsx

import React, { useState } from 'react';
import axios from 'axios';

const AddTransactionForm = ({ categories, onTransactionAdded }) => {
  // State for all form fields
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10)); // Default to today
  const [transactionType, setTransactionType] = useState('expense');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!description || !amount || !category || !date) {
      setError('Please fill out all fields.');
      return;
    }

    const transactionData = {
      description,
      amount: parseFloat(amount),
      category, // This should be the category ID
      date,
      transaction_type: transactionType,
    };

    try {
      const response = await axios.post('http://127.0.0.1:8000/api/transactions/', transactionData);
      onTransactionAdded(response.data);
      
      // Reset form fields
      setDescription('');
      setAmount('');
      setCategory('');
    } catch (err) {
      console.error('Failed to add transaction:', err.response.data);
      setError('Failed to add transaction.');
    }
  };

  return (
    <div className="p-4 bg-gray-800 rounded-lg shadow-md">
      <h3 className="text-xl font-bold mb-4">Add New Transaction</h3>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description"
            className="px-3 py-2 text-white bg-gray-700 rounded-md"
          />
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount"
            step="0.01"
            className="px-3 py-2 text-white bg-gray-700 rounded-md"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3 py-2 text-white bg-gray-700 rounded-md"
          >
            <option value="">Select Category</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="px-3 py-2 text-white bg-gray-700 rounded-md"
          />
        </div>
        <div className="flex items-center gap-4">
          <label className="flex items-center">
            <input type="radio" value="expense" checked={transactionType === 'expense'} onChange={(e) => setTransactionType(e.target.value)} />
            <span className="ml-2">Expense</span>
          </label>
          <label className="flex items-center">
            <input type="radio" value="income" checked={transactionType === 'income'} onChange={(e) => setTransactionType(e.target.value)} />
            <span className="ml-2">Income</span>
          </label>
        </div>
        <button
          type="submit"
          className="w-full px-4 py-2 font-semibold text-white bg-blue-600 rounded-md hover:bg-blue-700"
        >
          Add Transaction
        </button>
        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
      </form>
    </div>
  );
};

export default AddTransactionForm;