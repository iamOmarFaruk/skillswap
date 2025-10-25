import { useState } from 'react';
import PageTitle from '../components/PageTitle';
import { Link, useNavigate } from 'react-router-dom';
import { useSpring, animated } from '@react-spring/web';
import { FaGoogle } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Register = () => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [photoURL, setPhotoURL] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { register, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const formAnimation = useSpring({
    from: { opacity: 0, transform: 'translateY(50px)' },
    to: { opacity: 1, transform: 'translateY(0px)' }
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error("Passwords don't match");
      return;
    }
    try {
      setSubmitting(true);
      await register({ fullName, email, password, photoURL: photoURL?.trim() || undefined });
      toast.success('Account created');
      navigate('/');
    } catch (err) {
      toast.error(err?.message || 'Registration failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogle = async () => {
    try {
      setSubmitting(true);
      await loginWithGoogle();
      toast.success('Signed up with Google');
      navigate('/');
    } catch (err) {
      toast.error(err?.message || 'Google sign-in failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center py-8 md:py-12 px-4">
      <PageTitle title="Register" />
      <div className="container mx-auto max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
        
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
        <animated.div style={formAnimation} className="bg-slate-800 rounded-2xl p-8 md:p-12 border border-slate-700">
          <h2 className="text-3xl font-bold text-white mb-6">Create Your Account</h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-300 mb-2 font-medium">
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500 transition"
                placeholder="John Doe"
                required
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2 font-medium">
                Profile Image URL (optional)
              </label>
              <input
                type="url"
                value={photoURL}
                onChange={(e) => setPhotoURL(e.target.value)}
                className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500 transition"
                placeholder="https://example.com/your-photo.jpg"
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2 font-medium">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500 transition"
                placeholder="your.email@example.com"
                required
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2 font-medium">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500 transition"
                placeholder="••••••••"
                required
              />
            </div>

            <div>
              <label className="block text-gray-300 mb-2 font-medium">
                Confirm Password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-emerald-500 transition"
                placeholder="••••••••"
                required
              />
            </div>

            <div className="flex items-start">
              <input type="checkbox" className="w-4 h-4 mt-1 rounded" required />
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
              className="w-full bg-emerald-500 hover:bg-emerald-600 disabled:opacity-70 disabled:cursor-not-allowed text-white py-3 rounded-lg font-bold text-lg transition"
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
                className="w-full px-4 py-3 rounded-lg font-semibold text-base transition flex items-center justify-center gap-3 text-gray-300 hover:text-white hover:bg-slate-800 border border-slate-700 disabled:opacity-70 disabled:cursor-not-allowed"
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
