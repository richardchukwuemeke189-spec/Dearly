
import { motion } from "framer-motion";

const lights = [
  { top: "25%", left: "43%", color: "#e84b4b", delay: 0 },
  { top: "38%", left: "30%", color: "#f5c451", delay: 0.3 },
  { top: "38%", left: "58%", color: "#70c9a0", delay: 0.6 },
  { top: "52%", left: "20%", color: "#f5c451", delay: 0.9 },
  { top: "52%", left: "48%", color: "#e84b4b", delay: 0.4 },
  { top: "52%", left: "72%", color: "#70c9a0", delay: 0.7 },
  { top: "68%", left: "12%", color: "#70c9a0", delay: 0.2 },
  { top: "68%", left: "38%", color: "#f5c451", delay: 0.8 },
  { top: "68%", left: "65%", color: "#e84b4b", delay: 0.5 },
  { top: "68%", left: "85%", color: "#f5c451", delay: 1 },
];

function ChristmasTree() {
  return (
    <motion.div
      className="christmas-tree"
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8 }}
      aria-hidden="true"
    >
      <motion.div
        className="tree-star"
        animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
        transition={{ duration: 2.5, repeat: Infinity }}
      >
        ★
      </motion.div>

      <div className="tree-top" />
      <div className="tree-middle" />
      <div className="tree-bottom" />

      {lights.map((light, index) => (
        <motion.span
          key={index}
          className="tree-light"
          style={{
            top: light.top,
            left: light.left,
            backgroundColor: light.color,
          }}
          animate={{
            opacity: [0.45, 1, 0.45],
            scale: [0.8, 1.25, 0.8],
          }}
          transition={{
            duration: 1.5,
            delay: light.delay,
            repeat: Infinity,
          }}
        />
      ))}

      <div className="tree-trunk" />
      <div className="tree-pot" />
    </motion.div>
  );
}

export default ChristmasTree;