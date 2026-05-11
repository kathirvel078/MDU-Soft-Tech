import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrollProgress from '../components/ScrollProgress';
import CustomCursor from '../components/CustomCursor';

const MainLayout = ({ children }) => {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#030712] selection:bg-sky-500/25 selection:text-white">
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <main className="flex-grow relative z-10">{children}</main>
      <Footer />
    </div>
  );
};

export default MainLayout;
