import { Link } from 'react-router-dom';

const PopularSkills = ({ skills }) => {
  return (
    <section className="py-12 md:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center mb-12" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Popular <span className="text-emerald-500">Skills</span>
          </h2>
          <p className="text-gray-400 text-lg">Discover trending skills in your community</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <Link
              key={skill.id}
              to={`/skill/${skill.id}`}
              className="block bg-slate-800 rounded-xl overflow-hidden border border-slate-700 hover:border-emerald-500 hover:shadow-lg hover:shadow-emerald-500/20 cursor-pointer group hover:scale-105"
              data-aos="fade-up"
              data-aos-delay={index * 150}
              data-aos-duration={700}
            >
              <div className="relative h-48">
                <img 
                  src={skill.image} 
                  alt={skill.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 bg-emerald-500 text-white px-3 py-1 rounded-full font-semibold text-base md:text-lg">
                  ${skill.price}
                </div>
              </div>
              
              <div className="p-5">
                <span className="bg-slate-700 text-emerald-400 px-3 py-1 rounded-full text-xs font-medium">
                  {skill.category}
                </span>
                
                <h3 className="text-xl font-bold text-white mt-3 mb-2">
                  {skill.name}
                </h3>
                
                <div className="flex items-center justify-between text-sm text-gray-300 mb-3">
                  <span>By {skill.instructor}</span>
                  <span>Available: {skill.slotsAvailable ? skill.slotsAvailable : 0}</span>
                </div>

                {skill.providerEmail ? (
                  <p className="text-gray-400 text-xs mb-4 break-all">{skill.providerEmail}</p>
                ) : null}

                <div className="flex items-center mb-3">
                  <div className="flex text-yellow-400 text-sm">
                    {'★'.repeat(Math.floor(skill.rating))}
                    {'☆'.repeat(5 - Math.floor(skill.rating))}
                  </div>
                  <span className="text-white ml-2 font-semibold">{skill.rating}</span>
                  <span className="text-gray-400 ml-2 text-sm">({skill.reviews})</span>
                </div>
                
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {skill.description}
                </p>
                
                <div 
                  className="block w-full bg-emerald-500 hover:bg-emerald-600 text-white text-center py-2.5 rounded-lg font-semibold transition-colors duration-300"
                  aria-hidden="true"
                >
                  View Details
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularSkills;
