import Hero from '../sections/Hero';
import Services from '../sections/Services';
import Projects from '../sections/Projects';
import Blog from '../sections/Blog';
import Process from '../sections/Process';
import Contact from '../sections/Contact';

const Home = () => {
  return (
    <div className="w-full bg-gradient-to-b from-white to-slate-50">
      <Hero />
      <Services />
      <Projects />
      <Blog />
      <Process />
      <Contact />
    </div>
  );
};

export default Home;
