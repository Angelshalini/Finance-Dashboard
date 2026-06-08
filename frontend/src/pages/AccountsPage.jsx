import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './AccountsPage.css';

import logoImg     from '../assets/images/images/logo.png';
import girlImg     from '../assets/images/images/photo-1770364022652-f3af53a889d0.jpg';
import sbiImg      from '../assets/images/images/indian-overseas-bank-logo-png_seeklogo-423270.png';
import iobImg      from '../assets/images/images/indian-overseas-bank-logo-png_seeklogo-423270.png';
import bankImg     from '../assets/images/images/Bank.png';
import walletImg   from '../assets/images/images/wallet.png';
import upiImg      from '../assets/images/images/UPI.png';
import cardImg     from '../assets/images/images/card.png';

const navItems = [
  { label: 'Dashboard',    icon: '🏠', path: '/dashboard' },
  { label: 'Transactions', icon: '💳', path: '/transactions' },
  { label: 'Bills',        icon: '📄', path: '/bills' },
  { label: 'Reports',      icon: '📊', path: '/reports' },
  { label: 'Budgets',      icon: '🏛️', path: '/budgets' },
  { label: 'Accounts',     icon: '👤', path: '/accounts' },
  { label: 'Settings',     icon: '⚙️', path: '/settings' },
];

const ACCOUNT_TYPES  = ['Bank', 'Credit Card', 'UPI', 'Wallet'];
const BANK_PROVIDERS = ['SBI', 'IOB', 'HDFC', 'ICICI', 'Axis', 'Kotak', 'PNB', 'BOI', 'Other'];
const UPI_PROVIDERS  = ['GPay', 'PhonePe', 'Paytm', 'BHIM', 'Other'];
const CARD_PROVIDERS = ['IOB', 'SBI', 'HDFC', 'ICICI', 'Axis', 'Other'];

const initialAccounts = [
  {
    id: 1,
    type: 'Bank',
    holderName: 'Lilly',
    accountType: 'Saving Account',
    accountNumber: 'xxxxxxxxxx12',
    provider: 'SBI',
    balance: 25000,
  },
  {
    id: 2,
    type: 'Credit Card',
    holderName: 'Lilly',
    accountType: 'Savings Account',
    accountNumber: 'xxxxxxxxx32',
    provider: 'IOB',
    balance: 28000,
  },
  {
    id: 3,
    type: 'UPI',
    holderName: 'Lilly',
    accountType: 'Savings Account',
    accountNumber: '1234567890@ybl',
    provider: 'IOB',
    balance: 28000,
  },
];

const emptyForm = {
  type: 'Bank',
  holderName: '',
  accountType: '',
  accountNumber: '',
  provider: 'SBI',
  balance: '',
};

const typeIcon = {
  'Bank':        bankImg,
  'Credit Card': cardImg,
  'UPI':         upiImg,
  'Wallet':      walletImg,
};

const typeColor = {
  'Bank':        { bg: '#D1FAE5', icon: '#10B981' },
  'Credit Card': { bg: '#FFE4E6', icon: '#F43F5E' },
  'UPI':         { bg: '#EDE9FE', icon: '#6C4CF1' },
  'Wallet':      { bg: '#FEF3C7', icon: '#F59E0B' },
};

