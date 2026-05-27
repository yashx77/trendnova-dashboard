import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const statsData = [
  {
    id: 1,
    name: 'Total Sales Analyzed',
    value: '$233,000',
    change: '+12%',
    changeType: 'positive',
  },
  {
    id: 2,
    name: 'Average Customer Age',
    value: '34.6 Years',
    change: 'Stable',
    changeType: 'neutral',
  },
  {
    id: 3,
    name: 'Total Orders',
    value: '15,000',
    change: '+18%',
    changeType: 'positive',
  },
  {
    id: 4,
    name: 'Model Accuracy',
    value: '91.2%',
    change: 'Excellent',
    changeType: 'positive',
  },
];

const clusterData = [
  {
    name: 'Bargain Browsers',
    value: 1250,
    color: '#4F46E5',
  },
  {
    name: 'Premium VIP',
    value: 980,
    color: '#10B981',
  },
  {
    name: 'Quick Buyers',
    value: 1450,
    color: '#F59E0B',
  },
  {
    name: 'Cart Abandoners',
    value: 850,
    color: '#EF4444',
  },
];

const categoryData = [
  { name: 'Electronics', sales: 38.5 },
  { name: 'Fashion', sales: 29.2 },
  { name: 'Home', sales: 18.1 },
  { name: 'Beauty', sales: 14.2 },
];

