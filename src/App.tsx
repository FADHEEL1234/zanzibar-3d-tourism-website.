import { LanguageProvider } from "./contexts/LanguageContext";
import Navbar from "./components/Navbar";
import Hero3D from "./components/Hero3D";
import Destinations from "./components/Destinations";
import Artifact3DExplorer from "./components/Artifact3DExplorer";
import TripPlanner from "./components/TripPlanner";
import IslandPulse from "./components/IslandPulse";
import Gallery from "./components/Gallery";
import About from "./components/About";
import Booking from "./components/Booking";
import Footer from "./components/Footer";
import TravelConcierge from "./components/TravelConcierge";

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <Navbar />
        <Hero3D />
        <Destinations />
        <Artifact3DExplorer />
        <TripPlanner />
        <IslandPulse />
        <Gallery />
        <About />
        <Booking />
        <Footer />
        <TravelConcierge />
      </div>
    </LanguageProvider>
  );
}
