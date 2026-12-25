
import { motion } from "framer-motion";
import { Heart, ArrowRight, Sparkles, Mail } from "lucide-react";
// import FloatingHearts from "./FloatingHearts";
import ChristmasTree from "./ChristmasTree";

function Welcome({
  onContinue,
  label = "A LITTLE SOMETHING FOR YOU",
  titleFirst = "Open when you",
  titleSecond = "need a",
  highlight = "smile.",
  description = "Sometimes, a few words can make an ordinary day feel a little more beautiful. So, I put together something special for you.",
  recipientText = "Made with love, just for you.",
  buttonText = "Open your letters",
  footerText = "A little collection of words, just for you ♡",
}) {
  return (
    <section className="welcome-container">
      {/* <FloatingHearts /> */}

      <motion.div
        className="welcome-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <motion.div
          className="welcome-icon"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <Mail size={34} strokeWidth={1.4} />
          <Heart className="icon-heart" size={16} fill="currentColor" />
        </motion.div>

        <span className="welcome-label">
          <Sparkles size={14} />
          {label}
          <Sparkles size={14} />
        </span>

        <ChristmasTree />

        <h1>
          {titleFirst}
          <br />
          {titleSecond} <span>{highlight}</span>
        </h1>

        <p className="welcome-description">{description}</p>

        <p className="welcome-recipient">
          <Heart size={13} fill="currentColor" />
          {recipientText}
        </p>

        <motion.button
          className="welcome-button"
          onClick={onContinue}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
        >
          {buttonText}
          <ArrowRight size={18} />
        </motion.button>

        <span className="welcome-footer">{footerText}</span>
      </motion.div>
    </section>
  );
}

export default Welcome;