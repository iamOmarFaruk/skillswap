const TopProviders = ({ providers }) => {
  return (
    <section className="bg-slate-800 py-12 md:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center mb-12" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Top Rated <span className="text-emerald-500">Providers</span>
          </h2>
          <p className="text-gray-400 text-lg">Learn from the best in your community</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {providers.map((provider, index) => (
            <div 
              key={provider.id}
              className="bg-slate-900 rounded-xl p-6 text-center cursor-pointer group border border-slate-700 hover:border-emerald-500 hover:shadow-lg hover:shadow-emerald-500/20 hover:scale-105"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <img 
                src={provider.image} 
                alt={provider.name}
                className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-emerald-500"
              />
              <h3 className="text-xl font-bold text-white mb-2">{provider.name}</h3>
              <p className="text-emerald-400 font-semibold mb-2">{provider.specialty}</p>
              
              <div className="flex items-center justify-center mb-2">
                <div className="flex text-yellow-400 text-sm">
                  {'★'.repeat(Math.floor(provider.rating))}
                </div>
                <span className="text-white ml-2 font-semibold">{provider.rating}</span>
              </div>
              
              <p className="text-gray-400 text-sm mb-3">{provider.students} students</p>
              <p className="text-gray-500 text-xs">{provider.skills}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TopProviders;
