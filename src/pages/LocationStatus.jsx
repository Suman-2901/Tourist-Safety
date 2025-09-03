import { useState, useEffect } from "react";
import { MapPin, Thermometer, AlertCircle, TrafficCone, AlertTriangle, Newspaper } from "lucide-react";
import { useLanguage } from "../components/LanguageContext";
import { useTranslation } from "../components/useTranslation";
import Loading from "../components/Loading";
export default function LocationStatus() {
  const { language } = useLanguage();
  const { labels, loading } = useTranslation(language);

  const [location, setLocation] = useState(null);
  const [customLocation, setCustomLocation] = useState("");
  const [statusData, setStatusData] = useState(null);
  const [error, setError] = useState("");

  // Fetch status data (mocked here)
  // eslint-disable-next-line no-unused-vars
  const fetchStatus = async (loc) => {
    try {
      const data = {
        weather: `${Math.floor(Math.random() * 35 + 10)}°C, Sunny`,
        crimeReport: `${Math.floor(Math.random() * 10)} incidents reported in last 24h`,
        traffic: `${Math.floor(Math.random() * 100)} vehicles/km, Moderate`,
        alerts: ["Road maintenance near main street", "Heavy rainfall expected"],
        disasters: ["Flood warning in river basin", "Cyclone alert in coastal area"],
        publicNews: ["Strike by local transport union", "Minor protest near downtown", "Security alert issued for city center"],
      };
      setStatusData(data);
    } catch (err) {
      setError("Unable to fetch location status.");
      console.error(err);
    }
  };

  // Reverse geocode to get human-readable address
  const reverseGeocode = async (lat, lon) => {
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`);
      const data = await res.json();
      return data.display_name || "Unknown Location";
    } catch (err) {
      console.error("Reverse geocoding failed", err);
      return "Unknown Location";
    }
  };

  // Detect current location
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const { latitude, longitude } = pos.coords;
          const name = await reverseGeocode(latitude, longitude);
          setLocation({ lat: latitude, lon: longitude, name });
          fetchStatus({ lat: latitude, lon: longitude });
        },
        () => setError("Location access denied.")
      );
    } else {
      setError("Geolocation not supported.");
    }
  }, []);

  const handleCustomLocation = async () => {
    if (!customLocation) return alert("Enter a location name");
    // Here, you should convert customLocation to coordinates via a Geocoding API
    const loc = { lat: 0, lon: 0, name: customLocation }; // Mock for now
    setLocation(loc);
    fetchStatus(loc);
    setCustomLocation("");
  };

  if (loading) return <Loading text="Loading Status" />;

  return (
    <div className="min-h-screen p-6 bg-gray-900 text-white flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-6">{labels.locationStatus || "Location Status"}</h1>

      {/* Location Input */}
      <div className="flex gap-2 mb-6 w-full max-w-md">
        <input
          type="text"
          placeholder={labels.enterLocation || "Enter Location"}
          value={customLocation}
          onChange={(e) => setCustomLocation(e.target.value)}
          className="flex-1 p-3 rounded-lg bg-gray-700 border border-gray-600 text-white"
        />
        <button
          onClick={handleCustomLocation}
          className="bg-blue-600 hover:bg-blue-700 p-3 rounded-lg"
        >
          {labels.check || "Check"}
        </button>
      </div>

      {error && <p className="text-red-400 mb-4">{error}</p>}

      {location && statusData && (
        <div className="bg-gray-800 p-6 rounded-xl shadow-md w-full max-w-md flex flex-col gap-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <MapPin /> {location.name}
          </h2>

          <div className="flex items-center gap-2">
            <Thermometer className="text-yellow-400" />
            <span>{labels.weather || "Weather"}: {statusData.weather}</span>
          </div>

          <div className="flex items-center gap-2">
            <AlertCircle className="text-red-400" />
            <span>{labels.crimeReport || "Crime Report"}: {statusData.crimeReport}</span>
          </div>

          <div className="flex items-center gap-2">
            <TrafficCone className="text-orange-400" />
            <span>{labels.traffic || "Traffic"}: {statusData.traffic}</span>
          </div>

          {statusData.alerts?.length > 0 && (
            <div className="mt-4">
              <h3 className="font-semibold flex items-center gap-2">
                <AlertTriangle className="text-red-400" />
                {labels.alerts || "Alerts"}
              </h3>
              <ul className="list-disc ml-5 mt-2 text-gray-300">
                {statusData.alerts.map((alert, idx) => (
                  <li key={idx}>{alert}</li>
                ))}
              </ul>
            </div>
          )}

          {statusData.disasters?.length > 0 && (
            <div className="mt-4">
              <h3 className="font-semibold flex items-center gap-2">
                <AlertTriangle className="text-yellow-400" />
                {labels.disasters || "Climatic Disasters"}
              </h3>
              <ul className="list-disc ml-5 mt-2 text-gray-300">
                {statusData.disasters.map((disaster, idx) => (
                  <li key={idx}>{disaster}</li>
                ))}
              </ul>
            </div>
          )}

          {statusData.publicNews?.length > 0 && (
            <div className="mt-4">
              <h3 className="font-semibold flex items-center gap-2">
                <Newspaper className="text-blue-400" />
                {labels.publicNews || "Public News"}
              </h3>
              <ul className="list-disc ml-5 mt-2 text-gray-300">
                {statusData.publicNews.map((news, idx) => (
                  <li key={idx}>{news}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
