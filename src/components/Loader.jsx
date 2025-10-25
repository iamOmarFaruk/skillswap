const Loader = ({ size = 80, color = '#10b981' }) => {
  const ring = size;
  const thickness = Math.max(4, Math.floor(size * 0.08));
  return (
    <div className="flex items-center justify-center">
      <div
        className="relative"
        style={{ width: ring, height: ring }}
        aria-label="Loading"
        role="status"
      >
        <div
          className="absolute inset-0 rounded-full animate-spin"
          style={{
            borderWidth: thickness,
            borderStyle: 'solid',
            borderColor: `${color}40`,
            borderTopColor: color,
            filter: 'drop-shadow(0 0 8px rgba(16,185,129,0.55))',
          }}
        />
        <div
          className="absolute inset-2 rounded-full animate-pulse"
          style={{
            background: `radial-gradient(circle at 30% 30%, ${color}50, transparent 60%)`,
            boxShadow: `inset 0 0 20px ${color}40`,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: `conic-gradient(from 0deg, transparent, ${color} 40%, transparent 60%)`,
            maskImage: 'radial-gradient(circle, black 60%, transparent 62%)',
            WebkitMaskImage: 'radial-gradient(circle, black 60%, transparent 62%)',
            animation: 'spin 1.5s linear infinite',
            borderRadius: '9999px',
          }}
        />
      </div>
    </div>
  );
};

export default Loader;
