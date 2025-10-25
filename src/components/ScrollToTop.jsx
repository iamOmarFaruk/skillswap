import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  const [scrollProgress, setScrollProgress] = useState(0); // 0..1
  const [isVisible, setIsVisible] = useState(false);

  // Ensure new routes start at the top of the page
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);

  // Track scroll position and compute progress
  useEffect(() => {
    let ticking = false;

    const updateFromScroll = () => {
      const { scrollTop, scrollHeight, clientHeight } = document.documentElement;
      const maxScrollable = Math.max(1, scrollHeight - clientHeight);
      const progress = Math.min(1, Math.max(0, scrollTop / maxScrollable));
      setScrollProgress(progress);
      setIsVisible(scrollTop > 200);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateFromScroll);
        ticking = true;
      }
    };

    // Initialize
    updateFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // Circular progress ring metrics
  const { size, stroke, radius, circumference, dashoffset } = useMemo(() => {
    const sizeLocal = 56; // px
    const strokeLocal = 4; // px
    const radiusLocal = (sizeLocal - strokeLocal) / 2;
    const circumferenceLocal = 2 * Math.PI * radiusLocal;
    const dashoffsetLocal = circumferenceLocal * (1 - scrollProgress);
    return {
      size: sizeLocal,
      stroke: strokeLocal,
      radius: radiusLocal,
      circumference: circumferenceLocal,
      dashoffset: dashoffsetLocal,
    };
  }, [scrollProgress]);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      aria-label="Scroll to top"
      onClick={handleClick}
      className={[
        'fixed z-50 bottom-6 right-6',
        'h-14 w-14 rounded-full',
        'bg-slate-800/80 backdrop-blur border border-emerald-500/40',
        'shadow-lg shadow-emerald-900/30',
        'transition-all duration-300',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none',
        'hover:bg-slate-800',
        'cursor-pointer',
        'focus:outline-none focus:ring-2 focus:ring-emerald-500/60 focus:ring-offset-2 focus:ring-offset-slate-900',
      ].join(' ')}
    >
      <div className="relative h-14 w-14">
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className="absolute inset-0"
        >
          {/* Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="rgba(255,255,255,0.15)"
            strokeWidth={stroke}
            fill="none"
          />
          {/* Progress */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#10b981" // emerald-500
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashoffset}
            fill="none"
            transform={`rotate(-90 ${size / 2} ${size / 2})`}
          />
        </svg>

        {/* Up arrow icon */}
        <svg
          className="absolute inset-0 m-auto text-white"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M6 14l6-6 6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </button>
  );
};

export default ScrollToTop;

