import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import { useLanguage } from "./components/LanguageContext";
import { useTranslation } from "./components/useTranslation"; 
import TouristPage from "./pages/Tourist";
import TouristProfile from "./pages/Profile";
import AuthorityDashboard from "./pages/AuthorityDashboard";
import Helplines from "./pages/Helplines";
import SafeRoutes from "./pages/SafeRoutes";
import LocationStatus from "./pages/LocationStatus";

function Navbar() {
  const { language, setLanguage } = useLanguage();
  const { labels, loading } = useTranslation(language);
  const location = useLocation();

  // Nav links data
  const navLinks = [
    { to: "/", label: labels.dashboardTitle || "Tourist Dashboard" },
    { to: "/profile", label: labels.profile || "Profile" },
    { to: "/authority/dashboard", label: labels.authority || "Authority" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-gray-900 text-white shadow-lg backdrop-blur-md bg-opacity-90">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        
        {/* Logo / App Name */}
        <div className="text-xl font-bold tracking-wide text-yellow-400">
          SafeTour
        </div>

        {/* Nav Links */}
        <div className="flex gap-8">
          {loading ? (
            <>
              <div className="w-32 h-5 bg-gray-600 rounded animate-pulse"></div>
              <div className="w-20 h-5 bg-gray-600 rounded animate-pulse"></div>
              <div className="w-24 h-5 bg-gray-600 rounded animate-pulse"></div>
            </>
          ) : (
            navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`relative transition duration-300 ${
                  location.pathname === link.to
                    ? "text-yellow-400 font-semibold"
                    : "hover:text-yellow-300"
                }`}
              >
                {link.label}
                {/* Underline effect */}
                <span
                  className={`absolute left-0 -bottom-1 h-0.5 bg-yellow-400 transition-all duration-300 ${
                    location.pathname === link.to ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                ></span>
              </Link>
            ))
          )}
        </div>

        {/* Language Selector */}
        <div>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="bg-gray-800 border border-gray-700 text-white px-3 py-2 rounded-lg focus:ring-2 focus:ring-yellow-400 transition"
          >
            <option value="en">English</option>
            <option value="hi">हिन्दी</option>
            <option value="es">Español</option>
            <option value="fr">Français</option>
            <option value="zh">中文</option>
          </select>
        </div>
      </div>
    </nav>
  );
}

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<TouristPage />} />
        <Route path="/profile" element={<TouristProfile />} />
        <Route path="/authority/dashboard" element={<AuthorityDashboard />} />
        <Route path="/helpline" element={<Helplines />} />
        <Route path="/safeRoute" element={<SafeRoutes/>}/>
        <Route path="/locstatus" element={<LocationStatus/>}/>
      </Routes>
    </Router>
  );
}

export default App;