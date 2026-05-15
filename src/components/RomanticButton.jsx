import { motion } from "framer-motion";

export default function RomanticButton({ text, onClick }) {
  return (
    <motion.button
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      animate={{
        boxShadow: [
          "0 0 10px #ff5c8d",
          "0 0 25px #ff5c8d",
          "0 0 10px #ff5c8d",
        ],
      }}
      transition={{
        repeat: Infinity,
        duration: 2,
      }}
      onClick={onClick}
      className="px-10 py-4 rounded-full bg-pink-500 text-white font-bold text-xl"
    >
      {text}
    </motion.button>
  );
}