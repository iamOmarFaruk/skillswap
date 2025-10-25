import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-6xl font-extrabold text-emerald-400">404</h1>
      <p className="mt-4 text-xl text-slate-300">Page not found</p>
      <p className="mt-2 text-slate-400 max-w-xl">
        The page you are looking for doesn’t exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-md bg-emerald-500 px-5 py-3 font-medium text-white hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-slate-900 transition"
      >
        Return Home
      </Link>
    </div>
  );
}

export default NotFound;


