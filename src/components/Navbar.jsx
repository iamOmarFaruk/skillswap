import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  
  // This will be replaced with real Firebase auth later
  const mockUser = {
    displayName: "John Doe",
    photoURL: "https://i.pravatar.cc/150?img=68",
    email: "john.doe@example.com"
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setShowDropdown(false);
    setMobileOpen(false);
  };

  return (
    <nav className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50 shadow-lg">
      <div className="container max-w-7xl mx-auto">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center group-hover:bg-emerald-600 transition-all duration-300 group-hover:scale-105">
              <span className="text-white font-bold text-xl">S</span>
            </div>
            <span className="text-xl font-bold text-white">
              Skill<span className="text-emerald-500">Swap</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-2">
            <Link
              to="/"
              className={`font-medium transition-all duration-300 px-3 py-2 rounded-lg ${
                location.pathname === '/'
                  ? 'text-emerald-500 bg-emerald-500/10'
                  : 'text-gray-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              Home
            </Link>
            {!isLoggedIn && (
              <>
                <Link
                  to="/login"
                  className={`font-medium transition-all duration-300 px-3 py-2 rounded-lg ${
                    location.pathname === '/login'
                      ? 'text-emerald-500 bg-emerald-500/10'
                      : 'text-gray-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className={`font-medium transition-all duration-300 px-3 py-2 rounded-lg ${
                    location.pathname === '/register'
                      ? 'text-emerald-500 bg-emerald-500/10'
                      : 'text-gray-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  Sign Up
                </Link>
              </>
            )}
            {isLoggedIn && (
              <>
                <Link
                  to="/profile"
                  className={`font-medium transition-all duration-300 px-3 py-2 rounded-lg ${
                    location.pathname === '/profile'
                      ? 'text-emerald-500 bg-emerald-500/10'
                      : 'text-gray-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  My Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="font-medium text-gray-300 hover:text-white px-3 py-2 rounded-lg hover:bg-slate-800 transition-all duration-300"
                >
                  Logout
                </button>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            aria-label="Open Menu"
            className="md:hidden text-gray-300 hover:text-white p-2 rounded-lg hover:bg-slate-800 transition-all duration-300"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />
              </svg>
            )}
          </button>

          {/* Auth Avatar (desktop) */}
          {isLoggedIn && (
            <div
              className="hidden md:block relative"
              onMouseEnter={() => setShowDropdown(true)}
              onMouseLeave={() => setShowDropdown(false)}
            >
              <img
                src={mockUser.photoURL}
                alt={mockUser.displayName}
                className="w-10 h-10 rounded-full border-2 border-emerald-500 cursor-pointer hover:border-emerald-400 transition-all duration-300 hover:scale-110"
              />

              {showDropdown && (
                <div className="absolute right-0 mt-2 w-48 bg-slate-800 rounded-lg shadow-xl border border-slate-700 animate__animated animate__fadeIn animate__faster">
                  <div className="p-3 border-b border-slate-700">
                    <p className="text-white font-semibold text-sm">{mockUser.displayName}</p>
                    <p className="text-gray-400 text-xs">{mockUser.email}</p>
                  </div>
                  <Link
                    to="/profile"
                    className="block px-4 py-2 text-gray-300 hover:bg-slate-700 hover:text-white transition-all duration-300"
                  >
                    My Profile
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      {/* Mobile Menu Dropdown */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-800">
          <div className="container max-w-7xl mx-auto py-3 flex flex-col gap-3">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className={`block font-medium px-4 py-3 rounded-xl transition-all duration-300 ring-1 ring-slate-800/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                location.pathname === '/'
                  ? 'text-emerald-500 bg-emerald-500/10'
                  : 'text-gray-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              Home
            </Link>
            {!isLoggedIn && (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className={`block font-medium px-4 py-3 rounded-xl transition-all duration-300 ring-1 ring-slate-800/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                    location.pathname === '/login'
                      ? 'text-emerald-500 bg-emerald-500/10'
                      : 'text-gray-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className={`block font-medium px-4 py-3 rounded-xl transition-all duration-300 ring-1 ring-slate-800/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                    location.pathname === '/register'
                      ? 'text-emerald-500 bg-emerald-500/10'
                      : 'text-gray-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  Sign Up
                </Link>
              </>
            )}
            {isLoggedIn && (
              <>
                <Link
                  to="/profile"
                  onClick={() => setMobileOpen(false)}
                  className={`block font-medium px-4 py-3 rounded-xl transition-all duration-300 ring-1 ring-slate-800/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                    location.pathname === '/profile'
                      ? 'text-emerald-500 bg-emerald-500/10'
                      : 'text-gray-300 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  My Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-left block font-medium px-4 py-3 rounded-xl text-gray-300 hover:text-white hover:bg-slate-800 transition-all duration-300 ring-1 ring-slate-800/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                >
                  Logout
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
