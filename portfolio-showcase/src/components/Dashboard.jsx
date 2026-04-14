import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Search, Filter, TrendingUp, Users, DollarSign, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';

const Dashboard = ({ darkMode }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  const salesData = [
    { month: 'Jan', sales: 4000, users: 2400 },
    { month: 'Feb', sales: 3000, users: 1398 },
    { month: 'Mar', sales: 5000, users: 3800 },
    { month: 'Apr', sales: 4780, users: 3908 },
    { month: 'May', sales: 5890, users: 4800 },
    { month: 'Jun', sales: 6390, users: 5300 },
  ];

  const categoryData = [
    { name: 'Electronics', value: 400 },
    { name: 'Clothing', value: 300 },
    { name: 'Home', value: 300 },
    { name: 'Sports', value: 200 },
  ];

  const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042'];

  const products = [
    { id: 1, name: 'Laptop Pro', category: 'electronics', price: 1299, stock: 45 },
    { id: 2, name: 'Wireless Headphones', category: 'electronics', price: 199, stock: 120 },
    { id: 3, name: 'Running Shoes', category: 'sports', price: 89, stock: 78 },
    { id: 4, name: 'Coffee Maker', category: 'home', price: 79, stock: 34 },
    { id: 5, name: 'Winter Jacket', category: 'clothing', price: 149, stock: 56 },
    { id: 6, name: 'Yoga Mat', category: 'sports', price: 29, stock: 200 },
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || product.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const statCards = [
    { title: 'Total Revenue', value: '$45,231', icon: DollarSign, change: '+12.5%' },
    { title: 'Active Users', value: '2,350', icon: Users, change: '+18.2%' },
    { title: 'Total Sales', value: '1,234', icon: ShoppingCart, change: '+8.3%' },
    { title: 'Growth Rate', value: '23.5%', icon: TrendingUp, change: '+4.1%' },
  ];

  return (
    <motion.div 
      className="dashboard"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="stats-grid">
        {statCards.map((stat, index) => (
          <motion.div 
            key={stat.title}
            className={`stat-card ${darkMode ? 'dark' : 'light'}`}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="stat-icon">
              <stat.icon size={24} />
            </div>
            <div className="stat-info">
              <h3>{stat.title}</h3>
              <p className="stat-value">{stat.value}</p>
              <span className={`stat-change ${stat.change.startsWith('+') ? 'positive' : 'negative'}`}>
                {stat.change}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="charts-grid">
        <motion.div 
          className={`chart-container ${darkMode ? 'dark' : 'light'}`}
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h3>Sales Overview</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="sales" stroke="#8884d8" strokeWidth={2} />
              <Line type="monotone" dataKey="users" stroke="#82ca9d" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div 
          className={`chart-container ${darkMode ? 'dark' : 'light'}`}
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <h3>Category Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
                label
              >
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <motion.div 
        className={`products-section ${darkMode ? 'dark' : 'light'}`}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <div className="products-header">
          <h3>Product Management</h3>
          <div className="search-filter">
            <div className="search-box">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="filter-box">
              <Filter size={18} />
              <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
                <option value="all">All Categories</option>
                <option value="electronics">Electronics</option>
                <option value="clothing">Clothing</option>
                <option value="home">Home</option>
                <option value="sports">Sports</option>
              </select>
            </div>
          </div>
        </div>

        <div className="products-table">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id}>
                  <td>{product.name}</td>
                  <td className="capitalize">{product.category}</td>
                  <td>${product.price}</td>
                  <td>{product.stock}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredProducts.length === 0 && (
            <p className="no-results">No products found matching your criteria.</p>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;
