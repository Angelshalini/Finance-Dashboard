import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './TransactionsPage.css';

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

const navItems = [
  { label: 'Dashboard',    icon: '🏠', path: '/dashboard' },
  { label: 'Transactions', icon: '💳', path: '/transactions' },
  { label: 'Bills',        icon: '📄', path: '/bills' },
  { label: 'Reports',      icon: '📊', path: '/reports' },
  { label: 'Budgets',      icon: '🏛️', path: '/budgets' },
  { label: 'Accounts',     icon: '👤', path: '/accounts' },
  { label: 'Settings',     icon: '⚙️', path: '/settings' },
];

const initialTransactions = [
  { id: 1, icon: entertainImg, name: 'Movie tickets',     cat: 'Entertainment', date: '3/16/2026', method: 'UPI',           amount: -319,   type: 'expense' },
  { id: 2, icon: salaryImg,    name: 'Salary Credit',     cat: 'Income',        date: '15 Mar 2026', method: 'Bank Transfer', amount: 40000,  type: 'income'  },
  { id: 3, icon: shoppingImg,  name: 'Grocery Shopping',  cat: 'Shopping',      date: '14 Mar 2026', method: 'Card',          amount: -560,   type: 'expense' },
  { id: 4, icon: rechargeImg,  name: 'Mobile Recharge',   cat: 'Bills',         date: '14 Mar 2026', method: 'UPI',           amount: -299,   type: 'expense' },
  { id: 5, icon: entertainImg, name: 'Movie Tickets',     cat: 'Entertainment', date: '13 Mar 2026', method: 'Card',          amount: -260,   type: 'expense' },
  { id: 6, icon: foodImg,      name: 'Dining Out',        cat: 'Food',          date: '11 Mar 2026', method: 'Card',          amount: -600,   type: 'expense' },
  { id: 7, icon: billsImg,     name: 'D2H',               cat: 'Bills',         date: '10 Mar 2026', method: 'UPI',           amount: -399,   type: 'expense' },
  { id: 8, icon: shoppingImg,  name: 'Grocery Shopping',  cat: 'Shopping',      date: '14 Mar 2026', method: 'Card',          amount: -560,   type: 'expense' },
  { id: 9, icon: rechargeImg,  name: 'Mobile Recharge',   cat: 'Bills',         date: '14 Mar 2026', method: 'UPI',           amount: -299,   type: 'expense' },
  { id: 10,icon: foodImg,      name: 'Dining Out',        cat: 'Food',          date: '11 Mar 2026', method: 'Card',          amount: -600,   type: 'expense' },
];

const ITEMS_PER_PAGE = 6;

