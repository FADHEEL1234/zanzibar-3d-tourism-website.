import { useEffect, useState } from "react";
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
import Login from "./components/Login";
import Register from "./components/Register";
import AdminDashboard from "./components/AdminDashboard";
import UserDashboard from "./components/UserDashboard";
import { AdminStoreProvider } from "./contexts/AdminStoreContext";

export default function App() {
  const [pathname, setPathname] = useState(window.location.pathname);

  useEffect(() => {
    const onNavigation = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", onNavigation);
    return () => window.removeEventListener("popstate", onNavigation);
  }, []);

  if (pathname === "/register" || pathname === "/register/") {
    return (
      <LanguageProvider>
        <Register />
      </LanguageProvider>
    );
  }

  if (pathname === "/" || pathname === "/login" || pathname === "/login/") {
    return (
      <LanguageProvider>
        <AdminStoreProvider>
          <Login />
        </AdminStoreProvider>
      </LanguageProvider>
    );
  }

  if (pathname === "/admin" || pathname === "/admin/") {
    return (
      <LanguageProvider>
        <AdminStoreProvider>
          <AdminDashboard />
        </AdminStoreProvider>
      </LanguageProvider>
    );
  }

  if (pathname === "/dashboard" || pathname === "/dashboard/") {
    return (
      <LanguageProvider>
        <UserDashboard />
      </LanguageProvider>
    );
  }

  return (
    <LanguageProvider>
      <AdminStoreProvider>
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
      </AdminStoreProvider>
    </LanguageProvider>
  );
}
