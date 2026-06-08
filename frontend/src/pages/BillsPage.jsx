import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './BillsPage.css';

import logoImg        from '../assets/images/images/logo.png';
import girlImg        from '../assets/images/images/photo-1770364022652-f3af53a889d0.jpg';
import dashBgImg      from '../assets/images/images/dashboard-bg .png';
import electricityImg from '../assets/images/images/ELECTRICITY BILL.png';
import gasImg         from '../assets/images/images/GAS BILL.png';
import internetImg    from '../assets/images/images/INTERNET BILL.png';
import rechargeImg    from '../assets/images/images/RECHANRGE BILL.png';

const navItems = [
  { label: 'Dashboard',    icon: '🏠', path: '/dashboard' },
  { label: 'Transactions', icon: '💳', path: '/transactions' },
  { label: 'Bills',        icon: '📄', path: '/bills' },
  { label: 'Reports',      icon: '📊', path: '/reports' },
  { label: 'Budgets',      icon: '🏛️', path: '/budgets' },
  { label: 'Accounts',     icon: '👤', path: '/accounts' },
  { label: 'Settings',     icon: '⚙️', path: '/settings' },
];

const initialBills = [
  { id: 1, icon: electricityImg, name: 'Electricity Bill', idNo: 'EB-123456', due: '28 Mar 2026', amount: 1200, status: 'Pending' },
  { id: 2, icon: gasImg,         name: 'Gas Bill',         idNo: 'GB-567890', due: '25 Mar 2026', amount: 800,  status: 'Paid'    },
  { id: 3, icon: internetImg,    name: 'Internet Bill',    idNo: 'IB-112233', due: '20 Mar 2026', amount: 500,  status: 'Pending' },
  { id: 4, icon: rechargeImg,    name: 'Mobile Recharge',  idNo: 'XXXXXXXX98',due: '20 Feb 2026', amount: 399,  status: 'Expired' },
];

const emptyForm = {
  billName: 'Electricity Bill(TNEB)',
  consumerId: '',
  holderName: '',
  lastRecharge: '',
  dueDate: '',
  amount: '',
};

