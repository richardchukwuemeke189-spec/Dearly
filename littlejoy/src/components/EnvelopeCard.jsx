import { motion } from "framer-motion";
import { Heart, MailOpen } from "lucide-react";

function EnvelopeCard({ letter, index, onClick }) {
  return (
    <motion.button
      className="envelope-card"
      onClick={onClick}
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.12, duration: 0.5 }}
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
    >
      <div className="envelope-illustration">
        <div className="envelope-icon">
          <MailOpen size={37} strokeWidth={1.3} />
          <Heart
            className="envelope-heart"
            size={17}
            fill="currentColor"
          />
        </div>
      </div>

      <span className="envelope-number">
        LETTER 0{letter.id}
      </span>

      <h3>{letter.title}</h3>

      <p>{letter.subtitle}</p>

      <span className="envelope-open">
        Open letter <span>→</span>
      </span>

      <span className="envelope-emoji">{letter.emoji}</span>
    </motion.button>
  );
}

export default EnvelopeCard;