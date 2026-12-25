
import { useState } from "react";

import Welcome from "../components/Welcome";
import EnvelopeCard from "../components/EnvelopeCard";
import LetterModal from "../components/LetterModal";
import FinalSurprise from "../components/FinalSurprise";

import { specialLetters } from "../data/specialLetters";

function SpecialPage() {
  const [started, setStarted] = useState(false);
  const [selectedLetter, setSelectedLetter] = useState(null);
  const [openedLetters, setOpenedLetters] = useState([]);

  const handleOpenLetter = (letter) => {
    setSelectedLetter(letter);

    if (!openedLetters.includes(letter.id)) {
      setOpenedLetters((previous) => [...previous, letter.id]);
    }
  };

  const allLettersOpened =
    openedLetters.length === specialLetters.length;

  if (!started) {
    return (
      <Welcome
        onContinue={() => setStarted(true)}
        label="A LITTLE SOMETHING FOR SOMEONE SPECIAL"
        titleFirst="Open when you"
        titleSecond="need a little"
        highlight="happiness."
        description="Some people come into our lives unexpectedly and make things a little more beautiful. I put together something special for you."
        recipientText="Created with genuine appreciation."
        buttonText="Open your letters"
        footerText="A little collection of thoughts, just for you ♡"
      />
    );
  }

  return (
    <main className="letters-page">
      <div className="letters-container">
        <div className="letters-heading">
          <span className="letters-label">
            A LITTLE SOMETHING FOR YOU
          </span>

          <h1>
            Hello, <span>beautiful soul.</span>
          </h1>

          <p>
            Every envelope holds a little reminder
            that you're appreciated and worth knowing.
          </p>
        </div>

        <div className="progress-section">
          <div className="progress-text">
            <span>Your little collection</span>

            <span>
              {openedLetters.length}/{specialLetters.length} opened
            </span>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{
                width: `${(openedLetters.length / specialLetters.length) * 100}%`,
              }}
            />
          </div>
        </div>

        {allLettersOpened ? (
          <FinalSurprise
            onBack={() => setStarted(false)}
            label="A LITTLE SOMETHING FROM ME"
            title="And one more thing..."
            highlight="I'm glad I met you. 🤍"
            message1="We may not have known each other for a long time, but I'm genuinely happy our paths crossed."
            message2="I hope we continue creating beautiful memories, sharing laughter and discovering more about each other. No pressure, just a hope for something lovely."
            closing="Here's to more beautiful moments ahead. 🤍"
            footer="Created with genuine appreciation ♡"
          />
        ) : (
          <div className="envelope-grid">
            {specialLetters.map((letter, index) => (
              <EnvelopeCard
                key={letter.id}
                letter={letter}
                index={index}
                onClick={() => handleOpenLetter(letter)}
              />
            ))}
          </div>
        )}

        <LetterModal
          letter={selectedLetter}
          onClose={() => setSelectedLetter(null)}
          signature="With warm thoughts,"
          recipient="Vanessa"
        />
      </div>
    </main>
  );
}

export default SpecialPage;