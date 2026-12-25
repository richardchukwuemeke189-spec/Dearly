
import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles, ArrowLeft } from "lucide-react";

import ChristmasGift from "./ChristmasGift";

function FinalSurprise({
  onBack,
  label = "ONE LAST LITTLE SURPRISE",
  title = "And one more thing...",
  highlight = "You're special.",
  message1 = "I hope these little letters reminded you that you are loved, appreciated, valued, and deserving of beautiful things.",
  message2 = "Never forget to smile, keep being yourself, and remember that you matter more than you know.",
  closing = "Stay beautiful, always. ❤️",
  footer = "Made with love, just for you ♡",
}) {
  const [giftOpened, setGiftOpened] = useState(false);

  return (
    <section className="final-surprise">
      {!giftOpened ? (
        <motion.div
          className="surprise-content gift-intro"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="surprise-label">
            <Sparkles size={14} />
            A CHRISTMAS SURPRISE
            <Sparkles size={14} />
          </span>

          <h1>
            Someone left
            <br />
            <span>a little gift for you...</span>
          </h1>

          <p>There's one more thing waiting for you. Go ahead, open it! 🎄</p>

          <ChristmasGift onOpen={() => setGiftOpened(true)} />
        </motion.div>
      ) : (
        <motion.div
          className="surprise-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="surprise-heart"
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Heart size={48} fill="currentColor" />
          </motion.div>

          <span className="surprise-label">
            <Sparkles size={14} />
            {label}
            <Sparkles size={14} />
          </span>

          <h1>
            {title}
            <br />
            <span>{highlight}</span>
          </h1>

          <p>{message1}</p>
          <p>{message2}</p>

          <h2>{closing}</h2>

          <button className="surprise-back" onClick={onBack}>
            <ArrowLeft size={17} />
            Back to your letters
          </button>

          <span className="surprise-footer">{footer}</span>
        </motion.div>
      )}
    </section>
  );
}

export default FinalSurprise;