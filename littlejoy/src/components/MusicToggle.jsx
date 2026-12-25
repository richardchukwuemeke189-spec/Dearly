
import { useEffect, useRef, useState } from "react";
import { Music2, VolumeX } from "lucide-react";

function MusicToggle() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Attempt to start music when the website loads
  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.volume = 0.3;

    audio.play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }, []);

  const toggleMusic = async () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        console.error("Unable to play music:", error);
      }
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/christmas-instrumental.mp3"
        loop
        preload="auto"
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      />

      <button
        className="music-toggle"
        onClick={toggleMusic}
        aria-label={isPlaying ? "Turn music off" : "Turn music on"}
        title={isPlaying ? "Turn music off" : "Turn music on"}
      >
        {isPlaying ? (
          <Music2 size={19} />
        ) : (
          <VolumeX size={19} />
        )}

        <span>{isPlaying ? "Music On" : "Play Music"}</span>
      </button>
    </>
  );
}

export default MusicToggle;
