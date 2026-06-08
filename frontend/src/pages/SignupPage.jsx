import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';
import { FiEye, FiEyeOff, FiUser, FiPhone, FiMail, FiLock } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import axios from 'axios';
import './SignupPage.css';

const SignupPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    phone_number: '',
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [showLoadingModal, setShowLoadingModal] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.phone_number.trim()) newErrors.phone_number = 'Phone number is required';
    else if (!/^\d{10,15}$/.test(formData.phone_number.replace(/\s/g, '')))
      newErrors.phone_number = 'Enter a valid phone number';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = 'Enter a valid email address';
    if (!formData.password) newErrors.password = 'Password is required';
    else if (formData.password.length < 8)
      newErrors.password = 'Password must be at least 8 characters';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setLoading(true);
    setShowLoadingModal(true);
    try {
      const response = await axios.post('/api/register/', formData);
      if (response.status === 201) {
        toast.success('Account created successfully! Welcome to Vetri FinTrack!');
        setTimeout(() => {
          setShowLoadingModal(false);
          navigate('/onboarding');
        }, 2000);
      }
    } catch (error) {
      setShowLoadingModal(false);
      if (error.response?.data) {
        const serverErrors = error.response.data;
        const newErrors = {};
        if (serverErrors.email) newErrors.email = serverErrors.email[0];
        if (serverErrors.phone_number) newErrors.phone_number = serverErrors.phone_number[0];
        if (serverErrors.name) newErrors.name = serverErrors.name[0];
        if (serverErrors.password) newErrors.password = serverErrors.password[0];
        setErrors(newErrors);
        if (Object.keys(newErrors).length === 0)
          toast.error('Registration failed. Please try again.');
      } else {
        toast.error('Network error. Please check your connection.');
      }
    } finally {
      setLoading(false);
    }
  };

  /* ── Framer Motion variants ── */
  const pageVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1, transition: { duration: 0.5 } },
  };

  const cardVariants = {
    initial: { opacity: 0, y: 30, scale: 0.97 },
    animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  };

  const formVariants = {
    initial: { opacity: 0, x: -30 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.5, delay: 0.2 } },
  };

  const illustrationVariants = {
    initial: { opacity: 0, x: 30 },
    animate: { opacity: 1, x: 0, transition: { duration: 0.6, delay: 0.25 } },
  };

  const floatVariants = {
    animate: {
      y: [-12, 12, -12],
      transition: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
    },
  };

  return (
    <AnimatePresence>
      <motion.div
        className="sp-page"
        variants={pageVariants}
        initial="initial"
        animate="animate"
      >
        {/* ── CARD ── */}
        <motion.div
          className="sp-card"
          variants={cardVariants}
          initial="initial"
          animate="animate"
        >

          {/* ════ LEFT — FORM ════ */}
          <motion.div
            className="sp-form-section"
            variants={formVariants}
            initial="initial"
            animate="animate"
          >
            <div className="sp-form-inner">

              <h1 className="sp-title">Create Account</h1>
              <p className="sp-subtitle">Sign up to get started</p>

              <form onSubmit={handleSubmit} noValidate className="sp-form">

                {/* Name */}
                <div className={`sp-field ${errors.name ? 'sp-field--error' : ''}`}>
                  <label className="sp-label">Enter Name<span className="sp-req">*</span></label>
                  <div className="sp-input-wrap">
                    <FiUser className="sp-icon" />
                    <input
                      type="text" name="name" value={formData.name}
                      onChange={handleChange} placeholder="Enter Name"
                      className="sp-input" autoComplete="name"
                    />
                  </div>
                  {errors.name && <span className="sp-err">{errors.name}</span>}
                </div>

                {/* Phone */}
                <div className={`sp-field ${errors.phone_number ? 'sp-field--error' : ''}`}>
                  <label className="sp-label">Phone Number</label>
                  <div className="sp-input-wrap">
                    <FiPhone className="sp-icon" />
                    <input
                      type="tel" name="phone_number" value={formData.phone_number}
                      onChange={handleChange} placeholder="Enter Phone Number"
                      className="sp-input" autoComplete="tel"
                    />
                  </div>
                  {errors.phone_number && <span className="sp-err">{errors.phone_number}</span>}
                </div>

                {/* Email */}
                <div className={`sp-field ${errors.email ? 'sp-field--error' : ''}`}>
                  <label className="sp-label">Email Id<span className="sp-req">*</span></label>
                  <div className="sp-input-wrap">
                    <FiMail className="sp-icon" />
                    <input
                      type="email" name="email" value={formData.email}
                      onChange={handleChange} placeholder="Enter Email Address"
                      className="sp-input" autoComplete="email"
                    />
                  </div>
                  {errors.email && <span className="sp-err">{errors.email}</span>}
                </div>

                {/* Password */}
                <div className={`sp-field ${errors.password ? 'sp-field--error' : ''}`}>
                  <label className="sp-label">Password<span className="sp-req">*</span></label>
                  <div className="sp-input-wrap">
                    <FiLock className="sp-icon" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password" value={formData.password}
                      onChange={handleChange} placeholder="Create Password"
                      className="sp-input sp-input--pw" autoComplete="new-password"
                    />
                    <button
                      type="button" className="sp-eye"
                      onClick={() => setShowPassword((p) => !p)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <FiEye /> : <FiEyeOff />}
                    </button>
                  </div>
                  {errors.password && <span className="sp-err">{errors.password}</span>}
                </div>

                {/* Submit */}
                <div className="sp-btn-wrap">
                  <motion.button
                    type="submit" className="sp-btn" disabled={loading}
                    whileHover={{ scale: 1.03, boxShadow: '0 10px 35px rgba(108,76,241,0.55)' }}
                    whileTap={{ scale: 0.97 }}
                  >
                    {loading ? (
                      <span className="sp-spinner-row">
                        <span className="sp-spinner" />Signing Up...
                      </span>
                    ) : 'Sign Up'}
                  </motion.button>
                </div>

                {/* Login link */}
                <p className="sp-login-text">
                  Already have an account?{' '}
                  <Link to="/login" className="sp-login-link">Login</Link>
                </p>

                {/* Divider */}
                <div className="sp-divider">
                  <span className="sp-divider-line" />
                  <span className="sp-divider-or">or</span>
                  <span className="sp-divider-line" />
                </div>

                {/* Google */}
                <motion.button
                  type="button" className="sp-google-btn"
                  onClick={() => toast.info('Google Sign-Up coming soon!')}
                  whileHover={{ boxShadow: '0 6px 24px rgba(0,0,0,0.13)', y: -1 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FcGoogle size={22} />
                  <span>Continue With Google</span>
                </motion.button>

                {/* Footer */}
                <p className="sp-footer">
                  By creating an account, you agree to our{' '}
                  <span className="sp-footer-link">Terms</span> and{' '}
                  <span className="sp-footer-link">Privacy Policy</span>.
                </p>

              </form>
            </div>
          </motion.div>

          {/* ════ RIGHT — ILLUSTRATION ════ */}
          <motion.div
            className="sp-illus-section"
            variants={illustrationVariants}
            initial="initial"
            animate="animate"
          >
            {/* Logo — top right */}
            <div className="sp-logo">
              <img
                src="/images/logo.png"
                alt="Vetri FinTrack"
                className="sp-logo-img"
                onError={(e) => { e.target.style.display = 'none'; }}
              />

            </div>

            {/* Floating illustration */}
            <motion.div
              className="sp-illus-wrap"
              variants={floatVariants}
              animate="animate"
            >
              <img
                src="/images/finance.png"
                alt="Finance Dashboard Illustration"
                className="sp-illus-img"
                onError={(e) => {
                  const tried = parseInt(e.target.dataset.tried || '0');
                  const fallbacks = [
                    '/images/signup page image.png',
                    '/images/ChatGPT Image Mar 20, 2026, 10_20_10 AM.png',
                  ];
                  if (tried < fallbacks.length) {
                    e.target.dataset.tried = tried + 1;
                    e.target.src = fallbacks[tried];
                  }
                }}
              />
            </motion.div>
          </motion.div>

        </motion.div>

        {/* ── LOADING MODAL ── */}
        <AnimatePresence>
          {showLoadingModal && (
            <motion.div
              className="sp-modal-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <motion.div
                className="sp-modal-box"
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="sp-modal-spinner">
                  <div className="sp-modal-spinner-ring"></div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </motion.div>
    </AnimatePresence>
  );
};

export default SignupPage;
