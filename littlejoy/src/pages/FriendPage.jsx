
import { useState } from "react";

import Welcome from "../components/Welcome";
import EnvelopeCard from "../components/EnvelopeCard";
import LetterModal from "../components/LetterModal";
import FinalSurprise from "../components/FinalSurprise";

import { friendLetters } from "../data/friendLetters";

function FriendPage() {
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
    openedLetters.length === friendLetters.length;

  if (!started) {
    return (
      <Welcome
        onContinue={() => setStarted(true)}
        label="A LITTLE SOMETHING FOR MY FRIEND"
        titleFirst="Open when you"
        titleSecond="need a little"
        highlight="happiness."
        description="Sometimes, the smallest messages can make the biggest difference. So, I put together something special to remind you how amazing you are."
        recipientText="Made with appreciation, just for you."
        buttonText="Open your little surprises"
        footerText="A little collection of friendship and smiles ♡"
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
            Hello, <span>amazing human.</span>
          </h1>

          <p>
            Every envelope holds a little reminder
            that you're appreciated and valued.
          </p>
        </div>

        <div className="progress-section">
          <div className="progress-text">
            <span>Your little collection</span>

            <span>
              {openedLetters.length}/{friendLetters.length} opened
            </span>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{
                width: `${(openedLetters.length / friendLetters.length) * 100}%`,
              }}
            />
          </div>
        </div>

        
        {allLettersOpened ? (
          <FinalSurprise
            onBack={() => setStarted(false)}
            label="A LITTLE FRIENDSHIP SURPRISE"
            title="And one more thing..."
            highlight="You're appreciated. 💛"
            message1="I hope these little letters reminded you that you're an amazing person and a wonderful friend."
            message2="Thank you for the laughs, conversations and memories. I hope life brings you countless reasons to smile."
            closing="Never stop being you! 🌻"
            footer="Created with friendship and appreciation ♡"
          />
        ) : (
          <div className="envelope-grid">
            {friendLetters.map((letter, index) => (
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
          signature="Your friend,"
          recipient="Estherrrr"
        />
      </div>
    </main>
  );
}

export default FriendPage;