
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const hearts = [
  { left: "10%", top: "20%", size: 18, delay: 0 },
  { left: "85%", top: "15%", size: 24, delay: 1 },
  { left: "20%", top: "75%", size: 14, delay: 2 },
  { left: "90%", top: "70%", size: 19, delay: 0.5 },
  { left: "50%", top: "10%", size: 13, delay: 1.5 },
  { left: "75%", top: "90%", size: 16, delay: 2.5 },
  { left: "5%", top: "50%", size: 22, delay: 1.2 },
];

function FloatingHearts() {
  return (
    <div className="floating-hearts">
      {hearts.map((heart, index) => (
        <motion.div
          key={index}
          className="floating-heart"
          style={{
            left: heart.left,
            top: heart.top,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [0.25, 0.7, 0.25],
            rotate: [0, 15, -15, 0],
          }}
          transition={{
            duration: 4,
            delay: heart.delay,
            repeat: Infinity,
          }}
        >
          <Heart
            size={heart.size}
            fill="currentColor"
            strokeWidth={0}
          />
        </motion.div>
      ))}
    </div>
  );
}

export default FloatingHearts;