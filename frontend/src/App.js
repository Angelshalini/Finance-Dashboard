import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import SignupPage from './pages/SignupPage';
import LoginPage from './pages/LoginPage';
import OnboardingPage from './pages/OnboardingPage';
import DashboardPage from './pages/DashboardPage';
import TransactionsPage from './pages/TransactionsPage';
import BillsPage from './pages/BillsPage';
import ReportsPage from './pages/ReportsPage';
import BudgetsPage from './pages/BudgetsPage';
import AccountsPage from './pages/AccountsPage';
import SettingsPage from './pages/SettingsPage';

function App() {
  return (
    <Router>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="light"
        style={{ fontFamily: 'Poppins, sans-serif' }}
      />
      <Routes>
        <Route path="/"           element={<Navigate to="/signup" replace />} />
        <Route path="/signup"     element={<SignupPage />} />
        <Route path="/login"      element={<LoginPage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />
        <Route path="/dashboard"     element={<DashboardPage />} />
        <Route path="/transactions"  element={<TransactionsPage />} />
        <Route path="/bills"         element={<BillsPage />} />
        <Route path="/reports"       element={<ReportsPage />} />
        <Route path="/budgets"       element={<BudgetsPage />} />
        <Route path="/accounts"      element={<AccountsPage />} />
        <Route path="/settings"      element={<SettingsPage />} />
      </Routes>
    </Router>
  );
}

export default App;
