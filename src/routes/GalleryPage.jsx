import FloatingHearts from "../components/FloatingHearts";
import HeartGallery from "../components/HeartGallery";
import { motion } from "framer-motion";

export default function GalleryPage() {
  return (
    <div className="min-h-screen overflow-hidden relative flex flex-col items-center justify-center px-4 py-20 bg-gradient-to-br from-pink-200 via-pink-300 to-rose-200">
      <FloatingHearts />

      <motion.h1
        initial={{ opacity: 0, y: -80 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl md:text-7xl font-bold mb-16 text-center"
      >
        Our Beautiful Memories ❤️
      </motion.h1>

      <HeartGallery />
      <h1 className="text-xl semibold">Wish you happiest birthday my world😘🤗...</h1>
      <FloatingHearts />
    </div>
  );
}