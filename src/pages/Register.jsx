import { useState } from 'react';
import PageTitle from '../components/PageTitle';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSpring, animated } from '@react-spring/web';
import { FaGoogle } from 'react-icons/fa';
import { FiEye, FiEyeOff } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Register = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [photoURL, setPhotoURL] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const { register, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from;
  const redirectTo = from
    ? `${from.pathname}${from.search || ''}${from.hash || ''}`
    : '/';

  const formAnimation = useSpring({
    from: { opacity: 0, transform: 'translateY(50px)' },
    to: { opacity: 1, transform: 'translateY(0px)' }
  });

  const mapFirebaseRegisterError = (error) => {
    const code = error?.code || '';
    switch (code) {
      case 'auth/invalid-email':
        return { email: 'Please enter a valid email address' };
      case 'auth/email-already-in-use':
        return { email: 'An account already exists with this email' };
      case 'auth/weak-password':
        return { password: 'Password must be at least 6 characters and include uppercase and lowercase letters' };
      case 'auth/operation-not-allowed':
        return { form: 'Email/password accounts are disabled. Contact support.' };
      case 'auth/network-request-failed':
        return { form: 'Network error. Check your connection and try again.' };
      default:
        return { form: 'Unable to create account. Please try again.' };
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Full Name validation
    if (!fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (fullName.trim().length < 2) {
      newErrors.fullName = 'Full name must be at least 2 characters';
    }

    // Email validation
    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Password validation
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    } else {
      const hasUppercase = /[A-Z]/.test(password);
      const hasLowercase = /[a-z]/.test(password);
      if (!hasUppercase || !hasLowercase) {
        newErrors.password = 'Password must include at least one uppercase and one lowercase letter';
      }
    }

    // Confirm Password validation
    if (!confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    // Photo URL validation
    if (!photoURL.trim()) {
      newErrors.photoURL = 'Profile image URL is required';
    } else if (!/^https?:\/\/.+\.(jpg|jpeg|png|gif|webp)(\?.*)?$/i.test(photoURL.trim())) {
      newErrors.photoURL = 'Please enter a valid image URL (jpg, jpeg, png, gif, webp)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      setSubmitting(true);
      await register({ fullName, email, password, photoURL: photoURL.trim() });
      toast.success('Account created');
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setErrors((prev) => ({ ...prev, ...mapFirebaseRegisterError(err) }));
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogle = async () => {
    try {
      setSubmitting(true);
      await loginWithGoogle();
      toast.success('Signed up with Google');
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setErrors((prev) => ({ ...prev, form: 'Google sign-in failed. Please try again.' }));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center py-8 md:py-12 px-4">
      <PageTitle title="Register" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
        
        {/* Left Side */}
        <div className="hidden lg:flex flex-col justify-center" data-aos="fade-right">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-12 h-12 bg-emerald-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-2xl">S</span>
            </div>
            <span className="text-2xl font-bold text-white">
              Skill<span className="text-emerald-500">Swap</span>
            </span>
          </div>
          
          <h1 className="text-5xl font-bold text-white mb-4">
            Start Your Journey!
          </h1>
          <p className="text-gray-400 text-xl mb-8">
            Join our community of learners and instructors.
          </p>
          
          <div className="space-y-4">
            {['Join 10,000+ learners', 'Free to join', 'Start learning instantly'].map((text, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-gray-300">{text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side - Form */}
        <animated.div style={formAnimation} className="bg-slate-800 rounded-2xl p-8 md:p-12 border border-slate-700 w-full max-w-md mx-auto lg:ml-auto lg:mr-0 overflow-hidden">
          <h2 className="text-3xl font-bold text-white mb-6">Create Your Account</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            {errors.form && (
              <div className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-red-300">
                {errors.form}
              </div>
            )}
            <div>
              <label className="block text-gray-300 mb-2 font-medium">
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (errors.fullName) {
                    setErrors(prev => ({ ...prev, fullName: '' }));
                  }
                }}
                className={`w-full px-4 py-3 bg-slate-900 border rounded-lg text-white focus:outline-none transition ${
                  errors.fullName 
                    ? 'border-red-500 focus:border-red-500' 
                    : 'border-slate-700 focus:border-emerald-500'
                }`}
                placeholder="John Doe"
                required
              />
              {errors.fullName && (
                <p className="mt-1 text-sm text-red-400">{errors.fullName}</p>
              )}
            </div>

            <div>
              <label className="block text-gray-300 mb-2 font-medium">
                Profile Image URL
              </label>
              <input
                type="url"
                value={photoURL}
                onChange={(e) => {
                  setPhotoURL(e.target.value);
                  if (errors.photoURL) {
                    setErrors(prev => ({ ...prev, photoURL: '' }));
                  }
                }}
                className={`w-full px-4 py-3 bg-slate-900 border rounded-lg text-white focus:outline-none transition ${
                  errors.photoURL 
                    ? 'border-red-500 focus:border-red-500' 
                    : 'border-slate-700 focus:border-emerald-500'
                }`}
                placeholder="https://example.com/your-photo.jpg"
                required
              />
              {errors.photoURL && (
                <p className="mt-1 text-sm text-red-400">{errors.photoURL}</p>
              )}
            </div>

            <div>
              <label className="block text-gray-300 mb-2 font-medium">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) {
                    setErrors(prev => ({ ...prev, email: '' }));
                  }
                }}
                className={`w-full px-4 py-3 bg-slate-900 border rounded-lg text-white focus:outline-none transition ${
                  errors.email 
                    ? 'border-red-500 focus:border-red-500' 
                    : 'border-slate-700 focus:border-emerald-500'
                }`}
                placeholder="your.email@example.com"
                required
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-400">{errors.email}</p>
              )}
            </div>

            <div>
              <label className="block text-gray-300 mb-2 font-medium">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errors.password) {
                      setErrors(prev => ({ ...prev, password: '' }));
                    }
                  }}
                  className={`w-full px-4 pr-10 py-3 bg-slate-900 border rounded-lg text-white focus:outline-none transition ${
                    errors.password 
                      ? 'border-red-500 focus:border-red-500' 
                      : 'border-slate-700 focus:border-emerald-500'
                  }`}
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(prev => !prev)}
                  className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-200"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? (
                    <FiEyeOff className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <FiEye className="w-5 h-5" aria-hidden="true" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-sm text-red-400">{errors.password}</p>
              )}
            </div>

            <div>
              <label className="block text-gray-300 mb-2 font-medium">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    if (errors.confirmPassword) {
                      setErrors(prev => ({ ...prev, confirmPassword: '' }));
                    }
                  }}
                  className={`w-full px-4 pr-10 py-3 bg-slate-900 border rounded-lg text-white focus:outline-none transition ${
                    errors.confirmPassword 
                      ? 'border-red-500 focus:border-red-500' 
                      : 'border-slate-700 focus:border-emerald-500'
                  }`}
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(prev => !prev)}
                  className="absolute inset-y-0 right-3 flex items-center text-gray-400 hover:text-gray-200"
                  aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                >
                  {showConfirmPassword ? (
                    <FiEyeOff className="w-5 h-5" aria-hidden="true" />
                  ) : (
                    <FiEye className="w-5 h-5" aria-hidden="true" />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="mt-1 text-sm text-red-400">{errors.confirmPassword}</p>
              )}
            </div>

            <div className="flex items-start">
              <input type="checkbox" className="w-4 h-4 mt-1 rounded accent-emerald-500" required />
              <label className="ml-2 text-gray-400 text-sm">
                I agree to the{' '}
                <a href="#" className="text-emerald-500 hover:text-emerald-400 transition">
                  Terms of Service
                </a>
                {' '}and{' '}
                <a href="#" className="text-emerald-500 hover:text-emerald-400 transition">
                  Privacy Policy
                </a>
              </label>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:opacity-70 disabled:cursor-not-allowed text-white py-3 rounded-lg font-bold text-lg transition cursor-pointer"
            >
              {submitting ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <div className="mt-8">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-700"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-slate-800 text-gray-400">Or sign up with</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4">
              <button
                aria-label="Sign up with Google"
                onClick={handleGoogle}
                disabled={submitting}
                className="w-full px-4 py-3 rounded-lg font-semibold text-base transition flex items-center justify-center gap-3 text-gray-300 hover:text-white hover:bg-slate-800 border border-slate-700 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
              >
                <FaGoogle className="w-5 h-5" aria-hidden="true" />
                <span>Sign up with Google</span>
              </button>
            </div>
          </div>

          <p className="mt-8 text-center text-gray-400">
            Already have an account?{' '}
            <Link to="/login" className="text-emerald-500 hover:text-emerald-400 font-semibold transition">
              Login
            </Link>
          </p>
        </animated.div>
      </div>
    </div>
  );
};

export default Register;
