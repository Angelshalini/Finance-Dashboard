import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell,
} from 'recharts';
import './ReportsPage.css';

import logoImg     from '../assets/images/images/logo.png';
import girlImg     from '../assets/images/images/photo-1770364022652-f3af53a889d0.jpg';
import dashBgImg   from '../assets/images/images/dashboard-bg .png';
import foodImg     from '../assets/images/images/food.png';
import shoppingImg from '../assets/images/images/shopping.png';
import billsImg    from '../assets/images/images/bills.png';
import transportImg from '../assets/images/images/transport.png';
import circleImg   from '../assets/images/images/circle.png';
import entertainImg from '../assets/images/images/Entertainment.png';

// ── Nav
const navItems = [
  { label: 'Dashboard',    icon: '🏠', path: '/dashboard' },
  { label: 'Transactions', icon: '💳', path: '/transactions' },
  { label: 'Bills',        icon: '📄', path: '/bills' },
  { label: 'Reports',      icon: '📊', path: '/reports' },
  { label: 'Budgets',      icon: '🏛️', path: '/budgets' },
  { label: 'Accounts',     icon: '👤', path: '/accounts' },
  { label: 'Settings',     icon: '⚙️', path: '/settings' },
];

// ── Chart Data
const trendData7 = [
  { day: 'Mar 1', Income: 5800, Expense: 1200 },
  { day: 'Mar 2', Income: 800,  Expense: 900  },
  { day: 'Mar 3', Income: 600,  Expense: 1500 },
  { day: 'Mar 4', Income: 1500, Expense: 400  },
  { day: 'Mar 5', Income: 300,  Expense: 700  },
  { day: 'Mar 6', Income: 500,  Expense: 600  },
  { day: 'Mar 7', Income: 400,  Expense: 300  },
];
const trendData30 = [
  { day: 'Week 1', Income: 14000, Expense: 3000 },
  { day: 'Week 2', Income: 18000, Expense: 4500 },
  { day: 'Week 3', Income: 12000, Expense: 2800 },
  { day: 'Week 4', Income: 14000, Expense: 1700 },
];
const trendData90 = [
  { day: 'Jan', Income: 40000, Expense: 9000 },
  { day: 'Feb', Income: 52000, Expense: 11000 },
  { day: 'Mar', Income: 58000, Expense: 12000 },
];

const pieData = [
  { name: 'Food & Dining',     value: 38, color: '#F43F5E', amount: 450  },
  { name: 'Shopping',          value: 29, color: '#F59E0B', amount: 350  },
  { name: 'Bills & Utilities', value: 17, color: '#3B82F6', amount: 200  },
  { name: 'Transportation',    value: 10, color: '#8B5CF6', amount: 120  },
  { name: 'Entertainment',     value: 7,  color: '#10B981', amount: 80   },
];

const topSpending = [
  { icon: foodImg,      name: 'Groceries and restaurants', cat: 'Food & Dining',    amount: 450, date: '19/03/2026' },
  { icon: shoppingImg,  name: 'Clothing and accessories',  cat: 'Shopping',         amount: 350, date: '15/03/2026' },
  { icon: billsImg,     name: 'Electricity and internet',  cat: 'Bills & Utilities',amount: 450, date: '10/03/2026' },
  { icon: transportImg, name: 'Gas and public transport',  cat: 'Transportation',   amount: 450, date: '07/03/2026' },
  { icon: entertainImg, name: 'Movie tickets and streaming',cat: 'Entertainment',   amount: 450, date: '05/03/2026' },
];

const categoryIcons = {
  'Food & Dining':     foodImg,
  'Shopping':          shoppingImg,
  'Bills & Utilities': billsImg,
  'Transportation':    transportImg,
  'Entertainment':     entertainImg,
};

const categoryBarColors = {
  'Food & Dining':     '#F43F5E',
  'Shopping':          '#F59E0B',
  'Bills & Utilities': '#EF4444',
  'Transportation':    '#8B5CF6',
  'Entertainment':     '#3B82F6',
};

const insights = [
  'Bills are stable compared to last period',
  "Great job! You're saving 79% of your income",
];

const RANGE_OPTIONS = ['Last 7 Days', 'Last 30 Days', 'Last 90 Days', 'Custom Range'];

