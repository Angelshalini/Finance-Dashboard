import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './SettingsPage.css';

import logoImg  from '../assets/images/images/logo.png';
import girlImg  from '../assets/images/images/photo-1770364022652-f3af53a889d0.jpg';

const navItems = [
  { label: 'Dashboard',    icon: '🏠', path: '/dashboard' },
  { label: 'Transactions', icon: '💳', path: '/transactions' },
  { label: 'Bills',        icon: '📄', path: '/bills' },
  { label: 'Reports',      icon: '📊', path: '/reports' },
  { label: 'Budgets',      icon: '🏛️', path: '/budgets' },
  { label: 'Accounts',     icon: '👤', path: '/accounts' },
  { label: 'Settings',     icon: '⚙️', path: '/settings' },
];

const CURRENCIES = ['INR ₹', 'USD $', 'EUR €', 'SGD $'];

const SettingsPage = () => {
  const navigate  = useNavigate();
  const fileRef   = useRef(null);

  /* ── Nav ── */
  const [activeNav, setActiveNav] = useState('Settings');

  /* ── Profile ── */
  const [profile, setProfile] = useState({
    name: 'Lilly',
    email: 'lilly@gmail.com',
    phone: '12345678800',
  });
  const [avatar, setAvatar]         = useState(girlImg);
  const [profileSaved, setProfileSaved] = useState(false);

  /* ── Security ── */
  const [showPwd, setShowPwd]           = useState(false);
  const [showChangePwd, setShowChangePwd] = useState(false);
  const [pwdForm, setPwdForm]           = useState({ current: '', newPwd: '', confirm: '' });
  const [showCurrent, setShowCurrent]   = useState(false);
  const [showNew, setShowNew]           = useState(false);
  const [showConfirm, setShowConfirm]   = useState(false);
  const [pwdMsg, setPwdMsg]             = useState('');

  /* ── 2FA ── */
  const [twoFA, setTwoFA] = useState(false);

  /* ── Currency ── */
  const [currency, setCurrency] = useState('INR ₹');

  /* ── General Settings ── */
  const [general, setGeneral] = useState({
    billReminders:       true,
    budgetAlerts:        true,
    transactionAlerts:   false,
    upiConnected:        true,
    bankAccountConnected: true,
  });

  /* ── Handlers ── */
  const handleNavClick = (item) => {
    setActiveNav(item.label);
    navigate(item.path);
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file && file.size <= 500 * 1024) {
      setAvatar(URL.createObjectURL(file));
    } else if (file) {
      alert('File size must be below 500KB');
    }
  };

  const handleProfileSave = () => {
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2000);
  };

  const handleChangePwd = () => {
    if (!pwdForm.current) { setPwdMsg('Enter current password'); return; }
    if (pwdForm.newPwd.length < 6) { setPwdMsg('New password must be at least 6 characters'); return; }
    if (pwdForm.newPwd !== pwdForm.confirm) { setPwdMsg('Passwords do not match'); return; }
    setPwdMsg('Password changed successfully!');
    setPwdForm({ current: '', newPwd: '', confirm: '' });
    setTimeout(() => { setPwdMsg(''); setShowChangePwd(false); }, 1500);
  };

  const toggleGeneral = (key) => {
    setGeneral(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="st-root">
      {/* ══ SIDEBAR ══ */}
      <aside className="st-sidebar">
        <div className="st-sidebar-logo">
          <img src={logoImg} alt="logo" className="st-logo-img" />
        </div>
        <nav className="st-nav">
          {navItems.map(item => (
            <button
              key={item.label}
              className={`st-nav-item ${activeNav === item.label ? 'st-nav-item--active' : ''}`}
              onClick={() => handleNavClick(item)}
            >
              <span className="st-nav-icon">{item.icon}</span>
              <span className="st-nav-label">{item.label}</span>
            </button>
          ))}
        </nav>
        <button className="st-logout" onClick={() => navigate('/login')}>
          <span className="st-nav-icon">🚪</span>
          <span>Logout</span>
        </button>
      </aside>

      {/* ══ MAIN ══ */}
      <main className="st-main">

        {/* Top Bar */}
        <div className="st-topbar">
          <div>
            <h1 className="st-page-title">Settings</h1>
            <p className="st-page-sub">Manage your account and preferences</p>
          </div>
          <div className="st-topbar-right">
            <button className="st-share-btn">⬆</button>
            <img src={avatar} alt="user" className="st-avatar" />
            <span className="st-username">Lilly</span>
          </div>
        </div>

        {/* ── Two Column: Profile + Security ── */}
        <div className="st-two-col">

          {/* ── Profile Settings ── */}
          <div className="st-card">
            <h2 className="st-card-title">Profile Settings</h2>

            <div className="st-avatar-row">
              <img src={avatar} alt="avatar" className="st-profile-avatar" />
              <div>
                <button className="st-update-btn" onClick={() => fileRef.current.click()}>
                  ⬆ Update
                </button>
                <p className="st-avatar-hint">Max file size: Below 500kp</p>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  style={{ display: 'none' }}
                  onChange={handleAvatarChange}
                />
              </div>
            </div>

            <div className="st-field">
              <label className="st-label">Name</label>
              <input
                className="st-input"
                value={profile.name}
                onChange={e => setProfile({ ...profile, name: e.target.value })}
              />
            </div>

            <div className="st-field">
              <label className="st-label">Email Id</label>
              <input
                className="st-input"
                type="email"
                value={profile.email}
                onChange={e => setProfile({ ...profile, email: e.target.value })}
              />
            </div>

            <div className="st-field">
              <label className="st-label">Phone Number</label>
              <input
                className="st-input"
                type="tel"
                value={profile.phone}
                onChange={e => setProfile({ ...profile, phone: e.target.value })}
              />
            </div>

            <button className="st-save-btn" onClick={handleProfileSave}>
              {profileSaved ? '✓ Saved!' : 'Save Changes'}
            </button>
          </div>

          {/* ── Right Column ── */}
          <div className="st-right-col">

            {/* Security */}
            <div className="st-card">
              <h2 className="st-card-title">Security</h2>

              <div className="st-field">
                <label className="st-label">Password</label>
                <div className="st-pwd-wrap">
                  <input
                    className="st-input st-input--pwd"
                    type={showPwd ? 'text' : 'password'}
                    value="XXXXXXX"
                    readOnly
                  />
                  <button className="st-eye-btn" onClick={() => setShowPwd(!showPwd)}>
                    {showPwd ? '👁' : '🙈'}
                  </button>
                </div>
              </div>

              <button className="st-change-pwd-btn" onClick={() => setShowChangePwd(true)}>
                Change Password
              </button>
            </div>

            {/* Two-Factor Authentication */}
            <div className="st-card">
              <h2 className="st-card-title">Two-Factor Authentication</h2>
              <div className="st-toggle-row">
                <span className="st-toggle-label">{twoFA ? 'On' : 'Off'}</span>
                <button
                  className={`st-toggle ${twoFA ? 'st-toggle--on' : ''}`}
                  onClick={() => setTwoFA(!twoFA)}
                  aria-label="Toggle 2FA"
                >
                  <span className="st-toggle-thumb" />
                </button>
              </div>
            </div>

            {/* Currency */}
            <div className="st-card">
              <h2 className="st-card-title">Currency</h2>
              <div className="st-currency-row">
                <label className="st-label">Currency</label>
                <select
                  className="st-select"
                  value={currency}
                  onChange={e => setCurrency(e.target.value)}
                >
                  {CURRENCIES.map(c => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>

          </div>
        </div>

        {/* ── General Settings ── */}
        <div className="st-card st-card--full">
          <h2 className="st-card-title">General Settings</h2>

          {[
            { key: 'billReminders',       label: 'Bill Reminders' },
            { key: 'budgetAlerts',        label: 'Budget Alerts' },
            { key: 'transactionAlerts',   label: 'Transaction Alerts' },
            { key: 'upiConnected',        label: 'UPI Connected' },
            { key: 'bankAccountConnected',label: 'Bank Account Connected' },
          ].map(({ key, label }) => (
            <div key={key} className="st-general-row">
              <span className="st-general-label">{label}</span>
              <div className="st-general-right">
                <span className="st-toggle-label">{general[key] ? 'On' : 'Off'}</span>
                <button
                  className={`st-toggle ${general[key] ? 'st-toggle--on' : ''}`}
                  onClick={() => toggleGeneral(key)}
                  aria-label={`Toggle ${label}`}
                >
                  <span className="st-toggle-thumb" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* ── Data Management + Danger Zone ── */}
        <div className="st-two-col st-two-col--bottom">
          <div className="st-card">
            <h2 className="st-card-title">Data Management</h2>
            <p className="st-card-sub">Export your financial data</p>
            <button className="st-export-btn">⬆ Export Data</button>
          </div>

          <div className="st-card">
            <h2 className="st-card-title">Danger Zone</h2>
            <p className="st-card-sub">Permanently delete all your financial data</p>
            <button className="st-danger-btn">Clear All Data</button>
          </div>
        </div>

        {/* Footer */}
        <div className="st-footer">
          <p>© 2026 Smart Finance. All rights reserved.</p>
          <div className="st-footer-links">
            <span>Privacy Policy</span>
            <span>Terms</span>
            <span>Help Center</span>
            <span>Contact</span>
          </div>
        </div>
      </main>

      {/* ══ CHANGE PASSWORD MODAL ══ */}
      {showChangePwd && (
        <div className="st-overlay" onClick={() => setShowChangePwd(false)}>
          <div className="st-modal" onClick={e => e.stopPropagation()}>
            <h2 className="st-modal-title">Change Password</h2>

            <div className="st-field">
              <label className="st-label">Current Password</label>
              <div className="st-pwd-wrap">
                <input
                  className="st-input st-input--pwd"
                  type={showCurrent ? 'text' : 'password'}
                  placeholder="XXXXXXX"
                  value={pwdForm.current}
                  onChange={e => setPwdForm({ ...pwdForm, current: e.target.value })}
                />
                <button className="st-eye-btn" onClick={() => setShowCurrent(!showCurrent)}>
                  {showCurrent ? '👁' : '🙈'}
                </button>
              </div>
            </div>

            <div className="st-field">
              <label className="st-label">New Password</label>
              <div className="st-pwd-wrap">
                <input
                  className="st-input st-input--pwd"
                  type={showNew ? 'text' : 'password'}
                  placeholder="Enter New Password"
                  value={pwdForm.newPwd}
                  onChange={e => setPwdForm({ ...pwdForm, newPwd: e.target.value })}
                />
                <button className="st-eye-btn" onClick={() => setShowNew(!showNew)}>
                  {showNew ? '👁' : '🙈'}
                </button>
              </div>
            </div>

            <div className="st-field">
              <label className="st-label">Confirm Password</label>
              <div className="st-pwd-wrap">
                <input
                  className="st-input st-input--pwd"
                  type={showConfirm ? 'text' : 'password'}
                  placeholder="Enter Confirm Password"
                  value={pwdForm.confirm}
                  onChange={e => setPwdForm({ ...pwdForm, confirm: e.target.value })}
                />
                <button className="st-eye-btn" onClick={() => setShowConfirm(!showConfirm)}>
                  {showConfirm ? '👁' : '🙈'}
                </button>
              </div>
            </div>

            {pwdMsg && (
              <p className={`st-pwd-msg ${pwdMsg.includes('success') ? 'st-pwd-msg--ok' : 'st-pwd-msg--err'}`}>
                {pwdMsg}
              </p>
            )}

            <button className="st-save-pwd-btn" onClick={handleChangePwd}>
              Save Password
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default SettingsPage;
