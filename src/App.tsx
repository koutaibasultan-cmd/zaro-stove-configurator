import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import VideoSection from './components/VideoSection';
import StoveCustomizer from './components/StoveCustomizer';
import BranchesSection from './components/BranchesSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div dir="rtl" className="min-h-screen flex flex-col bg-white text-[#111111] font-sans">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <VideoSection />
        <StoveCustomizer />
        <BranchesSection />
      </main>
      <Footer />
    </div>
  );
}
