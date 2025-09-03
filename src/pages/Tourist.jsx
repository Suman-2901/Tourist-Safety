import { MapPin, Shield, Phone, Users } from "lucide-react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useLanguage } from "../components/LanguageContext";
import ChatbotWidget from "../components/chatbot";
import { useTranslation } from "../components/useTranslation"; // import the hook
import { Link } from "react-router-dom";
import Loading from "../components/Loading";
export default function TouristPage() {
  const { language } = useLanguage();
  const {labels,loading} = useTranslation(language); // automatically translated labels

  if (loading) {
    return <Loading text="Loading Dashboard" />
  }


  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.25, delayChildren: 0.3 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white p-6 flex flex-col items-center relative">
      
      {/* Header */}
      <motion.h1
        className="p-6 text-4xl font-extrabold text-center mb-8 bg-gradient-to-r from-blue-400 via-green-400 to-purple-400 bg-clip-text text-transparent"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {labels.dashboardTitle || "Loading..."}
      </motion.h1>

      {/* Quick Action Cards */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        {/** SOS */}
        <motion.div
          variants={cardVariants}
          whileHover={{ scale: 1.05 }}
          className="bg-gray-800/70 border border-gray-700 rounded-2xl p-6 flex flex-col items-center"
        >
          <Shield size={40} className="text-red-400 mb-4" />
          <h2 className="text-xl font-bold mb-2">{labels.sos}</h2>
          <button className="w-full bg-red-600 hover:bg-red-700 p-2 rounded-xl">
            {labels.sendSOS}
          </button>
        </motion.div>

        {/** Safe Routes */}
        <motion.div
          variants={cardVariants}
          whileHover={{ scale: 1.05 }}
          className="bg-gray-800/70 border border-gray-700 rounded-2xl p-6 flex flex-col items-center"
        >
          <MapPin size={40} className="text-blue-400 mb-4" />
          <h2 className="text-xl font-bold mb-2">{labels.safeRoutes}</h2>
          <Link to="/safeRoute" className="w-full">
            <button className="w-full bg-blue-600 hover:bg-blue-700 p-2 rounded-xl">
              {labels.viewMap}
            </button>
          </Link>
        </motion.div>

        {/** Helpline */}
        <motion.div
          variants={cardVariants}
          whileHover={{ scale: 1.05 }}
          className="bg-gray-800/70 border border-gray-700 rounded-2xl p-6 flex flex-col items-center"
        >
          <Phone size={40} className="text-yellow-400 mb-4" />
          <h2 className="text-xl font-bold mb-2">{labels.helpline}</h2>
          <Link to="/helpline" className="w-full">
            <button className="w-full bg-yellow-600 hover:bg-yellow-700 p-2 rounded-xl">
              {labels.helpline}
            </button>
          </Link>
        </motion.div>

        {/** Travel History */}
        <motion.div
          variants={cardVariants}
          whileHover={{ scale: 1.05 }}
          className="bg-gray-800/70 border border-gray-700 rounded-2xl p-6 flex flex-col items-center"
        >
          <h2 className="text-xl font-bold mb-2">{labels.travelHistory}</h2>
          <button className="w-full bg-indigo-600 hover:bg-indigo-700 p-2 rounded-xl">
            {labels.viewHistory}
          </button>
        </motion.div>

        {/** E-FIR */}
        <motion.div
          variants={cardVariants}
          whileHover={{ scale: 1.05 }}
          className="bg-gray-800/70 border border-gray-700 rounded-2xl p-6 flex flex-col items-center"
        >
          <h2 className="text-xl font-bold mb-2">{labels.eFIR}</h2>
          <button className="w-full bg-purple-600 hover:bg-purple-700 p-2 rounded-xl">
            {labels.fileReport}
          </button>
        </motion.div>
        
        {/** Location Status */}
        <motion.div
          variants={cardVariants}
          whileHover={{ scale: 1.05 }}
          className="bg-gray-800/70 border border-gray-700 rounded-2xl p-6 flex flex-col items-center"
        >
          <h2 className="text-xl font-bold mb-2">{labels.locationStatus}</h2>
          <p className="text-blue-400 font-bold text-lg">Safe Zone</p>
          <Link to="/locstatus" className="w-full">
            <button className="w-full bg-purple-600 hover:bg-purple-700 p-2 rounded-xl">
              {labels.locstatus}
            </button>
          </Link>
        </motion.div>

        {/** Family Dashboard */}
        <motion.div
          variants={cardVariants}
          whileHover={{ scale: 1.05 }}
          className="bg-gray-800/70 border border-gray-700 rounded-2xl p-6 flex flex-col items-center"
        >
          <Users size={40} className="text-pink-400 mb-4" />
          <h2 className="text-xl font-bold mb-2">{labels.familyDashboard}</h2>
          <button className="w-full bg-pink-600 hover:bg-pink-700 p-2 rounded-xl">
            {labels.shareLocation}
          </button>
        </motion.div>
      </motion.div>

      {/* Chatbot */}
      <ChatbotWidget />
    </div>
  );
}
