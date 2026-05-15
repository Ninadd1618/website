import { motion } from "framer-motion";
import { useState } from "react";
import images from "../data/images";
import quotes from "../data/quotes";

export default function HeartGallery() {
  const rows = [
  { count: 5, offset: 180 },

  { count: 7, offset: 120 },

  { count: 9, offset: 70 },

  { count: 10, offset: 25 },

  { count: 11, offset: 0 },

  { count: 11, offset: 0 },

  { count: 10, offset: 30 },

  { count: 9, offset: 80 },

  { count: 8, offset: 140 },

  { count: 6, offset: 230 },
];

  let imageIndex = 0;

  return (
    <div className="flex justify-center items-center w-full">
      {/* HEART CONTAINER */}
      <div
        className="
          relative
          w-[950px]
          h-[850px]
          overflow-hidden
        "
        style={{
          clipPath:
            "path('M477 820 C120 600 0 370 0 190 C0 60 120 -10 250 40 C350 80 420 180 477 250 C534 180 604 80 704 40 C834 -10 954 60 954 190 C954 370 834 600 477 820 Z')",

          background:
            "linear-gradient(135deg, rgba(255,192,203,0.28), rgba(255,105,180,0.18))",

          boxShadow:
            "0 0 100px rgba(255,105,180,0.4)",

          backdropFilter: "blur(14px)",
        }}
      >
        {rows.map((row, rowIndex) => {
          return Array.from({ length: row.count }).map((_, colIndex) => {
            const img =
              images[
                imageIndex % images.length
              ];

            const quote =
              quotes[
                imageIndex % quotes.length
              ];

            const sizes = [62, 72, 82, 92];

            const size =
              sizes[
                (rowIndex + colIndex) %
                  sizes.length
              ];

            const left =
              row.offset +
              colIndex * 90 +
              (colIndex % 2) * 5;

            const top =
              20 +
              rowIndex * 72 +
              (rowIndex % 2) * 6;

            const rotate =
              ((colIndex % 3) - 1) * 2.5;

            imageIndex++;

            return (
              <FlipCard
                key={imageIndex}
                img={img}
                quote={quote}
                size={size}
                left={left}
                top={top}
                rotate={rotate}
              />
            );
          });
        })}
      </div>
    </div>
  );
}

/*
  FLIP CARD COMPONENT
*/

function FlipCard({
  img,
  quote,
  size,
  left,
  top,
  rotate,
}) {
  const [flipped, setFlipped] =
    useState(false);

  return (
    <motion.div
      className="absolute"
      style={{
        left,
        top,
        width: size,
        height: size,
        perspective: "1200px",
        rotate: `${rotate}deg`,
      }}
      whileHover={{
        scale: 3.15,
        zIndex: 100,
      }}
      transition={{
        duration: 0.3,
      }}
      onClick={() =>
        setFlipped(!flipped)
      }
    >
      {/* FLIP CONTAINER */}
      <motion.div
        animate={{
          rotateY: flipped ? 180 : 0,
        }}
        transition={{
          duration: 0.6,
        }}
        className="
          relative
          w-full
          h-full
        "
        style={{
          transformStyle:
            "preserve-3d",
        }}
      >
        {/* FRONT IMAGE */}
        <div
          className="
            absolute
            inset-0
          "
          style={{
            backfaceVisibility:
              "hidden",
          }}
        >
          <img
            src={img.src}
            alt=""
            className="
              w-full
              h-full
              object-cover
              rounded-2xl
              border-[3px]
              border-pink-100
              shadow-[0_8px_20px_rgba(0,0,0,0.25)]
            "
          />
        </div>

        {/* BACK QUOTE */}
        <div
          className="
            absolute
            inset-0
            rounded-2xl
            bg-[#6d3b58]
            flex
            items-center
            justify-center
            text-center
            text-white
            text-[10px]
            font-semibold
            p-2
            shadow-xl
          "
          style={{
            transform: "rotateY(180deg)",
            backfaceVisibility:
              "hidden",
          }}
        >
          {quote}
        </div>
      </motion.div>
    </motion.div>
  );
}