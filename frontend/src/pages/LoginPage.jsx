import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';
import { FiEye, FiEyeOff, FiMail, FiLock } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import axios from 'axios';
import './LoginPage.css';

const financeIllustration = '/images/loginpage.png';
const logo = '/images/logo.png';

const LoginPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = 'Enter a valid email address';
    if (!formData.password) newErrors.password = 'Password is required';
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
    try {
      const response = await axios.post('/api/login/', formData);
      if (response.status === 200) {
        toast.success(`Welcome back, ${response.data.user?.name || ''}!`);
        setTimeout(() => navigate('/dashboard'), 1500);
      }
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Login failed. Please try again.');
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
        className="lp-page"
        variants={pageVariants}
        initial="initial"
        animate="animate"
      >
        {/* ── CARD ── */}
        <motion.div
          className="lp-card"
          variants={cardVariants}
          initial="initial"
          animate="animate"
        >

          {/* ════ LEFT — FORM ════ */}
          <motion.div
            className="lp-form-section"
            variants={formVariants}
            initial="initial"
            animate="animate"
          >
            <div className="lp-form-inner">

              {/* Title with wave emoji */}
              <h1 className="lp-title">Welcome Back 👋</h1>
              <p className="lp-subtitle">Login to your account</p>

              <form onSubmit={handleSubmit} noValidate className="lp-form">

                {/* Email */}
                <div className={`lp-field ${errors.email ? 'lp-field--error' : ''}`}>
                  <label className="lp-label">Email Id<span className="lp-req">*</span></label>
                  <div className="lp-input-wrap">
                    <FiMail className="lp-icon" />
                    <input
                      type="email" name="email" value={formData.email}
                      onChange={handleChange} placeholder="Enter Email Address"
                      className="lp-input" autoComplete="email"
                    />
                  </div>
                  {errors.email && <span className="lp-err">{errors.email}</span>}
                </div>

                {/* Password */}
                <div className={`lp-field ${errors.password ? 'lp-field--error' : ''}`}>
                  <label className="lp-label">Password</label>
                  <div className="lp-input-wrap">
                    <FiLock className="lp-icon" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password" value={formData.password}
                      onChange={handleChange} placeholder="Enter Password"
                      className="lp-input lp-input--pw" autoComplete="current-password"
                    />
                    <button
                      type="button" className="lp-eye"
                      onClick={() => setShowPassword((p) => !p)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <FiEye /> : <FiEyeOff />}
                    </button>
                  </div>
                  {errors.password && <span className="lp-err">{errors.password}</span>}
                </div>

                {/* Forgot password */}
                <div className="lp-forgot-wrap">
                  <span className="lp-forgot">Forget Password?</span>
                </div>

                {/* Login Button */}
                <div className="lp-btn-wrap">
                  <motion.button
                    type="submit" className="lp-btn" disabled={loading}
                    whileHover={{ scale: 1.03, boxShadow: '0 10px 35px rgba(108,76,241,0.55)' }}
                    whileTap={{ scale: 0.97 }}
                  >
                    {loading ? (
                      <span className="lp-spinner-row">
                        <span className="lp-spinner" />Logging In...
                      </span>
                    ) : 'Login'}
                  </motion.button>
                </div>

                {/* Signup link */}
                <p className="lp-signup-text">
                  Don't have an account?{' '}
                  <Link to="/signup" className="lp-signup-link">Sign up</Link>
                </p>

                {/* Divider */}
                <div className="lp-divider">
                  <span className="lp-divider-line" />
                  <span className="lp-divider-or">or</span>
                  <span className="lp-divider-line" />
                </div>

                {/* Google */}
                <motion.button
                  type="button" className="lp-google-btn"
                  onClick={() => toast.info('Google Login coming soon!')}
                  whileHover={{ boxShadow: '0 6px 24px rgba(0,0,0,0.13)', y: -1 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <FcGoogle size={22} />
                  <span>Continue With Google</span>
                </motion.button>

                {/* Footer */}
                <p className="lp-footer">
                  By logging in, you agree to our{' '}
                  <span className="lp-footer-link">Terms of Service</span> and{' '}
                  <span className="lp-footer-link">Privacy Policy</span>.
                </p>

              </form>
            </div>
          </motion.div>

          {/* ════ RIGHT — ILLUSTRATION ════ */}
          <motion.div
            className="lp-illus-section"
            variants={illustrationVariants}
            initial="initial"
            animate="animate"
          >
            {/* Logo top right */}
            <div className="lp-logo">
              <img
                src={logo}
                alt="Vetri FinTrack"
                className="lp-logo-img"
                onError={(e) => { e.target.style.display = 'none'; }}
              />

            </div>

            {/* Floating illustration */}
            <motion.div
              className="lp-illus-wrap"
              variants={floatVariants}
              animate="animate"
            >
              <img
                src={financeIllustration}
                alt="Finance Dashboard Illustration"
                className="lp-illus-img"
                onError={(e) => {
                  const tried = parseInt(e.target.dataset.tried || '0');
                  const fallbacks = ['/images/finance.png'];
                  if (tried < fallbacks.length) {
                    e.target.dataset.tried = tried + 1;
                    e.target.src = fallbacks[tried];
                  }
                }}
              />
            </motion.div>
          </motion.div>

        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default LoginPage;
