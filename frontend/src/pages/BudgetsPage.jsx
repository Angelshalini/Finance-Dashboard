import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './BudgetsPage.css';

import logoImg    from '../assets/images/images/logo.png';
import girlImg    from '../assets/images/images/photo-1770364022652-f3af53a889d0.jpg';
import dashBgImg  from '../assets/images/images/dashboard-bg .png';
import foodImg    from '../assets/images/images/food.png';
import transportImg from '../assets/images/images/transport.png';
import entertainImg from '../assets/images/images/Entertainment.png';

const navItems = [
  { label: 'Dashboard',    icon: '🏠', path: '/dashboard' },
  { label: 'Transactions', icon: '💳', path: '/transactions' },
  { label: 'Bills',        icon: '📄', path: '/bills' },
  { label: 'Reports',      icon: '📊', path: '/reports' },
  { label: 'Budgets',      icon: '🏛️', path: '/budgets' },
  { label: 'Accounts',     icon: '👤', path: '/accounts' },
  { label: 'Settings',     icon: '⚙️', path: '/settings' },
];

const CATEGORIES = [
  'Food & Dining',
  'Transportation',
  'Entertainment',
  'Shopping',
  'Bills & Utilities',
  'Health & Fitness',
  'Education',
  'Others',
];

const ALERT_OPTIONS = ['25%', '50%', '75%', '90%'];

const categoryIcon = {
  'Food & Dining':    foodImg,
  'Transportation':   transportImg,
  'Entertainment':    entertainImg,
};

const initialBudgets = [
  {
    id: 1,
    category: 'Food & Dining',
    amount: 1500,
    spent: 1250,
    startDate: '2026-03-02',
    endDate:   '2026-04-02',
    alert: '50%',
  },
  {
    id: 2,
    category: 'Transportation',
    amount: 500,
    spent: 260,
    startDate: '2026-03-12',
    endDate:   '2026-04-12',
    alert: '75%',
  },
  {
    id: 3,
    category: 'Entertainment',
    amount: 300,
    spent: 160,
    startDate: '2026-03-05',
    endDate:   '2026-04-01',
    alert: '50%',
  },
];

const emptyForm = {
  category:  'Food & Dining',
  amount:    '',
  startDate: '',
  endDate:   '',
  alert:     '50%',
};