const AccountsPage = () => {
  const navigate = useNavigate();
  const [activeNav, setActiveNav]       = useState('Accounts');
  const [accounts, setAccounts]         = useState(initialAccounts);
  const [showModal, setShowModal]       = useState(false);
  const [editingId, setEditingId]       = useState(null);
  const [form, setForm]                 = useState(emptyForm);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  /* ── Summary totals ── */
  const totalBalance  = accounts.reduce((s, a) => s + a.balance, 0);
  const bankAccounts  = accounts.filter(a => a.type === 'Bank');
  const upiAccounts   = accounts.filter(a => a.type === 'UPI');
  const cardAccounts  = accounts.filter(a => a.type === 'Credit Card');
  const bankBalance   = bankAccounts.reduce((s, a) => s + a.balance, 0);
  const upiBalance    = upiAccounts.reduce((s, a) => s + a.balance, 0);
  const cardBalance   = cardAccounts.reduce((s, a) => s + a.balance, 0);

  /* ── Nav ── */
  const handleNavClick = (item) => {
    setActiveNav(item.label);
    navigate(item.path);
  };

  /* ── Open Add ── */
  const openAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  /* ── Open Edit ── */
  const openEdit = (acc) => {
    setEditingId(acc.id);
    setForm({
      type:          acc.type,
      holderName:    acc.holderName,
      accountType:   acc.accountType,
      accountNumber: acc.accountNumber,
      provider:      acc.provider,
      balance:       String(acc.balance),
    });
    setShowModal(true);
  };

  /* ── Save ── */
  const handleSave = () => {
    if (!form.holderName || !form.accountNumber || !form.provider) return;
    if (editingId !== null) {
      setAccounts(prev =>
        prev.map(a =>
          a.id === editingId
            ? { ...a, ...form, balance: Number(form.balance) }
            : a
        )
      );
    } else {
      setAccounts(prev => [
        ...prev,
        { id: Date.now(), ...form, balance: Number(form.balance) || 0 },
      ]);
    }
    setShowModal(false);
  };

  /* ── Delete ── */
  const handleDelete = (id) => {
    setAccounts(prev => prev.filter(a => a.id !== id));
    setDeleteConfirmId(null);
  };

  /* ── Provider options by type ── */
  const providerOptions = () => {
    if (form.type === 'UPI')         return UPI_PROVIDERS;
    if (form.type === 'Credit Card') return CARD_PROVIDERS;
    return BANK_PROVIDERS;
  };

  /* ── Group accounts by type ── */
  const grouped = ACCOUNT_TYPES.reduce((acc, t) => {
    const list = accounts.filter(a => a.type === t);
    if (list.length) acc[t] = list;
    return acc;
  }, {});

  return (
    <div className="ac-root">
      {/* ══ SIDEBAR ══ */}
      <aside className="ac-sidebar">
        <div className="ac-sidebar-logo">
          <img src={logoImg} alt="logo" className="ac-logo-img" />
        </div>
        <nav className="ac-nav">
          {navItems.map(item => (
            <button
              key={item.label}
              className={`ac-nav-item ${activeNav === item.label ? 'ac-nav-item--active' : ''}`}
              onClick={() => handleNavClick(item)}
            >
              <span className="ac-nav-icon">{item.icon}</span>
              <span className="ac-nav-label">{item.label}</span>
            </button>
          ))}
        </nav>
        <button className="ac-logout" onClick={() => navigate('/login')}>
          <span className="ac-nav-icon">🚪</span>
          <span>Logout</span>
        </button>
      </aside>

      {/* ══ MAIN ══ */}
      <main className="ac-main">

        {/* Top Bar */}
        <div className="ac-topbar">
          <div>
            <h1 className="ac-page-title">Accounts</h1>
            <p className="ac-page-sub">Manage your bank, wallet, and payment methods</p>
          </div>
          <div className="ac-topbar-right">
            <button className="ac-share-btn">⬆</button>
            <img src={girlImg} alt="user" className="ac-avatar" />
            <span className="ac-username">Lilly</span>
          </div>
        </div>

        {/* ── Summary Cards ── */}
        <div className="ac-summary-grid">
          {/* Total Balance */}
          <div className="ac-sum-card ac-sum-card--green">
            <div className="ac-sum-info">
              <p className="ac-sum-label">Total Balance</p>
              <p className="ac-sum-value" style={{ color: '#10B981' }}>
                ₹{totalBalance.toLocaleString('en-IN')}.00
              </p>
              <p className="ac-sum-sub">All Accounts</p>
            </div>
            <div className="ac-sum-icon" style={{ background: '#D1FAE5', color: '#10B981' }}>
              <img src={bankImg} alt="" style={{ width: 22, height: 22, objectFit: 'contain' }} />
            </div>
            <svg className="ac-card-wave" viewBox="0 0 300 60" preserveAspectRatio="none">
              <path d="M0,40 C60,10 120,55 180,30 C240,5 270,45 300,35 L300,60 L0,60 Z" fill="#10B981" opacity="0.18"/>
              <path d="M0,50 C80,25 150,55 220,38 C260,28 285,48 300,44 L300,60 L0,60 Z" fill="#10B981" opacity="0.12"/>
            </svg>
          </div>

          {/* Bank Accounts */}
          <div className="ac-sum-card ac-sum-card--red">
            <div className="ac-sum-info">
              <p className="ac-sum-label">Bank Accounts</p>
              <p className="ac-sum-value" style={{ color: '#F43F5E' }}>
                ₹{bankBalance.toLocaleString('en-IN')}.00
              </p>
              <p className="ac-sum-sub">{bankAccounts.length} Account{bankAccounts.length !== 1 ? 's' : ''}</p>
            </div>
            <div className="ac-sum-icon" style={{ background: '#FFE4E6', color: '#F43F5E' }}>
              <img src={bankImg} alt="" style={{ width: 22, height: 22, objectFit: 'contain' }} />
            </div>
            <svg className="ac-card-wave" viewBox="0 0 300 60" preserveAspectRatio="none">
              <path d="M0,40 C60,10 120,55 180,30 C240,5 270,45 300,35 L300,60 L0,60 Z" fill="#F43F5E" opacity="0.18"/>
              <path d="M0,50 C80,25 150,55 220,38 C260,28 285,48 300,44 L300,60 L0,60 Z" fill="#F43F5E" opacity="0.12"/>
            </svg>
          </div>

          {/* UPI Balance */}
          <div className="ac-sum-card ac-sum-card--purple">
            <div className="ac-sum-info">
              <p className="ac-sum-label">UPI Balance</p>
              <p className="ac-sum-value" style={{ color: '#6C4CF1' }}>
                ₹{upiBalance.toLocaleString('en-IN')}.00
              </p>
              <p className="ac-sum-sub">{upiAccounts.length} UPI ID</p>
            </div>
            <div className="ac-sum-icon" style={{ background: '#EDE9FE', color: '#6C4CF1' }}>
              <img src={upiImg} alt="" style={{ width: 22, height: 22, objectFit: 'contain' }} />
            </div>
            <svg className="ac-card-wave" viewBox="0 0 300 60" preserveAspectRatio="none">
              <path d="M0,40 C60,10 120,55 180,30 C240,5 270,45 300,35 L300,60 L0,60 Z" fill="#6C4CF1" opacity="0.18"/>
              <path d="M0,50 C80,25 150,55 220,38 C260,28 285,48 300,44 L300,60 L0,60 Z" fill="#6C4CF1" opacity="0.12"/>
            </svg>
          </div>

          {/* Credit Card */}
          <div className="ac-sum-card ac-sum-card--yellow">
            <div className="ac-sum-info">
              <p className="ac-sum-label">Credit Card</p>
              <p className="ac-sum-value" style={{ color: '#F59E0B' }}>
                ₹{cardBalance.toLocaleString('en-IN')}.00
              </p>
              <p className="ac-sum-sub">{cardAccounts.length} Card{cardAccounts.length !== 1 ? 's' : ''}</p>
            </div>
            <div className="ac-sum-icon" style={{ background: '#FEF3C7', color: '#F59E0B' }}>
              <img src={cardImg} alt="" style={{ width: 22, height: 22, objectFit: 'contain' }} />
            </div>
            <svg className="ac-card-wave" viewBox="0 0 300 60" preserveAspectRatio="none">
              <path d="M0,40 C60,10 120,55 180,30 C240,5 270,45 300,35 L300,60 L0,60 Z" fill="#F59E0B" opacity="0.18"/>
              <path d="M0,50 C80,25 150,55 220,38 C260,28 285,48 300,44 L300,60 L0,60 Z" fill="#F59E0B" opacity="0.12"/>
            </svg>
          </div>
        </div>

        {/* ── Account Groups ── */}
        {Object.entries(grouped).map(([type, list]) => (
          <div key={type} className="ac-section">
            {/* Section Header */}
            <div className="ac-section-header">
              <div className="ac-section-title-row">
                <div
                  className="ac-section-icon"
                  style={{
                    background: typeColor[type]?.bg || '#EDE9FE',
                    color: typeColor[type]?.icon || '#6C4CF1',
                  }}
                >
                  <img src={typeIcon[type] || bankImg} alt={type} style={{ width: 20, height: 20, objectFit: 'contain' }} />
                </div>
                <h2 className="ac-section-title">
                  {type === 'Bank' ? 'Bank Accounts' : type === 'Credit Card' ? 'Credit Card' : type}
                </h2>
              </div>
              {type === 'Bank' && (
                <button className="ac-add-btn" onClick={openAdd}>Add New Account</button>
              )}
            </div>

            {/* Account Cards */}
            {list.map(acc => (
              <div key={acc.id} className="ac-card">
                <div className="ac-card-left">
                  <div className="ac-card-logo-wrap">
                    <img src={iobImg} alt={acc.provider} className="ac-card-logo" />
                  </div>
                  <div className="ac-card-info">
                    <p className="ac-card-provider">{acc.provider === 'SBI' ? 'State Bank of India' : acc.provider}</p>
                    <p className="ac-card-type">{acc.accountType}</p>
                    <p className="ac-card-number">
                      {acc.type === 'UPI' ? `UPI ID: ${acc.accountNumber}` : acc.accountNumber}
                    </p>
                    <p className="ac-card-balance">₹{acc.balance.toLocaleString('en-IN')}</p>
                  </div>
                </div>
                <div className="ac-card-actions">
                  <button className="ac-action-btn" onClick={() => openEdit(acc)} title="Edit">✏️</button>
                  <button className="ac-action-btn ac-action-btn--del" onClick={() => setDeleteConfirmId(acc.id)} title="Delete">🗑️</button>
                </div>
              </div>
            ))}
          </div>
        ))}

        {/* Footer */}
        <div className="ac-footer">
          <p>© 2026 Smart Finance. All rights reserved.</p>
          <div className="ac-footer-links">
            <span>Privacy Policy</span>
            <span>Terms</span>
            <span>Help Center</span>
            <span>Contact</span>
          </div>
        </div>
      </main>

      {/* ══ ADD / EDIT MODAL ══ */}
      {showModal && (
        <div className="ac-overlay" onClick={() => setShowModal(false)}>
          <div className="ac-modal" onClick={e => e.stopPropagation()}>
            <h2 className="ac-modal-title">
              {editingId !== null ? 'Edit Account' : 'Add New Account'}
            </h2>

            <div className="ac-modal-grid">
              {/* Type */}
              <div className="ac-field">
                <label className="ac-label">Type*</label>
                <select
                  className="ac-select"
                  value={form.type}
                  onChange={e => setForm({ ...form, type: e.target.value, provider: providerOptions()[0] })}
                >
                  {ACCOUNT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              {/* Account Holder Name */}
              <div className="ac-field">
                <label className="ac-label">Account Holder Name</label>
                <input
                  className="ac-input"
                  type="text"
                  placeholder="Enter account holder name"
                  value={form.holderName}
                  onChange={e => setForm({ ...form, holderName: e.target.value })}
                />
              </div>

              {/* Account Type */}
              <div className="ac-field">
                <label className="ac-label">Account Type</label>
                <input
                  className="ac-input"
                  type="text"
                  placeholder="e.g., savings account"
                  value={form.accountType}
                  onChange={e => setForm({ ...form, accountType: e.target.value })}
                />
              </div>

              {/* Account Number / UPI ID */}
              <div className="ac-field">
                <label className="ac-label">
                  {form.type === 'UPI' ? 'UPI ID*' : 'Account Number/UPI ID*'}
                </label>
                <input
                  className="ac-input"
                  type="text"
                  placeholder={form.type === 'UPI' ? 'Enter UPI ID' : 'Enter AC number'}
                  value={form.accountNumber}
                  onChange={e => setForm({ ...form, accountNumber: e.target.value })}
                />
              </div>

              {/* Provider */}
              <div className="ac-field">
                <label className="ac-label">Provider*</label>
                <select
                  className="ac-select"
                  value={form.provider}
                  onChange={e => setForm({ ...form, provider: e.target.value })}
                >
                  {providerOptions().map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>

              {/* Balance */}
              <div className="ac-field">
                <label className="ac-label">
                  {editingId !== null ? 'Balance' : 'Initial Balance'}
                </label>
                <div className="ac-amount-wrap">
                  <span className="ac-rupee">₹</span>
                  <input
                    className="ac-input ac-input--amount"
                    type="number"
                    placeholder="0"
                    value={form.balance}
                    onChange={e => setForm({ ...form, balance: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <div className="ac-modal-actions">
              <button className="ac-cancel-btn" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="ac-save-btn" onClick={handleSave}>
                {editingId !== null ? 'Save' : 'Add Account'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ══ DELETE CONFIRM ══ */}
      {deleteConfirmId !== null && (
        <div className="ac-overlay" onClick={() => setDeleteConfirmId(null)}>
          <div className="ac-modal ac-modal--sm" onClick={e => e.stopPropagation()}>
            <h2 className="ac-modal-title">Delete Account?</h2>
            <p className="ac-modal-sub">This action cannot be undone.</p>
            <div className="ac-modal-actions">
              <button className="ac-cancel-btn" onClick={() => setDeleteConfirmId(null)}>Cancel</button>
              <button className="ac-delete-btn" onClick={() => handleDelete(deleteConfirmId)}>Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AccountsPage;
