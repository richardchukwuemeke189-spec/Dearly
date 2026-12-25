
import { useState } from "react";
import { motion } from "framer-motion";

function ChristmasGift({ onOpen }) {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    if (opened) return;

    setOpened(true);
    setTimeout(() => onOpen?.(), 1100);
  };

  return (
    <div className="christmas-gift-wrapper">
      <motion.button
        className={`christmas-gift ${opened ? "gift-is-open" : ""}`}
        onClick={handleOpen}
        whileHover={!opened ? { scale: 1.06, y: -5 } : {}}
        whileTap={!opened ? { scale: 0.95 } : {}}
        disabled={opened}
        aria-label="Open your Christmas gift"
      >
        <motion.span
          className="gift-bow"
          animate={opened ? { y: -55, opacity: 0, rotate: 25 } : {}}
          transition={{ duration: 0.6 }}
        >
          🎀
        </motion.span>

        <motion.span
          className="gift-lid"
          animate={opened ? { y: -65, rotate: -18, opacity: 0 } : {}}
          transition={{ duration: 0.7 }}
        />

        <span className="gift-ribbon" />

        <span className="gift-box">
          <span className="gift-ribbon-vertical" />
        </span>

        {opened && (
          <motion.span
            className="gift-sparkles"
            initial={{ opacity: 0, scale: 0.3 }}
            animate={{ opacity: 1, scale: 1.4, y: -35 }}
          >
            ✨ ✨ ✨
          </motion.span>
        )}

        {!opened && (
          <span className="gift-hint">A little surprise for you</span>
        )}
      </motion.button>
    </div>
  );
}

export default ChristmasGift;