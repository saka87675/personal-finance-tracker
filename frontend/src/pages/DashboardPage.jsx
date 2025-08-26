import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import TransactionList from '../components/TransactionList';
import AddCategoryForm from '../components/AddCategoryForm'; // Import for adding categories
import AddTransactionForm from '../components/AddTransactionForm'; // Import for adding transactions

const DashboardPage = () => {
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem('authToken');
      if (!token) {
        setError("No authentication token found. Please login.");
        setLoading(false);
        return;
      }

      axios.defaults.headers.common['Authorization'] = `Token ${token}`;

      try {
        const [transactionsResponse, categoriesResponse] = await Promise.all([
          axios.get('http://127.0.0.1:8000/api/transactions/'),
          axios.get('http://127.0.0.1:8000/api/categories/')
        ]);
        setTransactions(transactionsResponse.data);
        setCategories(categoriesResponse.data);
      } catch (err) {
        console.error("Failed to fetch data:", err);
        setError("Failed to load dashboard data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Callback to add a new category to the state
  const handleCategoryAdded = (newCategory) => {
    setCategories([...categories, newCategory]);
  };

  // Callback to add a new transaction to the state
  const handleTransactionAdded = (newTransaction) => {
    setTransactions([newTransaction, ...transactions]);
  };

  // New function to handle deleting transactions
  const handleDeleteTransaction = async (transactionId) => {
    if (!window.confirm('Are you sure you want to delete this transaction?')) {
      return;
    }

    try {
      await axios.delete(`http://127.0.0.1:8000/api/transactions/${transactionId}/`);
      setTransactions(transactions.filter(t => t.id !== transactionId));
    } catch (err) {
      console.error('Failed to delete transaction:', err);
      alert('Failed to delete the transaction.');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 text-white">
        <Navbar />
        <div className="container mx-auto p-4 text-center">
          <p className="text-2xl">Loading your financial data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-900 text-white">
        <Navbar />
        <div className="container mx-auto p-4 text-center">
          <p className="text-2xl text-red-500">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navbar />
      <div className="container mx-auto p-4">
        <h1 className="text-4xl font-bold mb-8">Your Transactions</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left column for forms */}
          <div className="lg:col-span-1 space-y-8">
            <AddTransactionForm 
              categories={categories} 
              onTransactionAdded={handleTransactionAdded} 
            />
            <AddCategoryForm 
              onCategoryAdded={handleCategoryAdded} 
            />
          </div>

          {/* Right column for the transaction list */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold mb-4">Recent Transactions</h2>
            <TransactionList 
              transactions={transactions} 
              onDelete={handleDeleteTransaction} 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;