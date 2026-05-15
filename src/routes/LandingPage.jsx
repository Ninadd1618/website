import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import FloatingHearts from "../components/FloatingHearts";
import RomanticButton from "../components/RomanticButton";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
      <FloatingHearts />

      <motion.h1
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1 }}
        className="text-6xl md:text-8xl font-extrabold mb-6"
      >
        Happy Birthday Bachha❤️..
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="text-2xl md:text-4xl mb-6"
      >
        I love you so much my world😘🤗...
      </motion.h2>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="max-w-2xl text-lg glass p-6 rounded-3xl"
      >
        You are the most beautiful part of my life💞😘😘. And I want to spend my entire life with you only...this is just something I did just because I am unable to celebrate your birthday with you😭😭❤️
      </motion.p>

      <div className="mt-12">
        <RomanticButton
          text="Next ❤️"
          onClick={() => navigate("/question")}
        />
      </div>
    </div>
  );
}