const TransactionsPage = () => {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState('Transactions');
  const [transactions, setTransactions] = useState(initialTransactions);
  const [search, setSearch] = useState('');
  const [dateFilter, setDateFilter] = useState('Last 7 Days');
  const [typeFilter, setTypeFilter] = useState('All');
  const [showDateDrop, setShowDateDrop] = useState(false);
  const [showTypeDrop, setShowTypeDrop] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ type: 'Income', amount: '', category: 'Food & Dining', date: '', description: '' });

  const handleNavClick = (item) => {
    setActiveNav(item.label);
    navigate(item.path);
  };

  // Show all transactions - no pagination
  const filtered = transactions.filter(t => {
    const matchSearch = t.name.toLowerCase().includes(search.toLowerCase()) || t.cat.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === 'All' || (typeFilter === 'Income' && t.type === 'income') || (typeFilter === 'Expense' && t.type === 'expense');
    return matchSearch && matchType;
  });

  const totalIncome  = transactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((s, t) => s + Math.abs(t.amount), 0);
  const netBalance   = totalIncome - totalExpense;

  const handleAddTransaction = () => {
    if (!form.amount || !form.date) return;
    const newTxn = {
      id: Date.now(),
      icon: form.type === 'Income' ? salaryImg : foodImg,
      name: form.description || form.category,
      cat: form.category,
      date: form.date,
      method: 'Manual',
      amount: form.type === 'Income' ? parseFloat(form.amount) : -parseFloat(form.amount),
      type: form.type.toLowerCase(),
    };
    setTransactions(prev => [newTxn, ...prev]);
    setShowModal(false);
    setForm({ type: 'Income', amount: '', category: 'Food & Dining', date: '', description: '' });
  };

  const handleDelete = (id) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  return (
    <div className="tp-root" style={{ backgroundImage: `url(${dashBgImg})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', backgroundAttachment: 'fixed' }}>

      {/* ── SIDEBAR ── */}
      <aside className="tp-sidebar">
        <div className="tp-sidebar-logo">
          <img src={logoImg} alt="logo" className="tp-logo-img" />
        </div>
        <nav className="tp-nav">
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`tp-nav-item ${activeNav === item.label ? 'tp-nav-item--active' : ''}`}
              onClick={() => handleNavClick(item)}
            >
              <span className="tp-nav-icon">{item.icon}</span>
              <span className="tp-nav-label">{item.label}</span>
            </button>
          ))}
        </nav>
        <button className="tp-logout" onClick={() => navigate('/login')}>
          <span>🚪</span>
          <span>Logout</span>
        </button>
      </aside>

      {/* ── MAIN ── */}
      <main className="tp-main">

        {/* Top Bar */}
        <div className="tp-topbar">
          <div>
            <h1 className="tp-page-title">Transactions</h1>
            <p className="tp-page-sub">Track all your income and expenses</p>
          </div>
          <div className="tp-topbar-right">
            <button className="tp-notif-btn">🔔<span className="tp-notif-badge"></span></button>
            <button className="tp-share-btn">⬆</button>
            <img src={girlImg} alt="user" className="tp-avatar" />
            <span className="tp-username">Lilly</span>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="tp-summary-grid">
          <div className="tp-summary-card tp-summary-card--green">
            <div className="tp-summary-info">
              <p className="tp-summary-label">Total Income</p>
              <p className="tp-summary-value tp-summary-value--green">₹ {totalIncome.toLocaleString()}.00</p>
              <p className="tp-summary-sub">All time income</p>
            </div>
            <div className="tp-summary-icon tp-summary-icon--green">↑</div>
            <svg className="tp-card-wave" viewBox="0 0 300 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0,40 C60,10 120,55 180,30 C240,5 270,45 300,35 L300,60 L0,60 Z" fill="#10B981" opacity="0.18"/>
              <path d="M0,50 C80,25 150,55 220,38 C260,28 285,48 300,44 L300,60 L0,60 Z" fill="#10B981" opacity="0.12"/>
            </svg>
          </div>
          <div className="tp-summary-card tp-summary-card--red">
            <div className="tp-summary-info">
              <p className="tp-summary-label">Total Expenses</p>
              <p className="tp-summary-value tp-summary-value--red">₹ {totalExpense.toLocaleString()}.00</p>
              <p className="tp-summary-sub">All time expenses</p>
            </div>
            <div className="tp-summary-icon tp-summary-icon--red">↓</div>
            <svg className="tp-card-wave" viewBox="0 0 300 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0,40 C60,10 120,55 180,30 C240,5 270,45 300,35 L300,60 L0,60 Z" fill="#F43F5E" opacity="0.18"/>
              <path d="M0,50 C80,25 150,55 220,38 C260,28 285,48 300,44 L300,60 L0,60 Z" fill="#F43F5E" opacity="0.12"/>
            </svg>
          </div>
          <div className="tp-summary-card tp-summary-card--blue">
            <div className="tp-summary-info">
              <p className="tp-summary-label">Net Balance</p>
              <p className="tp-summary-value tp-summary-value--blue">₹ {netBalance.toLocaleString()}.00</p>
              <p className="tp-summary-sub">Current balance</p>
            </div>
            <div className="tp-summary-icon tp-summary-icon--blue">₹</div>
            <svg className="tp-card-wave" viewBox="0 0 300 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0,40 C60,10 120,55 180,30 C240,5 270,45 300,35 L300,60 L0,60 Z" fill="#6C4CF1" opacity="0.18"/>
              <path d="M0,50 C80,25 150,55 220,38 C260,28 285,48 300,44 L300,60 L0,60 Z" fill="#6C4CF1" opacity="0.12"/>
            </svg>
          </div>
        </div>

        {/* Search + Filters + Add */}
        <div className="tp-section-card">
          <div className="tp-filters">
            <input
              className="tp-search"
              placeholder="Search Transactions"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />

            {/* Date Filter Dropdown */}
            <div className="tp-dropdown-wrap">
              <button className="tp-dropdown-btn" onClick={() => { setShowDateDrop(!showDateDrop); setShowTypeDrop(false); }}>
                {dateFilter} <span>{showDateDrop ? '▲' : '▼'}</span>
              </button>
              {showDateDrop && (
                <div className="tp-dropdown-menu">
                  {['Last 7 Days', 'Last 30 Days', 'Last 90 Days', 'Custom Range'].map(opt => (
                    <div key={opt} className={`tp-dropdown-item ${dateFilter === opt ? 'tp-dropdown-item--active' : ''}`}
                      onClick={() => { setDateFilter(opt); setShowDateDrop(false); }}>
                      {opt}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Type Filter Dropdown */}
            <div className="tp-dropdown-wrap">
              <button className="tp-dropdown-btn" onClick={() => { setShowTypeDrop(!showTypeDrop); setShowDateDrop(false); }}>
                {typeFilter} <span>{showTypeDrop ? '▲' : '▼'}</span>
              </button>
              {showTypeDrop && (
                <div className="tp-dropdown-menu">
                  {['All', 'Income', 'Expense'].map(opt => (
                    <div key={opt} className={`tp-dropdown-item ${typeFilter === opt ? 'tp-dropdown-item--active' : ''}`}
                      onClick={() => { setTypeFilter(opt); setShowTypeDrop(false); }}>
                      {opt}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button className="tp-add-btn" onClick={() => setShowModal(true)}>
              + Add Transaction
            </button>
          </div>

          {/* Transaction List */}
          <h2 className="tp-section-title">Transaction</h2>
          <div className="tp-txn-list">
            {filtered.map(txn => (
              <div key={txn.id} className="tp-txn-row">
                <img src={txn.icon} alt={txn.name} className="tp-txn-icon" />
                <div className="tp-txn-info">
                  <p className="tp-txn-name">{txn.name}</p>
                  <p className="tp-txn-sub">{txn.cat} • {txn.date} • {txn.method}</p>
                </div>
                <span className={`tp-txn-amount ${txn.amount > 0 ? 'tp-txn-amount--income' : 'tp-txn-amount--expense'}`}>
                  {txn.amount > 0 ? `+₹ ${txn.amount.toLocaleString()}.00` : `-₹ ${Math.abs(txn.amount).toLocaleString()}.00`}
                </span>
                <div className="tp-txn-actions">
                  <button className="tp-edit-btn">✏️</button>
                  <button className="tp-del-btn" onClick={() => handleDelete(txn.id)}>🗑️</button>
                </div>
              </div>
            ))}
          </div>

          {/* No pagination - all on one page */}
        </div>

        {/* Footer */}
        <div className="tp-footer">
          <p>© 2026 Smart Finance. All rights reserved.</p>
          <div className="tp-footer-links">
            <span>Privacy Policy</span><span>Terms</span><span>Help Center</span><span>Contact</span>
          </div>
        </div>
      </main>

      {/* ── ADD TRANSACTION MODAL ── */}
      {showModal && (
        <div className="tp-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="tp-modal" onClick={e => e.stopPropagation()}>
            <h2 className="tp-modal-title">Add Transaction</h2>
            <div className="tp-modal-grid">
              <div className="tp-modal-field">
                <label>Type</label>
                <select value={form.type} onChange={e => setForm({...form, type: e.target.value})}>
                  <option>Income</option>
                  <option>Expense</option>
                </select>
              </div>
              <div className="tp-modal-field">
                <label>Amount</label>
                <input type="number" placeholder="₹ 0" value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} />
              </div>
              <div className="tp-modal-field">
                <label>Category</label>
                <select value={form.category} onChange={e => setForm({...form, category: e.target.value})}>
                  <option>Food & Dining</option>
                  <option>Shopping</option>
                  <option>Entertainment</option>
                  <option>Bills</option>
                  <option>Transportation</option>
                  <option>Income</option>
                </select>
              </div>
              <div className="tp-modal-field">
                <label>Date</label>
                <input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} />
              </div>
              <div className="tp-modal-field tp-modal-field--full">
                <label>Description</label>
                <input type="text" placeholder="Dining Out" value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
              </div>
            </div>
            <div className="tp-modal-actions">
              <button className="tp-modal-back" onClick={() => setShowModal(false)}>Back</button>
              <button className="tp-modal-add" onClick={handleAddTransaction}>Add</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TransactionsPage;
