// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

export default function Loading({ text = "Loading Dashboard..." }) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      
      {/* Animated Gradient Circle Loader */}
      <motion.div
        className="h-16 w-16 rounded-full bg-gradient-to-r from-blue-400 to-purple-500"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.7, 1, 0.7],
        }}
        transition={{
          duration: 1.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Animated Loading Text */}
      <motion.p
        className="mt-6 text-lg font-semibold tracking-wide text-gray-300"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        {text} <span className="animate-pulse">...</span>
      </motion.p>
    </div>
  );
}
