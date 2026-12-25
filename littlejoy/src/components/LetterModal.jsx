
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Heart, Mail } from "lucide-react";

function LetterModal({
  letter,
  onClose,
  signature = "With love,",
  recipient = "Someone special",
}) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (!letter) return;

    setRevealed(false);

    const timer = setTimeout(() => {
      setRevealed(true);
    }, 850);

    return () => clearTimeout(timer);
  }, [letter]);

  return (
    <AnimatePresence>
      {letter && (
        <motion.div
          className="letter-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          {!revealed ? (
            <motion.div
              className="opening-envelope"
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
            >
              <Mail size={75} strokeWidth={1} />

              <motion.div
                className="opening-heart"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <Heart size={27} fill="currentColor" />
              </motion.div>

              <motion.div
                className="envelope-flap"
                initial={{ rotateX: 0 }}
                animate={{ rotateX: -180 }}
                transition={{ duration: 0.7, delay: 0.15 }}
              />

              <p>A little note for you...</p>
            </motion.div>
          ) : (
            <motion.div
              className="letter-paper"
              initial={{ opacity: 0, y: 35, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="letter-close"
                onClick={onClose}
                aria-label="Close letter"
              >
                <X size={20} />
              </button>

              <div className="letter-top-icon">
                {letter.emoji}
              </div>

              <p className="letter-recipient">
                To: {recipient}
              </p>

              <span className="letter-label">
                A LITTLE NOTE FOR YOU
              </span>

              <h2>{letter.title}</h2>

              <div className="letter-divider">
                <span />
                <Heart size={15} fill="currentColor" />
                <span />
              </div>

              <p className="letter-message">
                {letter.message}
              </p>

              <div className="letter-signature">
                {signature}
                <Heart size={14} fill="currentColor" />
              </div>
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default LetterModal;