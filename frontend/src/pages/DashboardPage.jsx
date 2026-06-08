import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import './DashboardPage.css';

// ── Images
import logoImg        from '../assets/images/images/logo.png';
import girlImg        from '../assets/images/images/photo-1770364022652-f3af53a889d0.jpg';
import dashBgImg      from '../assets/images/images/dashboard-bg .png';
import electricityImg from '../assets/images/images/ELECTRICITY BILL.png';
import rechargeImg    from '../assets/images/images/RECHANRGE BILL.png';
import foodImg        from '../assets/images/images/food.png';
import shoppingImg    from '../assets/images/images/shopping.png';
import transportImg   from '../assets/images/images/transport.png';
import salaryImg      from '../assets/images/images/salary.png';
import entertainImg   from '../assets/images/images/Entertainment.png';
import billsImg       from '../assets/images/images/bills.png';
import circleImg      from '../assets/images/images/circle.png';

// ── Static Data
const trendData = [
  { day: 'Mar 1', Income: 4500, Expense: 1200 },
  { day: 'Mar 2', Income: 800,  Expense: 900  },
  { day: 'Mar 3', Income: 600,  Expense: 1500 },
  { day: 'Mar 4', Income: 1500, Expense: 400  },
  { day: 'Mar 5', Income: 300,  Expense: 700  },
  { day: 'Mar 6', Income: 500,  Expense: 600  },
  { day: 'Mar 7', Income: 400,  Expense: 300  },
];

const pieData = [
  { name: 'Food & Dining (38%)',    value: 38, color: '#6C4CF1' },
  { name: 'Shopping (28%)',         value: 28, color: '#F59E0B' },
  { name: 'Bills & Utilities (17%)',value: 17, color: '#3B82F6' },
  { name: 'Entertainment (7%)',     value: 7,  color: '#10B981' },
  { name: 'Transportation (10%)',   value: 10, color: '#F43F5E' },
];

const upcomingBills = [
  { icon: electricityImg, emoji: '⚡', name: 'Electricity Bill-123456', due: 'Due 28/03/2026 (in 7 days)',    amount: '₹ 1200.00', overdue: false },
  { icon: rechargeImg,    emoji: '📱', name: 'Mobile Recharge - xxxxxxxx98', due: 'Due 20/03/2026 (in 1 days)', amount: '₹ 319.00',  overdue: false },
  { icon: rechargeImg,    emoji: '📱', name: 'Mobile Recharge - xxxxxxxx99', due: 'Overdue 20/02/2026 (Expired)', amount: '₹ 319.00', overdue: true },
];

const recentActivity = [
  { icon: electricityImg, name: 'Electricity Bill', sub: 'Auto',   amount: '₹1200',  color: '#F43F5E' },
  { icon: shoppingImg,    name: 'Swiggy Order',     sub: 'Manual', amount: '₹250',   color: '#F43F5E' },
  { icon: salaryImg,      name: 'Salary',           sub: 'Auto',   amount: '₹50000', color: '#10B981' },
  { icon: entertainImg,   name: 'Movie Ticket',     sub: 'Manual', amount: '₹300',   color: '#F43F5E' },
];

const recentTransactions = [
  { icon: entertainImg,  name: 'Movie tickets and streaming', cat: 'Entertainment', date: '3/16/2026', amount: '-₹ 319.00' },
  { icon: shoppingImg,   name: 'Clothing and accessories',    cat: 'Shopping',      date: '3/14/2026', amount: '-₹ 1200.00' },
  { icon: electricityImg,name: 'Electricity',                 cat: 'Bills',         date: '3/16/2026', amount: '-₹ 500.00' },
  { icon: transportImg,  name: 'Public transport',            cat: 'Transportation',date: '3/16/2026', amount: '-₹ 120.00' },
];

const navItems = [
  { label: 'Dashboard',    icon: '🏠', path: '/dashboard' },
  { label: 'Transactions', icon: '💳', path: '/transactions' },
  { label: 'Bills',        icon: '📄', path: '/bills' },
  { label: 'Reports',      icon: '📊', path: '/reports' },
  { label: 'Budgets',      icon: '🏛️', path: '/budgets' },
  { label: 'Accounts',     icon: '👤', path: '/accounts' },
  { label: 'Settings',     icon: '⚙️', path: '/settings' },
];

