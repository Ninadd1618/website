import { motion } from "framer-motion";

export default function FloatingHearts() {
  /*
    LEFT SIDE HEARTS
  */

  const leftHearts = Array.from(
    { length: 12 },
    (_, i) => ({
      id: i,
      left:
        Math.random() * 180 + 20,
      duration:
        6 + Math.random() * 5,
      delay: Math.random() * 5,
      size:
        18 + Math.random() * 18,
    })
  );

  /*
    RIGHT SIDE HEARTS
  */

  const rightHearts = Array.from(
    { length: 12 },
    (_, i) => ({
      id: i,
      right:
        Math.random() * 180 + 20,
      duration:
        6 + Math.random() * 5,
      delay: Math.random() * 5,
      size:
        18 + Math.random() * 18,
    })
  );

  return (
    <>
      {/* LEFT HEARTS */}
      {leftHearts.map((heart) => (
        <motion.div
          key={`left-${heart.id}`}
          initial={{
            y: "100vh",
            opacity: 0,
          }}
          animate={{
            y: "-10vh",
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: "linear",
          }}
          style={{
            left: heart.left,
            fontSize: heart.size,
          }}
          className="
            fixed
            text-pink-400
            pointer-events-none
            z-0
          "
        >
          ❤️
        </motion.div>
      ))}

      {/* RIGHT HEARTS */}
      {rightHearts.map((heart) => (
        <motion.div
          key={`right-${heart.id}`}
          initial={{
            y: "100vh",
            opacity: 0,
          }}
          animate={{
            y: "-10vh",
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: "linear",
          }}
          style={{
            right: heart.right,
            fontSize: heart.size,
          }}
          className="
            fixed
            text-pink-400
            pointer-events-none
            z-0
          "
        >
          ❤️
        </motion.div>
      ))}
    </>
  );
}