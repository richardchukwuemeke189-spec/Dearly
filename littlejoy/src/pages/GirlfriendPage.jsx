
import { useState } from "react";

import Welcome from "../components/Welcome";
import EnvelopeCard from "../components/EnvelopeCard";
import LetterModal from "../components/LetterModal";
import FinalSurprise from "../components/FinalSurprise";

import { girlfriendLetters } from "../data/girlfriendLetters";

function GirlfriendPage() {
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
    openedLetters.length === girlfriendLetters.length;

  if (!started) {
    return (
      <Welcome
        onContinue={() => setStarted(true)}
        label="A LITTLE SOMETHING FOR MY LOVE"
        titleFirst="Open when you"
        titleSecond="need a"
        highlight="smile."
        description="I put together a few little messages to remind you how special you are and how much you mean to me."
        recipientText="Made with love, just for you."
        buttonText="Open your letters"
        footerText="A little collection of love, just for you ♡"
      />
    );
  }

  return (
    <main className="letters-page">
      <div className="letters-container">
        <div className="letters-heading">
          <span className="letters-label">A LITTLE SOMETHING FOR YOU</span>

          <h1>
            Hello, <span>beautiful.</span>
          </h1>

          <p>
            Every envelope holds a little reminder
            that you're loved and appreciated.
          </p>
        </div>

        <div className="progress-section">
          <div className="progress-text">
            <span>Your little collection</span>
            <span>
              {openedLetters.length}/{girlfriendLetters.length} opened
            </span>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{
                width: `${(openedLetters.length / girlfriendLetters.length) * 100}%`,
              }}
            />
          </div>
        </div>

        {allLettersOpened ? (
          <FinalSurprise onBack={() => setStarted(false)} />
        ) : (
          <div className="envelope-grid">
            {girlfriendLetters.map((letter, index) => (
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
          signature="With all my love,"
          recipient="Mimi"
        />
      </div>
    </main>
  );
}

export default GirlfriendPage;