// src/pages/ReportsPage.jsx

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

// Register the components Chart.js needs
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

const ReportsPage = () => {
  const [summaryData, setSummaryData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:8000/api/summary/monthly/');
        setSummaryData(response.data);
      } catch (error) {
        console.error('Failed to fetch summary data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchSummary();
  }, []);

  // Data and options for the bar chart
  const chartData = {
    labels: ['Last 6 Months'],
    datasets: [
      {
        label: 'Total Income',
        data: [summaryData?.income],
        backgroundColor: 'rgba(75, 192, 192, 0.6)',
        borderColor: 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
      },
      {
        label: 'Total Expenses',
        data: [summaryData?.expense],
        backgroundColor: 'rgba(255, 99, 132, 0.6)',
        borderColor: 'rgba(255, 99, 132, 1)',
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'top' },
      title: { display: true, text: 'Income vs. Expenses (Last 6 Months)' },
    },
  };

  if (loading) return <p>Loading reports...</p>;

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navbar />
      <div className="container mx-auto p-4">
        <h1 className="text-4xl font-bold mb-8">Financial Reports</h1>
        <div className="bg-gray-800 p-6 rounded-lg shadow-lg">
          {summaryData ? <Bar options={options} data={chartData} /> : <p>No data available.</p>}
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;