const formatDate = (iso) => {
  if (!iso) return '';
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y}`;
};

const BudgetsPage = () => {
  const navigate = useNavigate();
  const [activeNav, setActiveNav]   = useState('Budgets');
  const [budgets, setBudgets]       = useState(initialBudgets);
  const [showModal, setShowModal]   = useState(false);
  const [editingId, setEditingId]   = useState(null);
  const [form, setForm]             = useState(emptyForm);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  /* ── Nav ── */
  const handleNavClick = (item) => {
    setActiveNav(item.label);
    navigate(item.path);
  };

  /* ── Open Add Modal ── */
  const openAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  /* ── Open Edit Modal ── */
  const openEdit = (budget) => {
    setEditingId(budget.id);
    setForm({
      category:  budget.category,
      amount:    String(budget.amount),
      startDate: budget.startDate,
      endDate:   budget.endDate,
      alert:     budget.alert,
    });
    setShowModal(true);
  };

  /* ── Save (Add or Edit) ── */
  const handleSave = () => {
    if (!form.category || !form.amount || !form.startDate || !form.endDate) return;

    if (editingId !== null) {
      setBudgets((prev) =>
        prev.map((b) =>
          b.id === editingId
            ? { ...b, category: form.category, amount: Number(form.amount), startDate: form.startDate, endDate: form.endDate, alert: form.alert }
            : b
        )
      );
    } else {
      const newBudget = {
        id:        Date.now(),
        category:  form.category,
        amount:    Number(form.amount),
        spent:     0,
        startDate: form.startDate,
        endDate:   form.endDate,
        alert:     form.alert,
      };
      setBudgets((prev) => [...prev, newBudget]);
    }
    setShowModal(false);
  };

  /* ── Delete ── */
  const handleDelete = (id) => {
    setBudgets((prev) => prev.filter((b) => b.id !== id));
    setDeleteConfirmId(null);
  };

  /* ── Progress helpers ── */
  const getPercent = (spent, amount) => Math.min(Math.round((spent / amount) * 100), 100);

  const getBarColor = (pct) => {
    if (pct >= 90) return '#F59E0B';
    if (pct >= 75) return '#F59E0B';
    return '#10B981';
  };

  const isNearLimit = (pct) => pct >= 75;

  return (
    <div
      className="bg-root"
      style={{
        backgroundImage: `url(${dashBgImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* ══ SIDEBAR ══ */}
      <aside className="bg-sidebar">
        <div className="bg-sidebar-logo">
          <img src={logoImg} alt="logo" className="bg-logo-img" />
        </div>
        <nav className="bg-nav">
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`bg-nav-item ${activeNav === item.label ? 'bg-nav-item--active' : ''}`}
              onClick={() => handleNavClick(item)}
            >
              <span className="bg-nav-icon">{item.icon}</span>
              <span className="bg-nav-label">{item.label}</span>
            </button>
          ))}
        </nav>
        <button className="bg-logout" onClick={() => navigate('/login')}>
          <span className="bg-nav-icon">🚪</span>
          <span>Logout</span>
        </button>
      </aside>

      {/* ══ MAIN ══ */}
      <main className="bg-main">
        {/* Top Bar */}
        <div className="bg-topbar">
          <div>
            <h1 className="bg-page-title">Budgets</h1>
            <p className="bg-page-sub">Set and track spending limits</p>
          </div>
          <div className="bg-topbar-right">
            <button className="bg-share-btn">⬆</button>
            <img src={girlImg} alt="user" className="bg-avatar" />
            <span className="bg-username">Lilly</span>
          </div>
        </div>

        {/* Add Button */}
        <div className="bg-add-row">
          <button className="bg-add-btn" onClick={openAdd}>+ Add New Budget</button>
        </div>

        {/* Budget Cards */}
        <div className="bg-cards">
          {budgets.map((b) => {
            const pct = getPercent(b.spent, b.amount);
            const barColor = getBarColor(pct);
            const near = isNearLimit(pct);
            const remaining = b.amount - b.spent;
            const icon = categoryIcon[b.category];

            return (
              <div key={b.id} className="bg-card">
                <div className="bg-card-header">
                  <div className="bg-card-left">
                    {icon ? (
                      <img src={icon} alt={b.category} className="bg-card-icon" />
                    ) : (
                      <div className="bg-card-icon-placeholder">💰</div>
                    )}
                    <div>
                      <p className="bg-card-name">{b.category}</p>
                      <p className="bg-card-dates">
                        {formatDate(b.startDate)}-{formatDate(b.endDate)}
                      </p>
                    </div>
                  </div>
                  <div className="bg-card-actions">
                    <button className="bg-action-btn" onClick={() => openEdit(b)} title="Edit">✏️</button>
                    <button className="bg-action-btn bg-action-btn--del" onClick={() => setDeleteConfirmId(b.id)} title="Delete">🗑️</button>
                  </div>
                </div>

                <div className="bg-card-spent-row">
                  <span className="bg-card-spent">Spent: ₹{b.spent.toFixed(2)}</span>
                  <span className="bg-card-limit">Limit: ₹{b.amount.toFixed(2)}</span>
                </div>

                <div className="bg-progress-track">
                  <div
                    className="bg-progress-fill"
                    style={{ width: `${pct}%`, background: barColor }}
                  />
                </div>

                <div className="bg-card-bottom">
                  <span className="bg-pct-label">{pct}% used</span>
                  {near && (
                    <span className="bg-near-badge">⚠ Near Limit</span>
                  )}
                </div>

                <p className="bg-remaining" style={{ color: remaining < 0 ? '#F43F5E' : '#6C4CF1' }}>
                  Remaining: ₹{remaining.toFixed(2)}
                </p>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="bg-footer">
          <p>© 2026 Smart Finance. All rights reserved.</p>
          <div className="bg-footer-links">
            <span>Privacy Policy</span>
            <span>Terms</span>
            <span>Help Center</span>
            <span>Contact</span>
          </div>
        </div>
      </main>

      {/* ══ EDIT / ADD MODAL ══ */}
      {showModal && (
        <div className="bg-overlay" onClick={() => setShowModal(false)}>
          <div className="bg-modal" onClick={(e) => e.stopPropagation()}>
            <h2 className="bg-modal-title">{editingId !== null ? 'Edit Budget' : 'Add New Budget'}</h2>

            <div className="bg-modal-grid">
              {/* Category */}
              <div className="bg-field">
                <label className="bg-label">Category*</label>
                <select
                  className="bg-select"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              {/* Budget Amount */}
              <div className="bg-field">
                <label className="bg-label">Budget Amount</label>
                <div className="bg-amount-wrap">
                  <span className="bg-rupee">₹</span>
                  <input
                    className="bg-input bg-input--amount"
                    type="number"
                    placeholder="0"
                    value={form.amount}
                    onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  />
                </div>
              </div>

              {/* Start Date */}
              <div className="bg-field">
                <label className="bg-label">Start Date</label>
                <input
                  className="bg-input"
                  type="date"
                  value={form.startDate}
                  onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                />
              </div>

              {/* End Date */}
              <div className="bg-field">
                <label className="bg-label">End Date</label>
                <input
                  className="bg-input"
                  type="date"
                  value={form.endDate}
                  onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                />
              </div>
            </div>

            {/* Alert */}
            <div className="bg-field bg-field--full">
              <label className="bg-label">Alert me when I reach</label>
              <select
                className="bg-select bg-select--alert"
                value={form.alert}
                onChange={(e) => setForm({ ...form, alert: e.target.value })}
              >
                {ALERT_OPTIONS.map((a) => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>
            </div>

            <div className="bg-modal-actions">
              <button className="bg-cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="bg-save-btn" onClick={handleSave}>Save Budget</button>
            </div>
          </div>
        </div>
      )}

      {/* ══ DELETE CONFIRM ══ */}
      {deleteConfirmId !== null && (
        <div className="bg-overlay" onClick={() => setDeleteConfirmId(null)}>
          <div className="bg-modal bg-modal--sm" onClick={(e) => e.stopPropagation()}>
            <h2 className="bg-modal-title">Delete Budget?</h2>
            <p className="bg-modal-sub">This action cannot be undone.</p>
            <div className="bg-modal-actions">
              <button className="bg-cancel-btn" onClick={() => setDeleteConfirmId(null)}>Cancel</button>
              <button className="bg-delete-confirm-btn" onClick={() => handleDelete(deleteConfirmId)}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BudgetsPage;