const ReportsPage = () => {
  const navigate = useNavigate();
  const [activeNav, setActiveNav]     = useState('Reports');
  const [range, setRange]             = useState('Last 7 Days');
  const [showRangeDrop, setShowRangeDrop] = useState(false);

  const handleNavClick = (item) => {
    setActiveNav(item.label);
    navigate(item.path);
  };

  const trendMap = {
    'Last 7 Days':  trendData7,
    'Last 30 Days': trendData30,
    'Last 90 Days': trendData90,
    'Custom Range': trendData7,
  };
  const chartData = trendMap[range] || trendData7;

  const totalIncome   = 58000;
  const totalExpenses = 12000;
  const totalBalance  = 46000;
  const savingsRate   = 79.3;

  return (
    <div
      className="rp-root"
      style={{
        backgroundImage: `url(${dashBgImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* ── SIDEBAR ── */}
      <aside className="rp-sidebar">
        <div className="rp-sidebar-logo">
          <img src={logoImg} alt="logo" className="rp-logo-img" />
        </div>
        <nav className="rp-nav">
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`rp-nav-item ${activeNav === item.label ? 'rp-nav-item--active' : ''}`}
              onClick={() => handleNavClick(item)}
            >
              <span className="rp-nav-icon">{item.icon}</span>
              <span className="rp-nav-label">{item.label}</span>
            </button>
          ))}
        </nav>
        <button className="rp-logout" onClick={() => navigate('/login')}>
          <span>🚪</span><span>Logout</span>
        </button>
      </aside>

      {/* ── MAIN ── */}
      <main className="rp-main">

        {/* Header */}
        <div className="rp-header-card">
          <div>
            <h1 className="rp-page-title">Reports</h1>
            <p className="rp-page-sub">Analyze your income and expenses</p>
          </div>
          <div className="rp-header-right">
            <button className="rp-share-btn">📤</button>
            <img src={girlImg} alt="user" className="rp-avatar" />
            <span className="rp-username">Lilly</span>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="rp-summary-grid">
          {/* Total Income */}
          <div className="rp-summary-card rp-summary-card--green">
            <div className="rp-summary-info">
              <p className="rp-summary-label">Total Income</p>
              <p className="rp-summary-value rp-summary-value--green">₹{totalIncome.toLocaleString()}.00</p>
              <p className="rp-summary-sub">All time income</p>
            </div>
            <div className="rp-summary-icon rp-summary-icon--green">🧑‍💼</div>
            <svg className="rp-card-wave" viewBox="0 0 300 60" preserveAspectRatio="none">
              <path d="M0,40 C60,10 120,55 180,30 C240,5 270,45 300,35 L300,60 L0,60 Z" fill="#10B981" opacity="0.18"/>
              <path d="M0,50 C80,25 150,55 220,38 C260,28 285,48 300,44 L300,60 L0,60 Z" fill="#10B981" opacity="0.12"/>
            </svg>
          </div>
          {/* Total Expenses */}
          <div className="rp-summary-card rp-summary-card--red">
            <div className="rp-summary-info">
              <p className="rp-summary-label">Total Expenses</p>
              <p className="rp-summary-value rp-summary-value--red">₹{totalExpenses.toLocaleString()}.00</p>
              <p className="rp-summary-sub">All time expenses</p>
            </div>
            <div className="rp-summary-icon rp-summary-icon--red">🛒</div>
            <svg className="rp-card-wave" viewBox="0 0 300 60" preserveAspectRatio="none">
              <path d="M0,40 C60,10 120,55 180,30 C240,5 270,45 300,35 L300,60 L0,60 Z" fill="#F43F5E" opacity="0.18"/>
              <path d="M0,50 C80,25 150,55 220,38 C260,28 285,48 300,44 L300,60 L0,60 Z" fill="#F43F5E" opacity="0.12"/>
            </svg>
          </div>
          {/* Total Balance */}
          <div className="rp-summary-card rp-summary-card--blue">
            <div className="rp-summary-info">
              <p className="rp-summary-label">Total Balance</p>
              <p className="rp-summary-value rp-summary-value--blue">₹{totalBalance.toLocaleString()}.00</p>
              <p className="rp-summary-sub">Current balance</p>
            </div>
            <div className="rp-summary-icon rp-summary-icon--blue">💰</div>
            <svg className="rp-card-wave" viewBox="0 0 300 60" preserveAspectRatio="none">
              <path d="M0,40 C60,10 120,55 180,30 C240,5 270,45 300,35 L300,60 L0,60 Z" fill="#6C4CF1" opacity="0.18"/>
              <path d="M0,50 C80,25 150,55 220,38 C260,28 285,48 300,44 L300,60 L0,60 Z" fill="#6C4CF1" opacity="0.12"/>
            </svg>
          </div>
          {/* Savings Rate */}
          <div className="rp-summary-card rp-summary-card--yellow">
            <div className="rp-summary-info">
              <p className="rp-summary-label">Savings Rate</p>
              <p className="rp-summary-value rp-summary-value--yellow">{savingsRate}%</p>
              <p className="rp-summary-sub">Income saved</p>
            </div>
            <div className="rp-summary-icon rp-summary-icon--yellow">🏦</div>
            <svg className="rp-card-wave" viewBox="0 0 300 60" preserveAspectRatio="none">
              <path d="M0,40 C60,10 120,55 180,30 C240,5 270,45 300,35 L300,60 L0,60 Z" fill="#F59E0B" opacity="0.18"/>
              <path d="M0,50 C80,25 150,55 220,38 C260,28 285,48 300,44 L300,60 L0,60 Z" fill="#F59E0B" opacity="0.12"/>
            </svg>
          </div>
        </div>

        {/* Range + Export */}
        <div className="rp-controls">
          <div className="rp-range-wrap">
            <button className="rp-range-btn" onClick={() => setShowRangeDrop(!showRangeDrop)}>
              {range} <span className="rp-range-arrow">{showRangeDrop ? '▲' : '▼'}</span>
            </button>
            {showRangeDrop && (
              <div className="rp-range-drop">
                {RANGE_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    className={`rp-range-opt ${range === opt ? 'rp-range-opt--active' : ''}`}
                    onClick={() => { setRange(opt); setShowRangeDrop(false); }}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button className="rp-export-btn">⬆ Export</button>
        </div>

        {/* Trend Chart */}
        <div className="rp-section-card">
          <h2 className="rp-section-title">Last Week Income &amp; Expenses Trend</h2>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#10B981" stopOpacity={0.35}/>
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0.02}/>
                </linearGradient>
                <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#6C4CF1" stopOpacity={0.35}/>
                  <stop offset="95%" stopColor="#6C4CF1" stopOpacity={0.02}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#9CA3AF' }} axisLine={false} tickLine={false}/>
              <YAxis tick={{ fontSize: 12, fill: '#9CA3AF' }} axisLine={false} tickLine={false}/>
              <Tooltip
                contentStyle={{ borderRadius: 10, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: 13 }}
              />
              <Area type="monotone" dataKey="Income"  stroke="#10B981" strokeWidth={2} fill="url(#incomeGrad)"  dot={false}/>
              <Area type="monotone" dataKey="Expense" stroke="#6C4CF1" strokeWidth={2} fill="url(#expenseGrad)" dot={false}/>
            </AreaChart>
          </ResponsiveContainer>
          <div className="rp-chart-legend">
            <span className="rp-legend-dot rp-legend-dot--green"/> <span>Income</span>
            <span className="rp-legend-dot rp-legend-dot--purple"/> <span>Expense</span>
          </div>
        </div>

        {/* Expense Breakdown + Category Details */}
        <div className="rp-two-col">
          {/* Pie Chart */}
          <div className="rp-section-card rp-pie-card">
            <h2 className="rp-section-title">Expense Breakdown</h2>
            <div className="rp-pie-wrap">
              <div className="rp-pie-chart-wrap">
                <PieChart width={220} height={220}>
                  <Pie
                    data={pieData}
                    cx={105} cy={105}
                    innerRadius={55}
                    outerRadius={100}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {pieData.map((entry, i) => (
                      <Cell key={i} fill={entry.color}/>
                    ))}
                  </Pie>
                  <Tooltip formatter={(v) => `${v}%`}/>
                </PieChart>
                {/* Center image */}
                <div className="rp-pie-center">
                  <img src={circleImg} alt="" className="rp-pie-center-img"/>
                </div>
              </div>
              <div className="rp-pie-labels">
                {pieData.map((d) => (
                  <div key={d.name} className="rp-pie-label-row">
                    <span className="rp-pie-dot" style={{ background: d.color }}/>
                    <span className="rp-pie-label-text">{d.name} ({d.value}%)</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Category Details */}
          <div className="rp-section-card rp-cat-card">
            <h2 className="rp-section-title">Category Details</h2>
            <div className="rp-cat-list">
              {pieData.map((d) => (
                <div key={d.name} className="rp-cat-row">
                  <div className="rp-cat-icon-wrap">
                    <img src={categoryIcons[d.name]} alt={d.name} className="rp-cat-icon"/>
                  </div>
                  <div className="rp-cat-info">
                    <div className="rp-cat-top">
                      <span className="rp-cat-name">{d.name}</span>
                      <span className="rp-cat-amount">₹{d.amount}</span>
                      <span className="rp-cat-pct">{d.value}%</span>
                    </div>
                    <div className="rp-cat-bar-bg">
                      <div
                        className="rp-cat-bar-fill"
                        style={{ width: `${d.value}%`, background: categoryBarColors[d.name] }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Spending + Smart Insights */}
        <div className="rp-two-col">
          {/* Top Spending */}
          <div className="rp-section-card">
            <h2 className="rp-section-title">Top Spending</h2>
            <div className="rp-spending-list">
              {topSpending.map((item, i) => (
                <div key={i} className="rp-spending-row">
                  <div className="rp-spending-icon-wrap">
                    <img src={item.icon} alt={item.name} className="rp-spending-icon"/>
                  </div>
                  <div className="rp-spending-info">
                    <p className="rp-spending-name">{item.name}</p>
                    <p className="rp-spending-cat">{item.cat}</p>
                  </div>
                  <div className="rp-spending-right">
                    <p className="rp-spending-amount">₹{item.amount}</p>
                    <p className="rp-spending-date">{item.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Smart Insights */}
          <div className="rp-section-card rp-insights-card">
            <h2 className="rp-section-title rp-insights-title">💡 Smart Insights</h2>
            <div className="rp-insights-list">
              {insights.map((tip, i) => (
                <div key={i} className="rp-insight-row">
                  <span className="rp-insight-dot"/>
                  <span className="rp-insight-text">{tip}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="rp-footer">
          <p>© 2026 Smart Finance. All rights reserved.</p>
          <div className="rp-footer-links">
            <span>Privacy Policy</span>
            <span>Terms</span>
            <span>Help Center</span>
            <span>Contact</span>
          </div>
        </div>

      </main>
    </div>
  );
};

export default ReportsPage;
