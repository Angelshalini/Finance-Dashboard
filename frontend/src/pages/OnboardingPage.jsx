import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';
import './OnboardingPage.css';

const steps = [
  {
    id: 1,
    type: 'choice',
    question: 'What is your main income source?',
    options: ['Salary', 'Business'],
    key: 'income_source',
  },
  {
    id: 2,
    type: 'input',
    question: 'What is your monthly income?',
    label: 'Salary',
    placeholder: '₹ 0',
    key: 'monthly_income',
  },
  {
    id: 3,
    type: 'multi-choice',
    question: 'Where do you manage your money?',
    options: ['Bank Account', 'Credit card', 'UPI', 'Wallet'],
    key: 'money_management',
  },
  {
    id: 4,
    type: 'form',
    question: 'Add your first account',
    key: 'first_account',
  },
  {
    id: 5,
    type: 'budget-form',
    question: 'Create your first budget',
    key: 'first_budget',
  },
  {
    id: 6,
    type: 'bill-form',
    question: 'Connect your first bill',
    key: 'first_bill',
  },
];

const OnboardingPage = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [direction, setDirection] = useState(1);

  const step = steps[currentStep];

  const handleSelect = (option) => {
    if (step.type === 'multi-choice') {
      const current = answers[step.key] || [];
      const updated = current.includes(option)
        ? current.filter((o) => o !== option)
        : [...current, option];
      setAnswers((prev) => ({ ...prev, [step.key]: updated }));
    } else {
      setAnswers((prev) => ({ ...prev, [step.key]: option }));
    }
  };

  const handleInputChange = (value) => {
    setAnswers((prev) => ({ ...prev, [step.key]: value }));
  };

  const handleFormChange = (field, value) => {
    setAnswers((prev) => ({
      ...prev,
      [step.key]: { ...prev[step.key], [field]: value }
    }));
  };

  const isSelected = (option) => {
    if (step.type === 'multi-choice') return (answers[step.key] || []).includes(option);
    return answers[step.key] === option;
  };

  const canContinue = () => {
    if (step.type === 'choice') {
      return !!answers[step.key];
    }
    if (step.type === 'input') {
      const value = answers[step.key];
      return value && value.trim().length > 0;
    }
    if (step.type === 'multi-choice') {
      return (answers[step.key] || []).length > 0;
    }
    if (step.type === 'form') {
      const data = answers[step.key] || {};
      return data.holderName && data.holderName.trim().length > 0 && 
             data.accountNumber && data.accountNumber.trim().length > 0;
    }
    if (step.type === 'budget-form') {
      return true; // category has default value, always valid
    }
    if (step.type === 'bill-form') {
      return true; // billName has default value, always valid
    }
    return true;
  };

  const handleContinue = () => {
    console.log('Continue clicked - Step:', currentStep, 'Can continue:', canContinue(), 'Answers:', answers[step.key]);
    
    if (!canContinue()) {
      toast.warning('Please complete all required fields.');
      return;
    }
    if (currentStep < steps.length - 1) {
      setDirection(1);
      setCurrentStep((s) => s + 1);
    } else {
      toast.success('Setup complete! Welcome to Vetri FinTrack 🎉');
      setTimeout(() => navigate('/dashboard'), 1500);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setDirection(-1);
      setCurrentStep((s) => s - 1);
    }
  };

  const slideVariants = {
    enter: (dir) => ({ x: dir > 0 ? 60 : -60, opacity: 0 }),
    center: { x: 0, opacity: 1, transition: { duration: 0.35, ease: 'easeOut' } },
    exit: (dir) => ({ x: dir > 0 ? -60 : 60, opacity: 0, transition: { duration: 0.25 } }),
  };

  const renderStepContent = () => {
    const stepData = answers[step.key] || {};

    switch (step.type) {
      case 'choice':
        return (
          <div className="ob-options">
            {step.options.map((option) => (
              <motion.button
                key={option}
                className={`ob-option ${isSelected(option) ? 'ob-option--selected' : ''}`}
                onClick={() => handleSelect(option)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
              >
                {option}
              </motion.button>
            ))}
          </div>
        );

      case 'input':
        return (
          <div className="ob-input-section">
            <div className="ob-input-label">{step.label}</div>
            <input
              type="text"
              className="ob-amount-input"
              placeholder={step.placeholder}
              value={answers[step.key] || ''}
              onChange={(e) => handleInputChange(e.target.value)}
            />
          </div>
        );

      case 'multi-choice':
        return (
          <div className="ob-checkbox-options">
            {step.options.map((option) => (
              <motion.label
                key={option}
                className={`ob-checkbox-option ${isSelected(option) ? 'ob-checkbox-option--selected' : ''}`}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                <input
                  type="checkbox"
                  checked={isSelected(option)}
                  onChange={() => handleSelect(option)}
                  className="ob-checkbox"
                />
                <span className="ob-checkbox-text">{option}</span>
              </motion.label>
            ))}
          </div>
        );

      case 'form':
        return (
          <div className="ob-form-grid">
            <div className="ob-form-row">
              <div className="ob-form-field">
                <label className="ob-form-label">Type*</label>
                <select
                  className="ob-form-select"
                  value={stepData.type || 'Bank'}
                  onChange={(e) => handleFormChange('type', e.target.value)}
                >
                  <option value="Bank">Bank</option>
                  <option value="Wallet">Wallet</option>
                  <option value="Credit Card">Credit Card</option>
                </select>
              </div>
              <div className="ob-form-field">
                <label className="ob-form-label">Account Holder Name</label>
                <input
                  type="text"
                  className="ob-form-input"
                  placeholder="Enter account holder name"
                  value={stepData.holderName || ''}
                  onChange={(e) => handleFormChange('holderName', e.target.value)}
                />
              </div>
            </div>
            <div className="ob-form-row">
              <div className="ob-form-field">
                <label className="ob-form-label">Account Type</label>
                <input
                  type="text"
                  className="ob-form-input"
                  placeholder="e.g. savings account"
                  value={stepData.accountType || ''}
                  onChange={(e) => handleFormChange('accountType', e.target.value)}
                />
              </div>
              <div className="ob-form-field">
                <label className="ob-form-label">Account Number/UPI ID*</label>
                <input
                  type="text"
                  className="ob-form-input"
                  placeholder="Enter AC number"
                  value={stepData.accountNumber || ''}
                  onChange={(e) => handleFormChange('accountNumber', e.target.value)}
                />
              </div>
            </div>
            <div className="ob-form-row">
              <div className="ob-form-field">
                <label className="ob-form-label">Provider*</label>
                <select
                  className="ob-form-select"
                  value={stepData.provider || 'SBI'}
                  onChange={(e) => handleFormChange('provider', e.target.value)}
                >
                  <option value="SBI">SBI</option>
                  <option value="HDFC">HDFC</option>
                  <option value="ICICI">ICICI</option>
                  <option value="Axis">Axis</option>
                </select>
              </div>
              <div className="ob-form-field">
                <label className="ob-form-label">Initial Balance</label>
                <input
                  type="text"
                  className="ob-form-input"
                  placeholder="₹ 0"
                  value={stepData.balance || ''}
                  onChange={(e) => handleFormChange('balance', e.target.value)}
                />
              </div>
            </div>
          </div>
        );

      case 'budget-form':
        return (
          <div className="ob-form-grid">
            <div className="ob-form-row">
              <div className="ob-form-field">
                <label className="ob-form-label">Category*</label>
                <select
                  className="ob-form-select"
                  value={stepData.category || 'Food & Dining'}
                  onChange={(e) => handleFormChange('category', e.target.value)}
                >
                  <option value="Food & Dining">Food & Dining</option>
                  <option value="Transportation">Transportation</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Shopping">Shopping</option>
                </select>
              </div>
              <div className="ob-form-field">
                <label className="ob-form-label">Budget Amount</label>
                <input
                  type="text"
                  className="ob-form-input"
                  placeholder="₹ 0"
                  value={stepData.amount || ''}
                  onChange={(e) => handleFormChange('amount', e.target.value)}
                />
              </div>
            </div>
            <div className="ob-form-row">
              <div className="ob-form-field">
                <label className="ob-form-label">Start Date</label>
                <input
                  type="text"
                  className="ob-form-input"
                  placeholder="MM/DD/YYYY"
                  value={stepData.startDate || ''}
                  onChange={(e) => handleFormChange('startDate', e.target.value)}
                />
              </div>
              <div className="ob-form-field">
                <label className="ob-form-label">End Date</label>
                <input
                  type="text"
                  className="ob-form-input"
                  placeholder="MM/DD/YYYY"
                  value={stepData.endDate || ''}
                  onChange={(e) => handleFormChange('endDate', e.target.value)}
                />
              </div>
            </div>
            <div className="ob-form-row">
              <div className="ob-form-field">
                <label className="ob-form-label">Alert me when I reach</label>
                <select
                  className="ob-form-select"
                  value={stepData.alert || 'Select'}
                  onChange={(e) => handleFormChange('alert', e.target.value)}
                >
                  <option value="Select">Select</option>
                  <option value="50%">50%</option>
                  <option value="75%">75%</option>
                  <option value="90%">90%</option>
                </select>
              </div>
            </div>
          </div>
        );

      case 'bill-form':
        return (
          <div className="ob-form-grid">
            <div className="ob-form-row">
              <div className="ob-form-field">
                <label className="ob-form-label">Bill Name*</label>
                <select
                  className="ob-form-select"
                  value={stepData.billName || 'Electricity Bill(TNEB)'}
                  onChange={(e) => handleFormChange('billName', e.target.value)}
                >
                  <option value="Electricity Bill(TNEB)">Electricity Bill(TNEB)</option>
                  <option value="Gas Bill">Gas Bill</option>
                  <option value="Internet Bill">Internet Bill</option>
                  <option value="Mobile Recharge">Mobile Recharge</option>
                </select>
              </div>
              <div className="ob-form-field">
                <label className="ob-form-label">Bill ID / Consumer Number*</label>
                <input
                  type="text"
                  className="ob-form-input"
                  placeholder="Enter Customer ID"
                  value={stepData.consumerId || ''}
                  onChange={(e) => handleFormChange('consumerId', e.target.value)}
                />
              </div>
            </div>
            <div className="ob-form-row">
              <div className="ob-form-field">
                <label className="ob-form-label">Account Holder Name</label>
                <input
                  type="text"
                  className="ob-form-input"
                  placeholder="₹ 0"
                  value={stepData.holderName || ''}
                  onChange={(e) => handleFormChange('holderName', e.target.value)}
                />
              </div>
              <div className="ob-form-field">
                <label className="ob-form-label">Last Recharger</label>
                <input
                  type="text"
                  className="ob-form-input"
                  placeholder="₹ 0"
                  value={stepData.lastRecharge || ''}
                  onChange={(e) => handleFormChange('lastRecharge', e.target.value)}
                />
              </div>
            </div>
            <div className="ob-form-row">
              <div className="ob-form-field">
                <label className="ob-form-label">Due Date</label>
                <input
                  type="text"
                  className="ob-form-input"
                  placeholder="₹ 0"
                  value={stepData.dueDate || ''}
                  onChange={(e) => handleFormChange('dueDate', e.target.value)}
                />
              </div>
              <div className="ob-form-field">
                <label className="ob-form-label">Amount</label>
                <input
                  type="text"
                  className="ob-form-input"
                  placeholder="₹ 0"
                  value={stepData.amount || ''}
                  onChange={(e) => handleFormChange('amount', e.target.value)}
                />
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="ob-page">
      {/* Logo */}
      <div className="ob-logo">
        <img
          src="/images/logo.png"
          alt="Logo"
          className="ob-logo-img"
          onError={(e) => { e.target.style.display = 'none'; }}
        />
      </div>

      {/* Main Content */}
      <div className="ob-main-content">
        {/* Heading */}
        <div className="ob-heading">
          <h1 className="ob-title">Let's Set Up Your Finances ⭐</h1>
          <p className="ob-subtitle">Let's Set Up Your Finances</p>
        </div>

        {/* Step card */}
        <div className="ob-card-wrap">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentStep}
              className="ob-card"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              <h2 className="ob-question">{step.question}</h2>

              {renderStepContent()}

              {/* Actions */}
              <div className="ob-actions">
                <motion.button
                  className="ob-btn-back"
                  onClick={handleBack}
                  disabled={currentStep === 0}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Back
                </motion.button>
                {step.type === 'form' && (
                  <motion.button
                    className="ob-btn-skip"
                    onClick={handleContinue}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    Skip
                  </motion.button>
                )}
                <motion.button
                  className="ob-btn-continue"
                  onClick={handleContinue}
                  whileHover={{ scale: 1.03, boxShadow: '0 8px 28px rgba(108,76,241,0.45)' }}
                  whileTap={{ scale: 0.97 }}
                >
                  {currentStep === steps.length - 1 ? 'Finish' : 'Continue'}
                </motion.button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Footer */}
      <div className="ob-footer">
        <p className="ob-footer-copy">© 2026 Smart Finance. All rights reserved.</p>
        <div className="ob-footer-links">
          <span>Privacy Policy</span>
          <span>Terms</span>
          <span>Help Center</span>
          <span>Contact</span>
        </div>
      </div>
    </div>
  );
};

export default OnboardingPage;