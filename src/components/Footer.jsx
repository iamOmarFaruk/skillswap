import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socials = [
    {
      label: 'Facebook',
      href: 'https://facebook.com',
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
          <path d="M22 12.06C22 6.48 17.52 2 11.94 2S2 6.48 2 12.06c0 4.99 3.66 9.13 8.44 9.94v-7.03H7.9v-2.91h2.54V9.79c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.87h2.78l-.44 2.91h-2.34V22c4.78-.81 8.44-4.95 8.44-9.94Z"/>
        </svg>
      ),
    },
    {
      label: 'Twitter',
      href: 'https://twitter.com',
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
          <path d="M22 5.92c-.77.35-1.6.58-2.47.69.89-.53 1.57-1.36 1.89-2.36-.83.49-1.75.86-2.72 1.06A4.16 4.16 0 0 0 12.1 8.6c0 .33.04.65.11.95-3.46-.17-6.53-1.83-8.58-4.34-.36.62-.56 1.35-.56 2.13 0 1.47.75 2.76 1.9 3.52-.69-.02-1.33-.21-1.9-.52v.05c0 2.06 1.47 3.78 3.41 4.17-.36.1-.75.15-1.15.15-.28 0-.55-.03-.82-.08.55 1.73 2.16 2.99 4.07 3.02A8.35 8.35 0 0 1 2 18.36a11.78 11.78 0 0 0 6.37 1.87c7.64 0 11.82-6.48 11.82-12.09 0-.18 0-.36-.01-.54.81-.6 1.52-1.35 2.08-2.2Z"/>
        </svg>
      ),
    },
    {
      label: 'Instagram',
      href: 'https://instagram.com',
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
          <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.5A5.5 5.5 0 1 1 6.5 13 5.51 5.51 0 0 1 12 7.5Zm0 2A3.5 3.5 0 1 0 15.5 13 3.5 3.5 0 0 0 12 9.5Zm5.75-3.25a1.25 1.25 0 1 1-1.25 1.25 1.25 1.25 0 0 1 1.25-1.25Z"/>
        </svg>
      ),
    },
    {
      label: 'LinkedIn',
      href: 'https://linkedin.com',
      icon: (
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
          <path d="M6.94 8.75H3.56V21h3.38V8.75ZM5.24 3a2.06 2.06 0 1 0 0 4.12 2.06 2.06 0 0 0 0-4.12Zm5.43 5.75H7.38V21h3.29v-6.1c0-1.61.61-2.52 1.92-2.52 1.2 0 1.83.83 1.83 2.52V21h3.34v-6.92c0-3.26-1.74-4.81-4.07-4.81-1.87 0-2.71.96-3.02 1.62h-.01V8.75Z"/>
        </svg>
      ),
    },
  ];

  return (
    <footer className="relative bg-slate-950 mt-12 md:mt-16">
      {/* Soft connection pattern background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <svg className="absolute inset-0 h-full w-full opacity-[0.06]" viewBox="0 0 1200 600" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
            <radialGradient id="fade" cx="50%" cy="50%" r="70%">
              <stop offset="0%" stopColor="white" stopOpacity="0.9"/>
              <stop offset="100%" stopColor="white" stopOpacity="0"/>
            </radialGradient>
            <mask id="m">
              <rect width="1200" height="600" fill="url(#fade)"/>
            </mask>
          </defs>
          <g mask="url(#m)" stroke="url(#g)" strokeWidth="1.2">
            {/* web-like connections */}
            <path d="M0 400 C200 300 300 300 500 400 S900 500 1200 420" />
            <path d="M0 220 C180 160 360 160 540 220 S960 320 1200 260" />
            <path d="M0 520 C240 440 360 440 600 520 S960 600 1200 560" />
            <path d="M120 0 C200 120 240 160 360 220 C520 300 760 340 1080 360" />
            <path d="M0 80 C160 160 360 200 560 240 C760 280 960 320 1200 360" />
            {/* nodes */}
            {Array.from({ length: 24 }).map((_, i) => (
              <circle key={i} cx={(i * 47) % 1200} cy={(i * 97) % 600} r="2.2" fill="#10b981" />
            ))}
          </g>
        </svg>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center shadow-sm">
                <span className="text-white font-bold text-xl">S</span>
              </div>
              <span className="text-xl font-bold text-white">
                Skill<span className="text-emerald-500">Swap</span>
              </span>
            </div>
            <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
              Connect with local experts and learn new skills. From music to coding,
              fitness to cooking — discover endless possibilities in your community.
            </p>

            {/* Social Links */}
            <div className="flex gap-4 mt-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="group inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-800/80 text-slate-300 ring-1 ring-slate-700 transition hover:scale-105 hover:bg-emerald-500 hover:text-white hover:ring-emerald-400"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-4">
              <li>
                <Link to="/" className="group inline-flex items-center gap-2 text-gray-400 transition hover:text-emerald-500">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 overflow-visible shrink-0 transition-transform duration-200 group-hover:-translate-x-1" fill="currentColor" aria-hidden="true"><path d="M12 3 3 10h2v9h5v-6h4v6h5v-9h2L12 3Z"/></svg>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/profile" className="group inline-flex items-center gap-2 text-gray-400 transition hover:text-emerald-500">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 overflow-visible shrink-0 transition-transform duration-200 group-hover:-translate-x-1" fill="currentColor" aria-hidden="true"><path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5Zm0 2c-4.42 0-8 2.24-8 5v1h16v-1c0-2.76-3.58-5-8-5Z"/></svg>
                  My Profile
                </Link>
              </li>
              <li>
                <a href="#" className="group inline-flex items-center gap-2 text-gray-400 transition hover:text-emerald-500">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 overflow-visible shrink-0 transition-transform duration-200 group-hover:-translate-x-1" fill="currentColor" aria-hidden="true"><path d="M4 4h16v3H4zm0 6h16v3H4zm0 6h10v3H4z"/></svg>
                  Browse Skills
                </a>
              </li>
              <li>
                <a href="#" className="group inline-flex items-center gap-2 text-gray-400 transition hover:text-emerald-500">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 overflow-visible shrink-0 transition-transform duration-200 group-hover:-translate-x-1" fill="currentColor" aria-hidden="true"><path d="M3 6h18v2H3zm2 4h14l-2 8H7zM9 3h6v2H9z"/></svg>
                  Become a Provider
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Legal */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact &amp; Legal</h3>
            <ul className="space-y-4">
              <li>
                <a href="mailto:support@skillswap.com" className="group inline-flex items-center gap-2 text-gray-400 transition hover:text-emerald-500">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 overflow-visible shrink-0 transition-transform duration-200 group-hover:-translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="M4 7.5 12 13l8-5.5" />
                  </svg>
                  <span className="font-medium text-slate-300 group-hover:text-emerald-500">Email:</span>
                  support@skillswap.com
                </a>
              </li>
              <li>
                <a href="tel:+15551234567" className="group inline-flex items-center gap-2 text-gray-400 transition hover:text-emerald-500">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 overflow-visible shrink-0 transition-transform duration-200 group-hover:-translate-x-1" fill="currentColor" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.73 21 3 13.27 3 4a1 1 0 0 1 1-1h3.49a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.24 1.02l-2.2 2.2Z"/></svg>
                  <span className="font-medium text-slate-300 group-hover:text-emerald-500">Phone:</span>
                  +1 (555) 123-4567
                </a>
              </li>
              <li>
                <a href="#" className="group inline-flex items-center gap-2 text-gray-400 transition hover:text-emerald-500">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 overflow-visible shrink-0 transition-transform duration-200 group-hover:-translate-x-1" fill="currentColor" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 14.5 9 2.5 2.5 0 0 1 12 11.5Z"/></svg>
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="group inline-flex items-center gap-2 text-gray-400 transition hover:text-emerald-500">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 overflow-visible shrink-0 transition-transform duration-200 group-hover:-translate-x-1" fill="currentColor" aria-hidden="true"><path d="M7 4h10v2H7zm0 4h10v2H7zm0 4h6v2H7zm-4 6h18v2H3z"/></svg>
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Creative divider with center groove and soft fades */}
        <div className="my-10">
          <svg
            viewBox="0 0 1200 32"
            preserveAspectRatio="none"
            className="block w-full h-8"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="lineFade" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#475569" stopOpacity="0" />
                <stop offset="0.08" stopColor="#475569" stopOpacity="0.7" />
                <stop offset="0.92" stopColor="#475569" stopOpacity="0.7" />
                <stop offset="1" stopColor="#475569" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="notchShadow" cx="600" cy="16" r="90" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#000" stopOpacity="0.35" />
                <stop offset="1" stopColor="#000" stopOpacity="0" />
              </radialGradient>
              <mask id="centerGap" maskUnits="userSpaceOnUse" maskContentUnits="userSpaceOnUse">
                <rect x="0" y="0" width="1200" height="32" fill="white" />
                {/* center groove cut-out */}
                <path d="M560 16 Q600 28 640 16 L640 32 L560 32 Z" fill="black" />
              </mask>
            </defs>

            <g mask="url(#centerGap)">
              <path d="M0 16 H1200" stroke="url(#lineFade)" strokeWidth="1.6" />
            </g>
            {/* subtle shadow to accent the groove */}
            <path d="M560 16 Q600 28 640 16" fill="url(#notchShadow)" opacity="0.7" />
          </svg>
        </div>

        {/* Copyright */}
        <div className="text-center">
          <p className="text-gray-400">© {currentYear} SkillSwap. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
