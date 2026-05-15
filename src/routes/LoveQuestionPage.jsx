import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import FloatingHearts from "../components/FloatingHearts";
import ConfettiExplosion from "../components/ConfettiExplosion";

const teasingTexts = [
  "Are you sure? 😏",
  "Think again 😂",
  "Wrong answer ❤️",
  "Try harder 😜",
  "No escaping 😭",
];

export default function LoveQuestionPage() {
  const navigate = useNavigate();

  const [celebrate, setCelebrate] = useState(false);

  const [noPosition, setNoPosition] = useState({
    top: 0,
    left: 0,
    moved: false,
  });

  const [tease, setTease] = useState("You only have one correct option ❤️");

  const moveButton = () => {
    const maxX = window.innerWidth - 180;
    const maxY = window.innerHeight - 80;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    setNoPosition({
      top: randomY,
      left: randomX,
      moved: true,
    });

    setTease(
      teasingTexts[Math.floor(Math.random() * teasingTexts.length)]
    );
  };

  const handleYes = () => {
    setCelebrate(true);

    setTimeout(() => {
      navigate("/gallery");
    }, 2500);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      <FloatingHearts />

      {celebrate && <ConfettiExplosion />}

      <motion.h1
        initial={{ opacity: 0, y: -60 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl md:text-7xl font-bold mb-20 text-center"
      >
        Are you really my Bachha? ❤️
      </motion.h1>

      <div className="relative flex items-center gap-10">
        {/* YES BUTTON */}
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleYes}
          className="px-10 py-4 rounded-full bg-pink-500 text-white text-2xl font-bold shadow-[0_0_30px_rgba(255,105,180,0.8)]"
        >
          Yes ❤️
        </motion.button>

        {/* NO BUTTON */}
        <motion.button
          onMouseEnter={moveButton}
          animate={
            noPosition.moved
              ? {
                  top: noPosition.top,
                  left: noPosition.left,
                }
              : {}
          }
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 20,
          }}
          className={`
            px-10 py-4 rounded-full bg-red-400 text-white text-2xl font-bold
            shadow-[0_0_20px_rgba(255,0,0,0.5)]
            ${noPosition.moved ? "fixed" : "relative"}
          `}
        >
          No 😢
        </motion.button>
      </div>

      <motion.p
        key={tease}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute bottom-16 text-2xl text-white"
      >
        {tease}
      </motion.p>
    </div>
  );
}