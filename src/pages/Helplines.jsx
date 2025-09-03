import { useEffect, useState } from "react";
import { useLanguage } from "../components/LanguageContext";
import { Phone, MapPin, LocateFixed } from "lucide-react";
import { batchTranslate } from "../utils/translateAPI";
function Helplines() {
  const { language } = useLanguage();

  const [location, setLocation] = useState(null);
  const [error, setError] = useState("");
  const [translatedTexts, setTranslatedTexts] = useState({});
  const [loading, setLoading] = useState(true);

  const helplines = [
    { name: "Police Emergency", number: "100" },
    { name: "Tourist Helpline", number: "1363" },
    { name: "Women Helpline", number: "1091" },
    { name: "Medical Emergency", number: "108" },
  ];

  const policeStations = [
    {
      name: "City Police Station",
      address: "MG Road, Near Central Mall, Imphal, Manipur",
      contact: "0385-2421234",
    },
    {
      name: "Airport Police Station",
      address: "Bir Tikendrajit International Airport, Imphal",
      contact: "0385-2456789",
    },
    {
      name: "Tourist Police Station",
      address: "Tourism Office Complex, Imphal",
      contact: "0385-2223344",
    },
  ];

  // Function to batch translate multiple texts


  // Translate static texts + helplines + police stations
  useEffect(() => {
    const allTexts = [
      "Emergency Helplines & Police Contacts",
      "Quick access to emergency numbers and nearby police stations for your safety.",
      "Your Current Location:",
      "Helpline Numbers",
      "Nearby Police Stations",
      ...helplines.map((h) => h.name),
      ...policeStations.flatMap((p) => [p.name, p.address]),
    ];

    setLoading(true);
    batchTranslate(allTexts,language).then((res) => {
      setTranslatedTexts(res);
      setLoading(false);
    });
  }, [language]);

  // Detect user location
  useEffect(() => {
    if (!("geolocation" in navigator)) {
      setError("Geolocation not supported by your browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );
          const data = await res.json();
          const address = data.display_name;
          setLocation({ lat: latitude, lon: longitude, address });

          // Translate the address dynamically
          const translatedAddr = await batchTranslate([address]);
          setTranslatedTexts((prev) => ({ ...prev, ...translatedAddr }));
        } catch {
          setError("Unable to fetch address, showing coordinates only.");
          setLocation({ lat: latitude, lon: longitude });
        }
      },
      () => setError("Location access denied. Enable GPS for best experience."),
      { enableHighAccuracy: true }
    );
  }, [language]);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-10 animate-pulse">
        <div className="h-8 bg-gray-300 rounded w-1/3 mb-4"></div>
        <div className="h-6 bg-gray-200 rounded w-1/2 mb-2"></div>
        <div className="h-6 bg-gray-200 rounded w-2/3 mb-2"></div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      {/* Page Heading */}
      <div className="bg-gradient-to-r from-yellow-500 to-yellow-700 text-white p-6 rounded-2xl shadow-md mb-8">
        <h1 className="text-3xl font-extrabold mb-2">
          {translatedTexts["Emergency Helplines & Police Contacts"]}
        </h1>
        <p className="text-white/90">
          {translatedTexts[
            "Quick access to emergency numbers and nearby police stations for your safety."
          ]}
        </p>
      </div>

      {/* Show User Location */}
      {location ? (
        <div className="bg-white shadow-md rounded-xl p-5 border mb-10 flex items-start gap-3">
          <LocateFixed className="text-yellow-600 mt-1" size={22} />
          <div>
            <p className="font-semibold text-gray-800">
              📍 {translatedTexts["Your Current Location:"]}
            </p>
            <p className="text-gray-600">
              {location.address
                ? translatedTexts[location.address] || location.address
                : `Lat: ${location.lat}, Lon: ${location.lon}`}
            </p>
          </div>
        </div>
      ) : (
        <p className="text-red-600 mb-8">{error}</p>
      )}

      {/* Helpline Numbers */}
      <div className="mb-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <Phone className="text-yellow-600" />{" "}
          {translatedTexts["Helpline Numbers"]}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {helplines.map((h, idx) => (
            <div
              key={idx}
              className="bg-white shadow-md rounded-xl p-6 border hover:shadow-xl hover:-translate-y-1 transition transform"
            >
              <p className="font-semibold text-gray-700">
                {translatedTexts[h.name]}
              </p>
              <a
                href={`tel:${h.number}`}
                className="text-2xl text-blue-600 font-bold mt-2 block"
              >
                {h.number}
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Police Stations */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <MapPin className="text-yellow-600" /> {translatedTexts["Nearby Police Stations"]}
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {policeStations.map((p, idx) => (
            <div
              key={idx}
              className="bg-gray-50 shadow-md rounded-xl p-6 border hover:shadow-xl hover:-translate-y-1 transition transform"
            >
              <h3 className="text-lg font-bold text-gray-800 mb-2">
                {translatedTexts[p.name]}
              </h3>
              <p className="text-gray-600 mb-2">{translatedTexts[p.address]}</p>
              <a
                href={`tel:${p.contact}`}
                className="text-blue-600 font-semibold flex items-center gap-2"
              >
                <Phone size={18} /> {p.contact}
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Helplines;
