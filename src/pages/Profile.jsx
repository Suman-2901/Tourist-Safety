import { useEffect, useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Shield, MapPin, Phone, Edit } from "lucide-react";
import QRCode from "react-qr-code";
import { useLanguage } from "../components/LanguageContext";
import { batchTranslate } from "../utils/translateAPI";
import Loading from "../components/Loading";
export default function TouristProfile() {
  const { language } = useLanguage();
  const [translatedTexts, setTranslatedTexts] = useState({});
  const [loading, setLoading] = useState(true);

  const tourist = {
    name: "Suman Kumar",
    id: "TS-NEI-2025-001",
    country: "India",
    phone: "+91 9876543210",
    safetyScore: 92,
    blockchainID: "0x7dE4a9F32A4...",
  };

  const textsToTranslate = [
    "Update Profile",
    "View Trips",
    "Emergency Contacts",
    "Safety Score",
    "Digital ID",
    "/100",
  ];


  useEffect(() => {
    setLoading(true);
    batchTranslate(textsToTranslate,language).then((res) => {
      setTranslatedTexts(res);
      setLoading(false);
    });
  }, [language]);

  if (loading) {
    return <Loading text="Loading Profile" />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white px-6 py-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto"
      >
        {/* Profile Header */}
        <div className="bg-gray-800/70 backdrop-blur-lg border border-gray-700 rounded-2xl shadow-lg p-8 flex flex-col md:flex-row items-center gap-6">
          {/* Profile Picture */}
          <img
            src="https://i.pravatar.cc/150?img=12"
            alt="Tourist"
            className="w-32 h-32 rounded-full border-4 border-blue-500 shadow-md"
          />

          {/* Profile Info */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl font-bold">{tourist.name}</h1>
            <p className="text-gray-300">{tourist.country}</p>
            <p className="text-gray-400 text-sm">{tourist.id}</p>

            <div className="mt-4 flex flex-wrap gap-3 justify-center md:justify-start">
              <button className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg flex items-center gap-2">
                <Edit size={16} /> {translatedTexts["Update Profile"]}
              </button>
              <button className="border border-gray-500 px-4 py-2 rounded-lg flex items-center gap-2">
                <MapPin size={16} /> {translatedTexts["View Trips"]}
              </button>
              <button className="border border-gray-500 px-4 py-2 rounded-lg flex items-center gap-2">
                <Phone size={16} /> {translatedTexts["Emergency Contacts"]}
              </button>
            </div>
          </div>
        </div>

        {/* Safety Score + QR Code */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          {/* Safety Score */}
          <div className="bg-gray-800/70 border border-gray-700 rounded-2xl shadow-lg p-6 text-center">
            <Shield className="mx-auto text-blue-400" size={40} />
            <h2 className="text-xl font-semibold mt-2">
              {translatedTexts["Safety Score"]}
            </h2>
            <p className="text-5xl font-bold text-green-400 mt-3">{tourist.safetyScore}</p>
            <p className="text-sm text-gray-400 mt-1">{translatedTexts["/100"]}</p>
          </div>

          {/* QR Code */}
          <div className="bg-gray-800/70 border border-gray-700 rounded-2xl shadow-lg p-6 text-center">
            <h2 className="text-xl font-semibold mb-4">
              {translatedTexts["Digital ID"]}
            </h2>
            <div className="flex justify-center">
              <QRCode
                value={tourist.blockchainID}
                size={128}
                bgColor="transparent"
                fgColor="#00FFFF"
              />
            </div>
            <p className="text-gray-400 text-xs mt-3">{tourist.blockchainID}</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
