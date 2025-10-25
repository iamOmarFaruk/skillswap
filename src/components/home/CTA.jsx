import { Link } from 'react-router-dom';

const CTA = ({ cta }) => {
  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div 
          className="bg-gradient-to-r from-emerald-500 to-green-500 rounded-2xl p-10 md:p-12 text-center"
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
            className="inline-block bg-white hover:bg-gray-100 text-emerald-600 px-6 py-3 rounded-lg font-bold text-base sm:text-lg sm:px-8 sm:py-3.5 transition-colors duration-300 shadow-lg whitespace-nowrap"
          >
            {cta.buttonText}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CTA;
