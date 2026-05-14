import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollProgress from "../components/ScrollProgress";
import CustomCursor from "../components/CustomCursor";

const MainLayout = ({ children }) => {
  return (
    <div className="relative min-h-screen flex flex-col bg-gradient-to-b from-white to-slate-50 selection:bg-sky-200 selection:text-slate-900">
      {" "}
      <CustomCursor />
      <Navbar />
      <main className="flex-grow relative z-10">{children}</main>
      <Footer />
    </div>
  );
};

export default MainLayout;
