import { Link } from 'react-router-dom';

const CTA = ({ cta }) => {
  const handleHoverMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    e.currentTarget.style.setProperty('--mx', `${x}%`);
  };

  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div 
          className="relative overflow-hidden rounded-2xl p-10 md:p-12 text-center cta-animated-gradient"
          data-aos="zoom-in"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {cta.title}
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            {cta.subtitle}
          </p>
          <Link 
            to={cta.buttonHref}
            className="inline-block btn-cta bg-white text-emerald-600 px-6 py-3 rounded-lg font-bold text-base sm:text-lg sm:px-8 sm:py-3.5 transition-all duration-300 shadow-lg whitespace-nowrap"
            onMouseMove={handleHoverMove}
          >
            {cta.buttonText}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTA;
