import { useState, useRef } from "react";
import Loading from "../components/Loading";
import { useLanguage } from "../components/LanguageContext";
import { useTranslation } from "../components/useTranslation";
import { fetchRoutes, calculateSafetyScore } from "../utils/routes";
import axios from "axios";

export default function SafeRoutes() {
  const { language } = useLanguage();
  const { labels, loading } = useTranslation(language);

  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [sourceCoords, setSourceCoords] = useState(null);
  const [destinationCoords, setDestinationCoords] = useState(null);
  const [sourceSuggestions, setSourceSuggestions] = useState([]);
  const [destinationSuggestions, setDestinationSuggestions] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [fetching, setFetching] = useState(false);

  const sourceTimer = useRef(null);
  const destinationTimer = useRef(null);

  const fetchSuggestions = async (query, setSuggestions) => {
    if (!query) return setSuggestions([]);
    try {
      const res = await axios.get("https://nominatim.openstreetmap.org/search", {
        params: { q: query, format: "json", limit: 5 },
      });
      setSuggestions(res.data);
    } catch (err) {
      console.error("Suggestions error:", err);
      setSuggestions([]);
    }
  };

  const handleSourceChange = (e) => {
    const value = e.target.value;
    setSource(value);
    setSourceCoords(null);

    if (sourceTimer.current) clearTimeout(sourceTimer.current);

    // Debounce API call
    sourceTimer.current = setTimeout(() => {
      fetchSuggestions(value, setSourceSuggestions);
    }, 400);
  };

  const handleDestinationChange = (e) => {
    const value = e.target.value;
    setDestination(value);
    setDestinationCoords(null);

    if (destinationTimer.current) clearTimeout(destinationTimer.current);

    // Debounce API call
    destinationTimer.current = setTimeout(() => {
      fetchSuggestions(value, setDestinationSuggestions);
    }, 400);
  };

  const findRoutes = async () => {
    if (!sourceCoords || !destinationCoords)
      return alert("Select valid source and destination");

    setFetching(true);

    try {
      let routeList = await fetchRoutes(sourceCoords, destinationCoords);

      // Assign safety scores
      for (let i = 0; i < routeList.length; i++) {
        routeList[i].safetyScore = await calculateSafetyScore(routeList[i]);
      }

      // Sort by safety
      routeList.sort((a, b) => b.safetyScore - a.safetyScore);

      setRoutes(routeList);
    } catch (err) {
      console.error("Route fetch error:", err);
      alert("Failed to fetch routes.");
    } finally {
      setFetching(false);
    }
  };

  if (loading || fetching) return <Loading text="Finding Routes..." />;

  return (
    <div className="min-h-screen p-6 bg-gray-900 text-white flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-6">{labels.safeRoutes || "Safe Routes"}</h1>

      {/* Input Form */}
      <div className="bg-gray-800 p-6 rounded-xl shadow-md w-full max-w-xl flex flex-col gap-4 mb-8">
        {/* Source Input */}
        <div className="relative">
          <input
            type="text"
            placeholder={labels.source || "Enter Source"}
            value={source}
            onChange={handleSourceChange}
            className="p-3 rounded-lg bg-gray-700 border border-gray-600 text-white w-full"
          />
          {sourceSuggestions.length > 0 && (
            <ul className="absolute z-10 bg-gray-800 border border-gray-600 w-full mt-1 rounded-lg max-h-48 overflow-y-auto">
              {sourceSuggestions.map((item, idx) => (
                <li
                  key={idx}
                  className="p-2 hover:bg-gray-700 cursor-pointer"
                  onClick={() => {
                    setSource(item.display_name);
                    setSourceCoords({ lat: parseFloat(item.lat), lon: parseFloat(item.lon) });
                    setSourceSuggestions([]);
                  }}
                >
                  {item.display_name}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Destination Input */}
        <div className="relative">
          <input
            type="text"
            placeholder={labels.destination || "Enter Destination"}
            value={destination}
            onChange={handleDestinationChange}
            className="p-3 rounded-lg bg-gray-700 border border-gray-600 text-white w-full"
          />
          {destinationSuggestions.length > 0 && (
            <ul className="absolute z-10 bg-gray-800 border border-gray-600 w-full mt-1 rounded-lg max-h-48 overflow-y-auto">
              {destinationSuggestions.map((item, idx) => (
                <li
                  key={idx}
                  className="p-2 hover:bg-gray-700 cursor-pointer"
                  onClick={() => {
                    setDestination(item.display_name);
                    setDestinationCoords({ lat: parseFloat(item.lat), lon: parseFloat(item.lon) });
                    setDestinationSuggestions([]);
                  }}
                >
                  {item.display_name}
                </li>
              ))}
            </ul>
          )}
        </div>

        <button
          onClick={findRoutes}
          className="bg-blue-600 hover:bg-blue-700 p-3 rounded-lg font-semibold"
        >
          {labels.findRoutes || "Find Routes"}
        </button>
      </div>

      {/* Display Routes */}
      <div className="w-full max-w-xl flex flex-col gap-4">
        {routes.map((route, idx) => (
          <div
            key={idx}
            className="bg-gray-800 p-4 rounded-xl shadow-md flex justify-between items-center"
          >
            <div>
              <h2 className="font-bold text-lg">{route.name}</h2>
              <p className="text-gray-300 text-sm">
                {labels.distance || "Distance"}: {route.distance}, {labels.duration || "Duration"}: {route.duration}
              </p>
            </div>
            <div className="flex flex-col items-end">
              <span className="font-bold text-green-400">{route.safetyScore}/100</span>
              <div className="w-24 h-2 bg-gray-700 rounded mt-1">
                <div
                  className="h-2 bg-green-400 rounded"
                  style={{ width: `${route.safetyScore}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