const BillsPage = () => {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState('Bills');
  const [bills, setBills] = useState(initialBills);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const handleNavClick = (item) => {
    setActiveNav(item.label);
    navigate(item.path);
  };

  const totalBills   = bills.reduce((s, b) => s + b.amount, 0);
  const paidBills    = bills.filter(b => b.status === 'Paid').reduce((s, b) => s + b.amount, 0);
  const pendingBills = bills.filter(b => b.status === 'Pending').reduce((s, b) => s + b.amount, 0);

  const handleAddBill = () => {
    if (!form.consumerId || !form.amount) return;
    const iconMap = {
      'Electricity Bill(TNEB)': electricityImg,
      'Gas Bill': gasImg,
      'Internet Bill': internetImg,
      'Mobile Recharge': rechargeImg,
    };
    const newBill = {
      id: Date.now(),
      icon: iconMap[form.billName] || electricityImg,
      name: form.billName.replace('(TNEB)', '').trim(),
      idNo: form.consumerId,
      due: form.dueDate || 'TBD',
      amount: parseFloat(form.amount) || 0,
      status: 'Pending',
    };
    setBills(prev => [newBill, ...prev]);
    setShowModal(false);
    setForm(emptyForm);
  };

  const handlePayNow = (id) => {
    setBills(prev => prev.map(b => b.id === id ? { ...b, status: 'Paid' } : b));
  };

  const statusColor = (status) => {
    if (status === 'Paid')    return 'bp-status--paid';
    if (status === 'Pending') return 'bp-status--pending';
    return 'bp-status--expired';
  };

  return (
    <div className="bp-root" style={{ backgroundImage: `url(${dashBgImg})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat', backgroundAttachment: 'fixed' }}>

      {/* ── SIDEBAR ── */}
      <aside className="bp-sidebar">
        <div className="bp-sidebar-logo">
          <img src={logoImg} alt="logo" className="bp-logo-img" />
        </div>
        <nav className="bp-nav">
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`bp-nav-item ${activeNav === item.label ? 'bp-nav-item--active' : ''}`}
              onClick={() => handleNavClick(item)}
            >
              <span className="bp-nav-icon">{item.icon}</span>
              <span className="bp-nav-label">{item.label}</span>
            </button>
          ))}
        </nav>
        <button className="bp-logout" onClick={() => navigate('/login')}>
          <span>🚪</span><span>Logout</span>
        </button>
      </aside>

      {/* ── MAIN ── */}
      <main className="bp-main">

        {/* Top Bar */}
        <div className="bp-topbar">
          <div>
            <h1 className="bp-page-title">Bills</h1>
            <p className="bp-page-sub">Track and manage all your recurring payments</p>
          </div>
          <div className="bp-topbar-right">
            <button className="bp-notif-btn">🔔<span className="bp-notif-badge"></span></button>
            <button className="bp-share-btn">⬆</button>
            <img src={girlImg} alt="user" className="bp-avatar" />
            <span className="bp-username">Lilly</span>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="bp-summary-grid">
          <div className="bp-summary-card bp-summary-card--blue">
            <div className="bp-summary-info">
              <p className="bp-summary-label">Total Bills</p>
              <p className="bp-summary-value bp-summary-value--blue">₹ {totalBills.toLocaleString()}</p>
              <p className="bp-summary-sub">Current balance</p>
            </div>
            <div className="bp-summary-icon bp-summary-icon--blue">₹</div>
            <svg className="bp-card-wave" viewBox="0 0 300 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0,40 C60,10 120,55 180,30 C240,5 270,45 300,35 L300,60 L0,60 Z" fill="#6C4CF1" opacity="0.18"/>
              <path d="M0,50 C80,25 150,55 220,38 C260,28 285,48 300,44 L300,60 L0,60 Z" fill="#6C4CF1" opacity="0.12"/>
            </svg>
          </div>
          <div className="bp-summary-card bp-summary-card--green">
            <div className="bp-summary-info">
              <p className="bp-summary-label">Paid This Month</p>
              <p className="bp-summary-value bp-summary-value--green">₹ {paidBills.toLocaleString()}</p>
              <p className="bp-summary-sub">All time income</p>
            </div>
            <div className="bp-summary-icon bp-summary-icon--green">✓</div>
            <svg className="bp-card-wave" viewBox="0 0 300 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0,40 C60,10 120,55 180,30 C240,5 270,45 300,35 L300,60 L0,60 Z" fill="#10B981" opacity="0.18"/>
              <path d="M0,50 C80,25 150,55 220,38 C260,28 285,48 300,44 L300,60 L0,60 Z" fill="#10B981" opacity="0.12"/>
            </svg>
          </div>
          <div className="bp-summary-card bp-summary-card--red">
            <div className="bp-summary-info">
              <p className="bp-summary-label">Pending Bills</p>
              <p className="bp-summary-value bp-summary-value--red">₹ {pendingBills.toLocaleString()}</p>
              <p className="bp-summary-sub">All time expenses</p>
            </div>
            <div className="bp-summary-icon bp-summary-icon--red">⏰</div>
            <svg className="bp-card-wave" viewBox="0 0 300 60" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0,40 C60,10 120,55 180,30 C240,5 270,45 300,35 L300,60 L0,60 Z" fill="#F43F5E" opacity="0.18"/>
              <path d="M0,50 C80,25 150,55 220,38 C260,28 285,48 300,44 L300,60 L0,60 Z" fill="#F43F5E" opacity="0.12"/>
            </svg>
          </div>
        </div>

        {/* Bills List */}
        <div className="bp-section-card">
          <div className="bp-section-header">
            <h2 className="bp-section-title">Your Bills</h2>
            <button className="bp-add-btn" onClick={() => setShowModal(true)}>+ Add New Bill</button>
          </div>

          <div className="bp-bills-list">
            {bills.map(bill => (
              <div key={bill.id} className="bp-bill-row">
                <div className="bp-bill-left">
                  <div className="bp-bill-icon-wrap">
                    <img src={bill.icon} alt={bill.name} className="bp-bill-icon" />
                  </div>
                  <div className="bp-bill-info">
                    <div className="bp-bill-name-row">
                      <span className="bp-bill-name">{bill.name}</span>
                      <span className={`bp-status ${statusColor(bill.status)}`}>{bill.status}</span>
                    </div>
                    <p className="bp-bill-id">ID: {bill.idNo}</p>
                    <p className="bp-bill-due">Due: {bill.due}</p>
                  </div>
                </div>
                <div className="bp-bill-right">
                  <span className={`bp-bill-amount ${bill.status === 'Paid' ? 'bp-bill-amount--paid' : 'bp-bill-amount--pending'}`}>
                    ₹{bill.amount.toLocaleString()}
                  </span>
                  {bill.status === 'Pending' && (
                    <button className="bp-paynow-btn" onClick={() => handlePayNow(bill.id)}>Pay Now</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="bp-footer">
          <p>© 2026 Smart Finance. All rights reserved.</p>
          <div className="bp-footer-links">
            <span>Privacy Policy</span><span>Terms</span><span>Help Center</span><span>Contact</span>
          </div>
        </div>
      </main>

      {/* ── ADD BILL MODAL ── */}
      {showModal && (
        <div className="bp-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="bp-modal" onClick={e => e.stopPropagation()}>
            <h2 className="bp-modal-title">Add New Bill</h2>
            <div className="bp-modal-grid">
              <div className="bp-modal-field">
                <label>Bill Name*</label>
                <select value={form.billName} onChange={e => setForm({...form, billName: e.target.value})}>
                  <option>Electricity Bill(TNEB)</option>
                  <option>Gas Bill</option>
                  <option>Internet Bill</option>
                  <option>Mobile Recharge</option>
                </select>
              </div>
              <div className="bp-modal-field">
                <label>Bill ID / Consumer Number*</label>
                <input type="text" placeholder="Enter Customer ID" value={form.consumerId} onChange={e => setForm({...form, consumerId: e.target.value})} />
              </div>
              <div className="bp-modal-field">
                <label>Account Holder Name</label>
                <input type="text" placeholder="₹ 0" value={form.holderName} onChange={e => setForm({...form, holderName: e.target.value})} />
              </div>
              <div className="bp-modal-field">
                <label>Last Recharger</label>
                <input type="text" placeholder="₹ 0" value={form.lastRecharge} onChange={e => setForm({...form, lastRecharge: e.target.value})} />
              </div>
              <div className="bp-modal-field">
                <label>Due Date</label>
                <input type="text" placeholder="₹ 0" value={form.dueDate} onChange={e => setForm({...form, dueDate: e.target.value})} />
              </div>
              <div className="bp-modal-field">
                <label>Amount</label>
                <input type="number" placeholder="₹ 0" value={form.amount} onChange={e => setForm({...form, amount: e.target.value})} />
              </div>
            </div>
            <div className="bp-modal-actions">
              <button className="bp-modal-back" onClick={() => setShowModal(false)}>Back</button>
              <button className="bp-modal-add" onClick={handleAddBill}>Add Bill</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BillsPage;
