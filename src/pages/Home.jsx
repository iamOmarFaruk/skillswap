import PageTitle from '../components/PageTitle';
import { Suspense } from 'react';
import { useData } from '../context/DataContext';
import Loader from '../components/Loader';
import Hero from '../components/home/Hero';
import PopularSkills from '../components/home/PopularSkills';
import TopProviders from '../components/home/TopProviders';
import HowItWorks from '../components/home/HowItWorks';
import SuccessStories from '../components/home/SuccessStories';
import CTA from '../components/home/CTA';

const DataBoundary = ({ children }) => (
  <Suspense fallback={<div className="py-24"><Loader size={88} /></div>}>{children}</Suspense>
);

const Home = () => {
  const data = useData();

  const heroSlides = data.hero.read();
  const skills = data.skills.read();
  const providers = data.providers.read();
  const steps = data.howItWorks.read();
  const testimonials = data.successStories.read();
  const cta = data.cta.read();

  return (
    <div className="bg-slate-900">
      <PageTitle title="Home" />

      <DataBoundary>
        <Hero slides={heroSlides} />
      </DataBoundary>

      <DataBoundary>
        <PopularSkills skills={skills} />
      </DataBoundary>

      <DataBoundary>
        <TopProviders providers={providers} />
      </DataBoundary>

      <DataBoundary>
        <HowItWorks steps={steps} />
      </DataBoundary>

      <DataBoundary>
        <SuccessStories testimonials={testimonials} />
      </DataBoundary>

      <DataBoundary>
        <CTA cta={cta} />
      </DataBoundary>
    </div>
  );
};

export default Home;