const recentTransactions = [
  {
    id: '#1024',
    age: 24,
    gender: 'Male',
    item: 'iPhone 15',
    category: 'Electronics',
    amount: '$1200',
    cluster: 'Premium VIP',
  },
  {
    id: '#1025',
    age: 31,
    gender: 'Female',
    item: 'Nike Shoes',
    category: 'Fashion',
    amount: '$180',
    cluster: 'Quick Buyers',
  },
  {
    id: '#1026',
    age: 19,
    gender: 'Male',
    item: 'Bluetooth Speaker',
    category: 'Electronics',
    amount: '$70',
    cluster: 'Bargain Browsers',
  },
  {
    id: '#1027',
    age: 42,
    gender: 'Female',
    item: 'Skincare Kit',
    category: 'Beauty',
    amount: '$95',
    cluster: 'Cart Abandoners',
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="flex bg-gray-100 min-h-screen font-sans">

      {/* SIDEBAR */}
      <div className="w-64 bg-slate-950 text-white fixed h-full p-6 flex flex-col justify-between">

        <div>

          <div className="flex items-center gap-3 mb-10">
            <span className="text-3xl">🛍️</span>

            <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              TrendNova
            </h1>
          </div>

          <nav className="space-y-3">

            <button
              onClick={() => setActiveTab('dashboard')}
              className={`w-full text-left px-5 py-4 rounded-xl transition-all font-medium ${
                activeTab === 'dashboard'
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              📊 Analytics Dashboard
            </button>

            <button
              onClick={() => setActiveTab('ml-models')}
              className={`w-full text-left px-5 py-4 rounded-xl transition-all font-medium ${
                activeTab === 'ml-models'
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              🤖 ML Model Insights
            </button>

            <button
              onClick={() => setActiveTab('data')}
              className={`w-full text-left px-5 py-4 rounded-xl transition-all font-medium ${
                activeTab === 'data'
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              📁 Dataset & Features
            </button>

          </nav>
        </div>

        <div className="text-xs text-slate-500 border-t border-slate-800 pt-4">
          Data Analytics Project v2.0
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 ml-64 p-8">

        {/* DASHBOARD */}
        {activeTab === 'dashboard' && (
          <div>

            <div className="mb-8">
              <h1 className="text-4xl font-bold text-gray-800">
                Shopping Trends Analytics
              </h1>

              <p className="text-gray-500 mt-2">
                Study of Online Shopping Trends Using Data Analytics Techniques
              </p>
            </div>

            {/* STATS */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">

              {statsData.map((stat) => (
                <div
                  key={stat.id}
                  className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200"
                >

                  <p className="text-sm text-gray-400 uppercase tracking-wider">
                    {stat.name}
                  </p>

                  <p className="text-3xl font-bold text-gray-800 mt-3">
                    {stat.value}
                  </p>

                  <span
                    className={`inline-block mt-3 text-xs px-3 py-1 rounded-full ${
                      stat.changeType === 'positive'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {stat.change}
                  </span>

                </div>
              ))}
            </div>

            {/* CHARTS */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">

              {/* PIE CHART */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">

                <h2 className="text-xl font-bold text-gray-800 mb-5">
                  Customer Segmentation
                </h2>

                <div className="h-72">

                  <ResponsiveContainer width="100%" height="100%">

                    <PieChart>

                      <Pie
                        data={clusterData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={90}
                        label
                      >
                        {clusterData.map((entry, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={entry.color}
                          />
                        ))}
                      </Pie>

                      <Tooltip />
                      <Legend />

                    </PieChart>

                  </ResponsiveContainer>

                </div>
              </div>

              {/* BAR CHART */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">

                <h2 className="text-xl font-bold text-gray-800 mb-5">
                  Product Category Distribution
                </h2>

                <div className="h-72">

                  <ResponsiveContainer width="100%" height="100%">

                    <BarChart data={categoryData}>

                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />

                      <Bar
                        dataKey="sales"
                        fill="#4F46E5"
                      />

                    </BarChart>

                  </ResponsiveContainer>

                </div>
              </div>
            </div>

            {/* TRANSACTIONS */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">

              <div className="p-6 border-b border-gray-100">
                <h2 className="text-2xl font-bold text-gray-800">
                  Recent Transactions
                </h2>
              </div>

              <div className="overflow-x-auto">

                <table className="min-w-full text-sm">

                  <thead className="bg-gray-50 text-gray-600">

                    <tr>
                      <th className="px-6 py-4 text-left">Order ID</th>
                      <th className="px-6 py-4 text-left">Age</th>
                      <th className="px-6 py-4 text-left">Gender</th>
                      <th className="px-6 py-4 text-left">Item</th>
                      <th className="px-6 py-4 text-left">Category</th>
                      <th className="px-6 py-4 text-left">Amount</th>
                      <th className="px-6 py-4 text-left">Cluster</th>
                    </tr>

                  </thead>

                  <tbody>

                    {recentTransactions.map((tx, index) => (

                      <tr
                        key={index}
                        className="border-t border-gray-100 hover:bg-gray-50"
                      >

                        <td className="px-6 py-4">{tx.id}</td>
                        <td className="px-6 py-4">{tx.age}</td>
                        <td className="px-6 py-4">{tx.gender}</td>
                        <td className="px-6 py-4">{tx.item}</td>
                        <td className="px-6 py-4">{tx.category}</td>
                        <td className="px-6 py-4">{tx.amount}</td>
                        <td className="px-6 py-4">{tx.cluster}</td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>
            </div>
          </div>
        )}

        {/* ML MODELS TAB */}
        {activeTab === 'ml-models' && (
          <div>

            <div className="mb-8">
              <h1 className="text-4xl font-bold text-gray-800">
                ML Model Insights
              </h1>

              <p className="text-gray-500 mt-2">
                K-Means Clustering & Random Forest Analysis
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

              <div className="bg-white p-6 rounded-2xl shadow-sm border">
                <h2 className="text-xl font-bold text-indigo-600 mb-4">
                  Cluster 0 - Bargain Browsers
                </h2>

                <p className="mb-2">Median Spend: $42</p>
                <p className="mb-2">Browse Time: 28.4 Min</p>
                <p>Conversion Rate: 12.5%</p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border">
                <h2 className="text-xl font-bold text-green-600 mb-4">
                  Cluster 1 - Premium VIP
                </h2>

                <p className="mb-2">Median Spend: $485.50</p>
                <p className="mb-2">Browse Time: 34.2 Min</p>
                <p>Conversion Rate: 88.4%</p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border">
                <h2 className="text-xl font-bold text-yellow-600 mb-4">
                  Cluster 2 - Quick Buyers
                </h2>

                <p className="mb-2">Median Spend: $125</p>
                <p className="mb-2">Browse Time: 12.1 Min</p>
                <p>Conversion Rate: 45.2%</p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border">
                <h2 className="text-xl font-bold text-red-600 mb-4">
                  Cluster 3 - Cart Abandoners
                </h2>

                <p className="mb-2">Median Spend: $68</p>
                <p className="mb-2">Browse Time: 41.6 Min</p>
                <p>Conversion Rate: 18.9%</p>
              </div>

            </div>

            {/* FEATURE IMPORTANCE */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border">

              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Random Forest Feature Importance
              </h2>

              <div className="space-y-6">

                <div>
                  <div className="flex justify-between mb-2">
                    <span>Customer Service Interactions</span>
                    <span>31.42%</span>
                  </div>

                  <div className="w-full bg-gray-200 h-4 rounded-full">
                    <div
                      className="bg-indigo-600 h-4 rounded-full"
                      style={{ width: '31%' }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span>Unexpected Shipping Costs</span>
                    <span>26.85%</span>
                  </div>

                  <div className="w-full bg-gray-200 h-4 rounded-full">
                    <div
                      className="bg-red-500 h-4 rounded-full"
                      style={{ width: '27%' }}
                    ></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span>Session Duration</span>
                    <span>18.41%</span>
                  </div>

                  <div className="w-full bg-gray-200 h-4 rounded-full">
                    <div
                      className="bg-green-500 h-4 rounded-full"
                      style={{ width: '18%' }}
                    ></div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        )}

        {/* DATASET TAB */}
        {activeTab === 'data' && (
          <div>

            <div className="mb-8">
              <h1 className="text-4xl font-bold text-gray-800">
                Dataset & Features
              </h1>

              <p className="text-gray-500 mt-2">
                Dataset Statistics & Research Variables
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

              <div className="bg-white p-6 rounded-2xl shadow-sm border">
                <h2 className="text-lg font-semibold text-gray-700 mb-2">
                  Total Records
                </h2>

                <p className="text-4xl font-bold text-indigo-600">
                  15,000
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border">
                <h2 className="text-lg font-semibold text-gray-700 mb-2">
                  Average Spend
                </h2>

                <p className="text-4xl font-bold text-green-600">
                  $184.50
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border">
                <h2 className="text-lg font-semibold text-gray-700 mb-2">
                  Avg Session Duration
                </h2>

                <p className="text-4xl font-bold text-yellow-600">
                  22.84 Min
                </p>
              </div>

            </div>

            {/* TABLE */}
            <div className="bg-white rounded-2xl shadow-sm border overflow-hidden">

              <div className="p-6 border-b border-gray-100">
                <h2 className="text-2xl font-bold text-gray-800">
                  Key Dataset Features
                </h2>
              </div>

              <table className="min-w-full text-sm">

                <thead className="bg-gray-50">

                  <tr>
                    <th className="px-6 py-4 text-left">Feature</th>
                    <th className="px-6 py-4 text-left">Description</th>
                  </tr>

                </thead>

                <tbody>

                  <tr className="border-t">
                    <td className="px-6 py-4 font-medium">
                      Customer Age
                    </td>

                    <td className="px-6 py-4">
                      Age of shoppers using platform
                    </td>
                  </tr>

                  <tr className="border-t">
                    <td className="px-6 py-4 font-medium">
                      Annual Income
                    </td>

                    <td className="px-6 py-4">
                      User yearly income distribution
                    </td>
                  </tr>

                  <tr className="border-t">
                    <td className="px-6 py-4 font-medium">
                      Session Duration
                    </td>

                    <td className="px-6 py-4">
                      Time spent browsing before checkout
                    </td>
                  </tr>

                  <tr className="border-t">
                    <td className="px-6 py-4 font-medium">
                      Cart Item Count
                    </td>

                    <td className="px-6 py-4">
                      Total items added to shopping cart
                    </td>
                  </tr>

                  <tr className="border-t">
                    <td className="px-6 py-4 font-medium">
                      Cart Abandonment
                    </td>

                    <td className="px-6 py-4">
                      Tracks completed vs abandoned purchases
                    </td>
                  </tr>

                </tbody>

              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}