const DashboardPage = () => {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState('Dashboard');

  const handleLogout = () => {
    navigate('/login');
  };

  const handleNavClick = (item) => {
    setActiveNav(item.label);
    navigate(item.path);
  };

  return (
    <div className="db-root" style={{ backgroundImage: `url(${dashBgImg})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', backgroundAttachment: 'fixed' }}>

      {/* ══════════ SIDEBAR ══════════ */}
      <aside className="db-sidebar">
        <div className="db-sidebar-logo">
          <img src={logoImg} alt="logo" className="db-logo-img" />
        </div>

        <nav className="db-nav">
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`db-nav-item ${activeNav === item.label ? 'db-nav-item--active' : ''}`}
              onClick={() => handleNavClick(item)}
            >
              <span className="db-nav-icon">{item.icon}</span>
              <span className="db-nav-label">{item.label}</span>
            </button>
          ))}
        </nav>

        <button className="db-logout" onClick={handleLogout}>
          <span className="db-nav-icon">🚪</span>
          <span>Logout</span>
        </button>
      </aside>

      {/* ══════════ MAIN ══════════ */}
      <main className="db-main">

        {/* ── Top Bar ── */}
        <div className="db-topbar">
          <div>
            <h1 className="db-page-title">Dashboard</h1>
            <p className="db-page-sub">Welcome back! Here's your financial overview</p>
          </div>
          <div className="db-topbar-right">
            <button className="db-notif-btn">
              🔔
              <span className="db-notif-badge"></span>
            </button>
            <button className="db-share-btn">⬆</button>
            <img src={girlImg} alt="user" className="db-avatar" />
            <span className="db-username">Lilly</span>
          </div>
        </div>

        {/* ── Summary Cards ── */}
        <div className="db-summary-grid">
          <div className="db-summary-card db-summary-card--blue">
            <div className="db-summary-info">
              <p className="db-summary-label">Total Balance</p>
              <p className="db-summary-value">₹ 4600.00</p>
              <p className="db-summary-sub">Current balance</p>
            </div>
            <div className="db-summary-icon db-summary-icon--blue">₹</div>
            <svg className="db-card-wave" viewBox="0 0 300 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0,40 C60,10 120,55 180,30 C240,5 270,45 300,35 L300,60 L0,60 Z" fill="#6C4CF1" opacity="0.18"/>
              <path d="M0,50 C80,25 150,55 220,38 C260,28 285,48 300,44 L300,60 L0,60 Z" fill="#6C4CF1" opacity="0.12"/>
            </svg>
          </div>
          <div className="db-summary-card db-summary-card--green">
            <div className="db-summary-info">
              <p className="db-summary-label">Total Income</p>
              <p className="db-summary-value db-summary-value--green">₹ 5800.00</p>
              <p className="db-summary-sub">All time income</p>
            </div>
            <div className="db-summary-icon db-summary-icon--green">↑</div>
            <svg className="db-card-wave" viewBox="0 0 300 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0,40 C60,10 120,55 180,30 C240,5 270,45 300,35 L300,60 L0,60 Z" fill="#10B981" opacity="0.18"/>
              <path d="M0,50 C80,25 150,55 220,38 C260,28 285,48 300,44 L300,60 L0,60 Z" fill="#10B981" opacity="0.12"/>
            </svg>
          </div>
          <div className="db-summary-card db-summary-card--red">
            <div className="db-summary-info">
              <p className="db-summary-label">Total Expenses</p>
              <p className="db-summary-value db-summary-value--red">₹ 1200.00</p>
              <p className="db-summary-sub">All time expenses</p>
            </div>
            <div className="db-summary-icon db-summary-icon--red">↓</div>
            <svg className="db-card-wave" viewBox="0 0 300 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0,40 C60,10 120,55 180,30 C240,5 270,45 300,35 L300,60 L0,60 Z" fill="#F43F5E" opacity="0.18"/>
              <path d="M0,50 C80,25 150,55 220,38 C260,28 285,48 300,44 L300,60 L0,60 Z" fill="#F43F5E" opacity="0.12"/>
            </svg>
          </div>
          <div className="db-summary-card db-summary-card--yellow">
            <div className="db-summary-info">
              <p className="db-summary-label">Savings Rate</p>
              <p className="db-summary-value db-summary-value--yellow">79.3%</p>
              <p className="db-summary-sub">Income saved</p>
            </div>
            <div className="db-summary-icon db-summary-icon--yellow">🏦</div>
            <svg className="db-card-wave" viewBox="0 0 300 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0,40 C60,10 120,55 180,30 C240,5 270,45 300,35 L300,60 L0,60 Z" fill="#F59E0B" opacity="0.18"/>
              <path d="M0,50 C80,25 150,55 220,38 C260,28 285,48 300,44 L300,60 L0,60 Z" fill="#F59E0B" opacity="0.12"/>
            </svg>
          </div>
        </div>

        {/* ── Upcoming Bills ── */}
        <div className="db-section-card">
          <h2 className="db-section-title">Upcoming Bills</h2>
          <div className="db-bills-list">
            {upcomingBills.map((bill, i) => (
              <div key={i} className="db-bill-row">
                <div className="db-bill-left">
                  <div className="db-bill-icon-wrap">
                    <img src={bill.icon} alt={bill.name} className="db-bill-icon" />
                  </div>
                  <div>
                    <p className="db-bill-name">{bill.name}</p>
                    <p className={`db-bill-due ${bill.overdue ? 'db-bill-due--overdue' : ''}`}>{bill.due}</p>
                  </div>
                </div>
                <div className="db-bill-right">
                  <span className="db-bill-amount">{bill.amount}</span>
                  <button className="db-paynow-btn">Paynow</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Trend Chart ── */}
        <div className="db-section-card">
          <h2 className="db-section-title">Last Week Income & Expenses Trend</h2>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={trendData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#10B981" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#6C4CF1" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#6C4CF1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Area type="monotone" dataKey="Income"  stroke="#10B981" fill="url(#colorIncome)"  strokeWidth={2} />
              <Area type="monotone" dataKey="Expense" stroke="#6C4CF1" fill="url(#colorExpense)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
          <div className="db-chart-legend">
            <span className="db-legend-dot db-legend-dot--green" /> Income
            <span className="db-legend-dot db-legend-dot--purple" /> Expense
          </div>
        </div>

        {/* ── Expense Breakdown + Recent Activity ── */}
        <div className="db-two-col">
          {/* Pie Chart */}
          <div className="db-section-card db-section-card--half">
            <h2 className="db-section-title">Expense Breakdown</h2>
            <div className="db-pie-wrap">
              <PieChart width={260} height={260}>
                <Pie
                  data={pieData}
                  cx={125}
                  cy={125}
                  innerRadius={60}
                  outerRadius={110}
                  dataKey="value"
                  paddingAngle={3}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}%`} />
              </PieChart>
              <div className="db-pie-center">
                <img src={circleImg} alt="" className="db-pie-center-img"/>
              </div>
            </div>
            <div className="db-pie-legend">
              {pieData.map((d) => (
                <div key={d.name} className="db-pie-legend-row">
                  <span className="db-pie-legend-dot" style={{ background: d.color }}/>
                  <span className="db-pie-legend-text">{d.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="db-section-card db-section-card--half">
            <h2 className="db-section-title">Recent Activity</h2>
            <div className="db-activity-list">
              {recentActivity.map((item, i) => (
                <div key={i} className="db-activity-row">
                  <img src={item.icon} alt={item.name} className="db-activity-icon" />
                  <div className="db-activity-info">
                    <p className="db-activity-name">{item.name}</p>
                    <p className="db-activity-sub">{item.sub}</p>
                  </div>
                  <span className="db-activity-amount" style={{ color: item.color }}>
                    {item.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Recent Transactions ── */}
        <div className="db-section-card">
          <h2 className="db-section-title">Recent Transaction</h2>
          <div className="db-txn-list">
            {recentTransactions.map((txn, i) => (
              <div key={i} className="db-txn-row">
                <img src={txn.icon} alt={txn.name} className="db-txn-icon" />
                <div className="db-txn-info">
                  <p className="db-txn-name">{txn.name}</p>
                  <p className="db-txn-sub">{txn.cat} • {txn.date}</p>
                </div>
                <span className="db-txn-amount">{txn.amount}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Footer ── */}
        <div className="db-footer">
          <p>© 2026 Smart Finance. All rights reserved.</p>
          <div className="db-footer-links">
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

export default DashboardPage;
