import { Shield, Users, FileText, MapPin } from "lucide-react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useLanguage } from "../components/LanguageContext";
import { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";
import { batchTranslate } from "../utils/translateAPI";
import Loading from "../components/Loading";

const travelScoreData = [
  { name: "Tourist A", score: 90 },
  { name: "Tourist B", score: 70 },
  { name: "Tourist C", score: 85 },
  { name: "Tourist D", score: 60 },
];

const containerVariants = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.25, delayChildren: 0.3 } } };
const cardVariants = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } };

export default function AuthorityDashboard() {
  const { language } = useLanguage();
  const [labels, setLabels] = useState({});
  const [loading, setLoading] = useState(true);
  const [incidents, setIncidents] = useState([]);

  const staticLabels = [
    "Authority Dashboard",
    "SOS Emergency",
    "Safe Routes",
    "Family Dashboard",
    "E-FIR",
    "Travel Safety Scores",
    "Recent Incidents",
    "ID",
    "Tourist",
    "Type",
    "Status",
    "Active",
    "Filed",
    "Pending",
    "Safe Zones",
    "Active Tourists",
    "Resolved"
  ];

  // Batch translation function

  useEffect(() => {
    setLoading(true);
    batchTranslate(staticLabels,language).then((res) => {
      setLabels(res);
      setLoading(false);
    });

    // Mocked incidents data
    setIncidents([
      { id: 1, tourist: "Tourist A", type: "SOS Emergency", status: "Resolved" },
      { id: 2, tourist: "Tourist B", type: "Travel Alert", status: "Pending" },
      { id: 3, tourist: "Tourist C", type: "E-FIR", status: "Resolved" },
    ]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);

  if (loading) {
    return <Loading text="Loading Dashboard" />
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6 flex flex-col gap-6">
      {/* Header */}
      <motion.h1
        className="text-4xl font-extrabold text-center mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {labels["Authority Dashboard"]}
      </motion.h1>

      {/* Quick Stats Cards */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        variants={containerVariants}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={cardVariants} className="bg-gray-800/70 border border-gray-700 rounded-2xl p-6 flex flex-col items-center">
          <Shield size={40} className="text-red-400 mb-4"/>
          <h2 className="text-xl font-bold">{labels["SOS Emergency"]}</h2>
          <p className="text-lg mt-2">{incidents.filter(i => i.type === "SOS Emergency").length} {labels["Active"]}</p>
        </motion.div>

        <motion.div variants={cardVariants} className="bg-gray-800/70 border border-gray-700 rounded-2xl p-6 flex flex-col items-center">
          <MapPin size={40} className="text-blue-400 mb-4"/>
          <h2 className="text-xl font-bold">{labels["Safe Routes"]}</h2>
          <p className="text-lg mt-2">12 {labels["Safe Zones"]}</p>
        </motion.div>

        <motion.div variants={cardVariants} className="bg-gray-800/70 border border-gray-700 rounded-2xl p-6 flex flex-col items-center">
          <Users size={40} className="text-pink-400 mb-4"/>
          <h2 className="text-xl font-bold">{labels["Family Dashboard"]}</h2>
          <p className="text-lg mt-2">24 {labels["Active Tourists"]}</p>
        </motion.div>

        <motion.div variants={cardVariants} className="bg-gray-800/70 border border-gray-700 rounded-2xl p-6 flex flex-col items-center">
          <FileText size={40} className="text-yellow-400 mb-4"/>
          <h2 className="text-xl font-bold">{labels["E-FIR"]}</h2>
          <p className="text-lg mt-2">{incidents.filter(i => i.type === "E-FIR").length} {labels["Filed"]}</p>
        </motion.div>
      </motion.div>

      {/* Travel Score Chart */}
      <div className="bg-gray-800/70 p-6 rounded-2xl border border-gray-700">
        <h2 className="text-2xl font-bold mb-4">{labels["Travel Safety Scores"]}</h2>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={travelScoreData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="score" stroke="#8884d8" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Incident Table */}
      <div className="bg-gray-800/70 p-6 rounded-2xl border border-gray-700">
        <h2 className="text-2xl font-bold mb-4">{labels["Recent Incidents"]}</h2>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="py-2">{labels["ID"]}</th>
              <th className="py-2">{labels["Tourist"]}</th>
              <th className="py-2">{labels["Type"]}</th>
              <th className="py-2">{labels["Status"]}</th>
            </tr>
          </thead>
          <tbody>
            {incidents.map(incident => (
              <tr key={incident.id} className="border-b border-gray-700">
                <td className="py-2">{incident.id}</td>
                <td className="py-2">{incident.tourist}</td>
                <td className="py-2">{incident.type}</td>
                <td className={`py-2 ${incident.status === "Pending" ? "text-yellow-400" : "text-green-400"}`}>{labels[incident.status] || incident.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
